// GLSL that the skins of the figures share (see `skin` in figures.js): the coat of the animals between its wisps of hair
// (hair.js), what a wet surface mirrors, and how the iris is seen through the cornea.
import { eyeAxes } from './clay';

// The coat between the wisps: streaks along the way it lies (noise, smeared along the flow), as dark and as light as its
// hairs are, in wisps of a few millimetres and in single hairs; each only as long as the pixels can show it.
export const UNDERCOAT = `
void undercoat(inout vec4 colour, inout vec2 detailed, inout float relief) {
  float pixel = length(fwidth(vLocal));
  float broad = 1.0 - smoothstep(0.3, 0.9, pixel * 260.0);
  float fine = 1.0 - smoothstep(0.3, 0.9, pixel * 800.0);
  float h = 0.0;

  if (broad > 0.0) {
    float sum = 0.0;

    for (int i = -3; i <= 3; i++) {
      sum += noise3((vLocal + vFlow * float(i) * 0.0032) * 260.0);
    }

    h += (sum / 7.0 - 0.5) * 3.4 * broad;
  }

  if (fine > 0.0) {
    float sum = 0.0;

    for (int i = -2; i <= 2; i++) {
      sum += noise3((vLocal + vFlow * float(i) * 0.0014) * 800.0);
    }

    h += (sum / 5.0 - 0.5) * 2.0 * fine;
  }

  colour.rgb *= vSkin.rgb * exp(h * vSkin.w * 0.6);
  detailed.x = h;
  relief = 0.0008;
}
`;

// How much a wet surface (an eye, or what is only moist) mirrors of the sky above it, of the sun, as a point, and of the
// light that whoever looks has over a shoulder (a glint in the eye from wherever it is seen); and how much more it
// mirrors where it is seen at a slant.
export const MIRRORS = `
vec4 mirrors(vec3 n, vec3 v, float eye) {
  vec3 r = reflect(-v, n);
  vec3 right = vec3(uView[0][0], uView[1][0], uView[2][0]);
  vec3 above = vec3(uView[0][1], uView[1][1], uView[2][1]);

  return vec4(
    smoothstep(mix(-0.5, 0.0, eye), mix(0.9, 0.5, eye), r.y),
    smoothstep(mix(0.9, 0.972, eye), mix(1.0, 0.985, eye), dot(r, uLightDir.xyz)),
    smoothstep(mix(0.8, 0.955, eye), mix(1.0, 0.975, eye), dot(r, normalize(mat3(v, above, right) * mix(vec3(0.62, 0.62, -0.48), vec3(0.84, 0.42, -0.34), eye)))),
    pow(1.0 - max(dot(n, v), 0.0), 5.0));
}
`;

const vec = p => `vec3(${p.map(v => v.toFixed(5)).join(', ')})`;

// The iris lies in the eye, behind the clear dome of the cornea, which bends the light that comes from it: from the side it is seen
// deep in the eye, shifted towards whoever looks, and larger than it is. `irisAt(v)` says which point of the iris the pixel shows,
// in radii of the eyeball (clay.js: `vSkin` is the point of its surface, along the opening, across it and towards what it looks
// at). `axis` and `slant` are those of the left eye (the right one is its image in a mirror), `deep` how far before the ball's
// middle the iris lies, `wide` its radius.
export const cornea = (axis, slant, deep, wide) => {
  const [look, along, across] = eyeAxes(axis, 1, slant);

  return `
// A direction of the scene as it is in the figure at rest: a part that does not bend has been turned as a whole, and how the
// pixel lies in the one and in the other says by how much.
vec3 atRest(vec3 d) {
  vec3 a = normalize(dFdx(vWorld));
  vec3 b = normalize(cross(a, dFdy(vWorld)));
  vec3 p = normalize(dFdx(vLocal));
  vec3 q = normalize(cross(p, dFdy(vLocal)));

  return p * dot(d, a) + q * dot(d, b) + cross(q, p) * dot(d, cross(b, a));
}

vec2 irisAt(vec3 v) {
  vec3 w = atRest(v) * vec3(vLocal.x < 0.0 ? -1.0 : 1.0, 1.0, 1.0);
  vec3 e = normalize(vSkin.xyz);
  float dome = max(0.0, 1.0 - dot(e.xy, e.xy) / 0.5);
  vec3 n = normalize(e + vec3(e.xy, 0.0) * 0.45 * min(1.0, dome * 3.0));
  vec3 ray = refract(-vec3(dot(w, ${vec(along)}), dot(w, ${vec(across)}), dot(w, ${vec(look)})), n, 1.0 / 1.336);
  vec3 from = e * (1.0 + 0.09 * dome);
  vec2 met = from.xy + ray.xy * (${deep.toFixed(3)} - from.z) / min(ray.z, -0.2);

  return mix(met, e.xy, smoothstep(${(wide * 0.92).toFixed(3)}, ${(wide * 1.04).toFixed(3)}, length(e.xy)));
}
`;
};
