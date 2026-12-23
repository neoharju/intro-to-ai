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

// std140: four matrices and 38 vectors, 864 bytes (engine.js writes it in this order).
export const FRAME_FLOATS = 4 * 16 + 38 * 4;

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
                      // (world units), w: unused
  vec4 uSH[9];        // the studio's diffuse light as nine spherical harmonics (environment.js), ready to sum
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

const vec2 DISK[16] = vec2[16](
  vec2(-0.94201624, -0.39906216), vec2(0.94558609, -0.76890725), vec2(-0.09418410, -0.92938870),
  vec2(0.34495938, 0.29387760), vec2(-0.91588581, 0.45771432), vec2(-0.81544232, -0.87912464),
  vec2(-0.38277543, 0.27676845), vec2(0.97484398, 0.75648379), vec2(0.44323325, -0.97511554),
  vec2(0.53742981, -0.47373420), vec2(-0.26496911, -0.41893023), vec2(0.79197514, 0.19090188),
  vec2(-0.24188840, 0.99706507), vec2(-0.81409955, 0.91437590), vec2(0.19984126, 0.78641367),
  vec2(0.14383161, -0.14100790));

float shadowAt(vec3 position, vec3 normal) {
  if (uShadow.z < 0.5) {
    return 1.0;
  }

  vec3 lit = position + normal * uMisc.z;
  vec4 clip = uLightViewProj * vec4(lit, 1.0);
  vec3 coord = clip.xyz / clip.w * 0.5 + 0.5;

  if (coord.x <= 0.0 || coord.y <= 0.0 || coord.x >= 1.0 || coord.y >= 1.0 || coord.z >= 1.0) {
    return 1.0;
  }

  float depth = coord.z - uShadow.y;
  float angle = ign(gl_FragCoord.xy) * 6.2831853;
  mat2 spin = mat2(cos(angle), sin(angle), -sin(angle), cos(angle));
  float search = 14.0 * uShadow.x;
  float blockers = 0.0;
  float sum = 0.0;

  // The search for blockers: six taps; none means the point is lit, and nothing more is read.
  for (int i = 0; i < 6; i++) {
    float d = texture(uShadowDepth, coord.xy + spin * DISK[i * 2 + 1] * search).r;

    if (d < depth) {
      blockers += 1.0;
      sum += d;
    }
  }

  if (blockers < 0.5) {
    return 1.0;
  }

  float penumbra = clamp((depth - sum / blockers) * uLightColor.w, 1.2, 16.0) * uShadow.x;
  float light = 0.0;

  // Twelve filtered taps (each a bilinear 2x2 comparison), turned per pixel.
  for (int i = 0; i < 12; i++) {
    light += texture(uShadowMap, vec3(coord.xy + spin * DISK[i] * penumbra, depth));
  }

  return light / 12.0;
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

  for (int i = 0; i < 4; i++) {
    if (float(i) >= uFloor.w) {
      break;
    }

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
export const OUTPUT = `
layout(location = 0) out vec4 outColor;

void writeColor(vec3 color, float alpha) {
  color = max(color, vec3(0.0));
  outColor = vec4(color / (1.0 + max(max(color.r, color.g), color.b)), alpha);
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
