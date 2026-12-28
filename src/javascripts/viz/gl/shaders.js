// The GLSL that every program of the 3D figures shares (GLSL ES 3.00), put in front of a scene's own shaders:
//
//   HEADER    the version and precisions;
//   FRAME     the block of uniforms that the engine fills once a frame (camera, lights, studio, shadows);
//   SKY       the studio's diffuse light on a surface (part of LIGHTING; for vertex shaders that light what they make);
//   LIGHTING  the material model and the lights: a GGX specular lobe on a soft diffuse, lit by a key light with
//             soft shadows (PCSS), up to four point lights and a studio environment of spherical Gaussians;
//   OUTPUT    how a colour is written into the HDR target.
//
// The studio is five spherical Gaussians (a key softbox, a fill, a rim, the sky dome and the bounce from the floor,
// environment.js): a lobe G(v) = a exp(s (axis . v - 1)). Lighting from such lobes has closed forms, so there is no
// environment map to filter: the specular light is the inner product of each lobe with the GGX distribution, itself
// approximated by a Gaussian around the reflected ray and widened by the view angle (the "warped" lobe of Wang et
// al.), times the analytic environment BRDF of Karis: the split-sum approximation of image-based lighting without
// a cubemap, exact for any roughness. The diffuse light of the same studio is projected once, on the CPU, onto nine
// spherical harmonics (Ramamoorthi and Hanrahan's irradiance), which costs a few multiplications a pixel.

export const HEADER = `#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp sampler2DShadow;
`;

// std140: four matrices and 42 vectors, 928 bytes (engine.js writes it in this order).
export const FRAME_FLOATS = 4 * 16 + 42 * 4;

export const FRAME = `
layout(std140) uniform Frame {
  mat4 uView;
  mat4 uProj;
  mat4 uViewProj;
  mat4 uLightViewProj;
  vec4 uCamera;       // xyz: position of the camera, w: time in seconds
  vec4 uLightDir;     // xyz: towards the key light, w: its intensity
  vec4 uLightColor;   // rgb: its colour, w: width of the penumbra per unit of depth (in shadow-map texels)
  vec4 uViewport;     // xy: size of the target in pixels, zw: 1 / size
  vec4 uShadow;       // x: 1 / size of the shadow map, y: depth bias, z: 1 with shadows, w: how dark they get
  vec4 uEnv[10];      // the studio: five lobes, each (axis, sharpness), (amplitude, 0)
  vec4 uPoint[8];     // four point lights, each (position, range), (colour x intensity, 0)
  vec4 uBackdrop;     // rgb: linear colour of the floor and the background, w: 1 in the dark theme
  vec4 uFog;          // rgb: colour of the distance, w: density
  vec4 uFloor;        // x: height of the floor, y: radius of its pool of light, z: strength of the pool,
                      // w: number of point lights
  vec4 uFootprint;    // the contact shadow on the floor: centre (x, z) and half-size (x, z) of what stands on it
  vec4 uFootprint2;   // x: its strength, y: its reach, z: how far shadows can fall beyond it, w: unused
  vec4 uMisc;         // x: exposure, y: 1 under reduced motion, z: normal offset of the shadow lookup
                      // (world units), w: how the samples are turned against those of the other pictures of a plate
  vec4 uSH[9];        // the studio's diffuse light as nine spherical harmonics (environment.js), ready to sum
  vec4 uMist;         // the mist (mist.js): x: how far from the eye it begins, y: 1 / its depth, z: its cells along that,
                      // w: 1 in the passes that see it
  vec4 uSamples[2];   // where the samples of a pixel lie, two by two, from its middle, in pixels (plate.js)
  vec4 uOver;         // x: 1 where the scene is drawn over its plate, yzw: unused
};
`;

// The irradiance of the studio on a surface of normal n, from its spherical harmonics.
export const SKY = `
vec3 irradiance(vec3 n) {
  return max(uSH[0].rgb + uSH[1].rgb * n.y + uSH[2].rgb * n.z + uSH[3].rgb * n.x + uSH[4].rgb * (n.x * n.y)
    + uSH[5].rgb * (n.y * n.z) + uSH[6].rgb * (3.0 * n.z * n.z - 1.0) + uSH[7].rgb * (n.x * n.z)
    + uSH[8].rgb * (n.x * n.x - n.y * n.y), vec3(0.0));
}
`;

export const LIGHTING = `
const float PI = 3.14159265359;

struct Material {
  vec3 albedo;
  float roughness;
  float metalness;
  vec3 emissive;
  float ao;
};

// Interleaved gradient noise (Jimenez): a per-pixel rotation for the shadow samples, without a noise texture.
float ign(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}

float D_GGX(float NoH, float a) {
  float a2 = a * a;
  float f = (NoH * a2 - NoH) * NoH + 1.0;
  return a2 / (PI * f * f);
}

float V_SmithGGXCorrelated(float NoV, float NoL, float a) {
  float a2 = a * a;
  float v = NoL * sqrt(NoV * NoV * (1.0 - a2) + a2);
  float l = NoV * sqrt(NoL * NoL * (1.0 - a2) + a2);
  return 0.5 / max(v + l, 1e-5);
}

vec3 F_Schlick(vec3 f0, float VoH) {
  float f = pow(1.0 - VoH, 5.0);
  return f0 + (1.0 - f0) * f;
}

// The scale and bias of F0 in the split-sum environment BRDF (Karis's analytic fit).
vec2 envBRDF(float roughness, float NoV) {
  const vec4 c0 = vec4(-1.0, -0.0275, -0.572, 0.022);
  const vec4 c1 = vec4(1.0, 0.0425, 1.04, -0.04);
  vec4 r = roughness * c0 + c1;
  float a004 = min(r.x * r.x, exp2(-9.28 * NoV)) * r.x + r.y;
  return vec2(-1.04, 1.04) * a004 + r.zw;
}

// How much of the studio a surface mirrors: a skin may lower it where something stands in the way of the reflection.
float mirrored = 1.0;

${SKY}
// The integral of a lobe times a normalized Gaussian of sharpness s2 around r.
vec3 sgFiltered(vec4 lobe, vec3 amplitude, vec3 r, float s2) {
  float m = length(lobe.w * lobe.xyz + s2 * r);
  float inner = exp(m - lobe.w - s2) * (1.0 - exp(-2.0 * m)) / m;
  float normal = s2 / (1.0 - exp(-2.0 * s2));
  return amplitude * inner * normal;
}

// Percentage-closer soft shadows: the average depth of the blockers found near the point sets how wide the filter
// is, so that a shadow is sharp where an object touches what it shadows and softer further away.
uniform sampler2DShadow uShadowMap;
uniform sampler2D uShadowDepth;

// Where on the disc of the filter the samples lie: chosen so that, for the edge of a shade in any direction and at any distance,
// the share of them beyond it is as near as can be to the share of the disc, and so changes little as the pixels turn them.
const vec2 SEEK[6] = vec2[6](
  vec2(-0.0252, -0.0155), vec2(0.7248, -0.0442), vec2(-0.5478, 0.4805), vec2(0.1965, -0.7036), vec2(0.2782, 0.6777), vec2(-0.6234, -0.3945));
const vec2 TAPS[12] = vec2[12](
  vec2(-0.1052, -0.2533), vec2(0.2919, 0.0769), vec2(-0.1983, 0.2527), vec2(-0.7189, -0.1712), vec2(0.4815, -0.5627), vec2(0.2485, 0.7057),
  vec2(0.0382, -0.7828), vec2(0.7691, -0.1549), vec2(-0.4847, -0.6211), vec2(-0.7183, 0.3448), vec2(0.6826, 0.4120), vec2(-0.2808, 0.7482));

// The mean of a value over the four pixels of a quad (Penner's way: a derivative is the difference of two of them, so what only one
// of the two gives is heard by the other). A driver may take the derivatives of all four from one row and one column of the
// quad: then it is the mean of the three pixels that lie on these. Either way all four get the same.
vec2 shared(vec2 x) {
  vec2 at = mod(floor(gl_FragCoord.xy), 2.0);
  vec2 way = vec2(dFdx(at.x), dFdy(at.y));
  // The two pixels of the row that is heard, and which row it is; then for each pixel the sum of its row if it is that one, and
  // else only its own.
  vec3 first = -way.x * dFdx(vec3(x, at.y) * (1.0 - at.x));
  vec2 second = way.x * dFdx(x * at.x);
  vec3 row = abs(first.z - at.y) < 0.5 ? vec3(first.xy + second, 2.0) : vec3(x, 1.0);
  vec3 all = way.y * (dFdy(row * at.y) - dFdy(row * (1.0 - at.y)));

  return all.xy / all.z;
}

// The four pixels of a quad turn their samples to angles about a quarter of a circle apart, and each takes the mean of what all
// four have found: four times the samples, and wide penumbras without a pattern of dots.
float shadowAt(vec3 position, vec3 normal) {
  vec4 clip = uLightViewProj * vec4(position + normal * uMisc.z, 1.0);
  vec3 coord = clip.xyz / clip.w * 0.5 + 0.5;
  bool within = uShadow.z > 0.5 && all(greaterThan(coord.xy, vec2(0.0))) && all(lessThan(coord, vec3(1.0)));
  float depth = coord.z - uShadow.y;
  float angle = ign(gl_FragCoord.xy + uMisc.w) * 6.2831853;
  mat2 spin = mat2(cos(angle), sin(angle), -sin(angle), cos(angle));
  // How many blockers there are, and the sum of their depths.
  vec2 found = vec2(0.0);
  float light = 1.0;

  // The search for blockers: six taps; none in the whole quad means that it is lit, and nothing more is read.
  if (within) {
    for (int i = 0; i < 6; i++) {
      float d = texture(uShadowDepth, coord.xy + spin * SEEK[i] * 18.0 * uShadow.x).r;

      found += d < depth ? vec2(1.0, d) : vec2(0.0);
    }
  }

  found = shared(found);

  // Twelve filtered taps (each a bilinear 2x2 comparison), turned per pixel.
  if (within && found.x > 0.1) {
    float penumbra = clamp((depth - found.y / found.x) * uLightColor.w * 1.25, 1.4, 20.0) * uShadow.x;

    light = 0.0;

    for (int i = 0; i < 12; i++) {
      light += texture(uShadowMap, vec3(coord.xy + spin * TAPS[i] * penumbra, depth)) / 12.0;
    }
  }

  return clamp(shared(vec2(light)).x, 0.0, 1.0);
}

// The light of one direction (the key light or a point light) on the material: a soft diffuse (wrapped a little
// around the terminator) and the GGX lobe.
vec3 brdf(Material m, vec3 n, vec3 v, vec3 l, vec3 radiance) {
  vec3 h = normalize(v + l);
  float NoLraw = dot(n, l);
  float NoL = max(NoLraw, 0.0);
  float NoV = max(dot(n, v), 1e-4);
  float NoH = max(dot(n, h), 0.0);
  float VoH = max(dot(v, h), 0.0);
  float a = max(m.roughness * m.roughness, 0.002);
  vec3 f0 = mix(vec3(0.04), m.albedo, m.metalness);
  vec3 F = F_Schlick(f0, VoH);
  vec3 specular = D_GGX(NoH, a) * V_SmithGGXCorrelated(NoV, NoL, a) * F * NoL;
  float wrap = max((NoLraw + 0.25) / 1.25, 0.0);
  vec3 diffuse = (1.0 - F) * (1.0 - m.metalness) * m.albedo / PI * wrap;
  return (diffuse + specular) * radiance;
}

// Everything that lights a point of a surface: emission, the key light (with its shadow), the point lights and
// the studio, with the ambient occlusion of the material on the studio's light.
vec3 shade(Material m, vec3 position, vec3 n, vec3 v, float shadow) {
  vec3 color = m.emissive;

  color += brdf(m, n, v, uLightDir.xyz, uLightColor.rgb * uLightDir.w) * shadow;

  for (int i = 0; i < int(uFloor.w); i++) {
    vec3 toLight = uPoint[2 * i].xyz - position;
    float d2 = dot(toLight, toLight);
    float range = uPoint[2 * i].w;
    float window = clamp(1.0 - (d2 * d2) / (range * range * range * range), 0.0, 1.0);

    color += brdf(m, n, v, toLight * inversesqrt(d2), uPoint[2 * i + 1].rgb) * window * window / (d2 + 1.0);
  }

  float NoV = max(dot(n, v), 1e-4);
  float a = max(m.roughness * m.roughness, 0.002);
  vec3 r = reflect(-v, n);
  // The GGX lobe as a Gaussian around the reflected ray, warped by the view angle.
  float sharpness = min(2.0 / (a * a) / (4.0 * NoV), 6000.0);
  vec3 radiance = vec3(0.0);

  for (int i = 0; i < 5; i++) {
    radiance += sgFiltered(uEnv[2 * i], uEnv[2 * i + 1].rgb, r, sharpness);
  }

  vec3 f0 = mix(vec3(0.04), m.albedo, m.metalness);
  vec2 ab = envBRDF(m.roughness, NoV);
  // Lagarde's specular occlusion from the ambient occlusion.
  float specularAo = clamp(pow(NoV + m.ao, exp2(-16.0 * a - 1.0)) - 1.0 + m.ao, 0.0, 1.0);

  color += irradiance(n) * m.albedo * (1.0 - m.metalness) / PI * m.ao;
  color += radiance * (f0 * ab.x + ab.y) * specularAo * mirrored;

  float distance = length(uCamera.xyz - position);

  return mix(uFog.rgb, color, exp(-uFog.w * distance));
}

// A colour of the palette (sRGB, 0..1) as linear albedo.
vec3 toLinear(vec3 c) {
  return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c));
}
`;

// The HDR target is multisampled, and the resolve averages its samples before tone mapping: an edge between a
// bright and a dark surface would average to bright and stay jagged after it. So every colour is written
// compressed, c / (1 + max(c)) (Karis), and the post-processing undoes it after the resolve (post.js).
//
// In a scene with a mist (mist.js) every surface is seen through what of it lies in front of it: the light that comes from the
// mist up to there, and the share of the surface's own that comes through, looked up at the pixel and at its distance. (What
// only adds light is written with writeBare.) The land of a scene ends somewhere: there it is written with writeFading, and
// dissolves into what is seen where there is nothing.
export const OUTPUT = `
layout(location = 0) out vec4 outColor;

#ifdef MIST
uniform highp sampler3D uAir;

vec3 throughMist(vec3 color) {
  if (uMist.w < 0.5) {
    return color;
  }

  float deep = (1.0 / gl_FragCoord.w - uMist.x) * uMist.y;

  // (In front of where the mist begins there is none.)
  if (deep <= 0.0) {
    return color;
  }

  vec4 mist = textureLod(uAir, vec3(gl_FragCoord.xy * uViewport.zw, deep - 0.5 / uMist.z), 0.0);

  mist = mix(vec4(0.0, 0.0, 0.0, 1.0), mist, clamp(deep * uMist.z, 0.0, 1.0));

  return color * mist.a + mist.rgb;
}
#endif

void writeBare(vec3 color, float alpha) {
  color = max(color, vec3(0.0));
  outColor = vec4(color / (1.0 + max(max(color.r, color.g), color.b)), alpha);
}

void writeColor(vec3 color, float alpha) {
#ifdef MIST
  color = throughMist(color);
#endif
  writeBare(color, alpha);
}

// What is seen where there is nothing: the page's colour, behind all of the mist.
vec3 nothing() {
#ifdef MIST
  if (uMist.w > 0.5) {
    vec4 mist = textureLod(uAir, vec3(gl_FragCoord.xy * uViewport.zw, 1.0), 0.0);

    return uBackdrop.rgb * mist.a + mist.rgb;
  }
#endif
  return uFog.rgb;
}

// (there: how much is left of the surface, from 0 to 1.)
void writeFading(vec3 color, float there, float alpha) {
#ifdef MIST
  color = throughMist(color);
#endif
  writeBare(there < 1.0 ? mix(nothing(), color, there) : color, alpha);
}
`;

// The vertex shader of every full-screen pass: one triangle, from gl_VertexID alone.
export const FULLSCREEN = `${HEADER}
out vec2 vUv;

void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}
`;

// The fragment shader of the shadow pass: depth only.
export const SHADOW_FRAGMENT = `${HEADER}
void main() {
}
`;
