// The colours of the scene (hero-view.js, map-view.js) in each colour theme. In the dark theme a hue is light,
// in linear RGB; in the light theme it is the absorbance of an ink (-ln of the share of each colour that the ink
// lets through, scaled so that its strongest channel is 1), so that inks mix as on paper: a blue line over an amber
// one darkens, instead of glowing white. The inks are the darker tones of the site's palette (_tokens.scss), the
// lights its brighter ones (_themes.scss).
export const HUE = { BLUE: 0, SKY: 1, VIOLET: 2, AMBER: 3, TEAL: 4, SILVER: 5, AMBIENT: 6 };

const LIGHTS = ['#60a5fa', '#38bdf8', '#a78bfa', '#fbbf24', '#2dd4bf', '#cbd5e1', '#7d9cf2'];
const INKS = ['#1d4ed8', '#0369a1', '#6d28d9', '#9a3412', '#0f766e', '#8492a6', '#64748b'];

function linear(hex) {
  return [1, 3, 5].map(at => {
    const c = parseInt(hex.slice(at, at + 2), 16) / 255;

    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
}

function absorbance(hex) {
  const a = linear(hex).map(t => -Math.log(Math.max(t, 0.002)));
  const most = Math.max(...a);

  return a.map(value => value / most);
}

// gains: how bright (or dark) each kind of element is drawn; tint: how much of an edge's own colour replaces the
// colours of its nodes (inks mix towards grey, so in the light theme edges keep more of their own); the rest is for
// the composite (shaders.js).
export const PALETTES = {
  dark: {
    hues: LIGHTS.map(linear),
    light: 0,
    tint: 1,
    node: 1.4,
    edge: 0.66,
    link: 0.42,
    signal: 6,
    dust: 0.5,
    flare: [0.75, 0.82, 1],
    bloom: 0.15,
    exposure: 1,
    paper: [0, 0, 0],
    pool: linear('#3b3f9e'),
    poolStrength: 0.065,
    wave: 0.12,
    grain: 0.03,
    vignette: 0.16,
  },
  light: {
    hues: INKS.map(absorbance),
    light: 1,
    tint: 1.45,
    node: 1.6,
    edge: 1.55,
    link: 0.7,
    signal: 2.6,
    dust: 0.3,
    flare: absorbance('#4f46e5'),
    bloom: 0.1,
    exposure: 1,
    paper: [0.973, 0.98, 0.988],
    pool: absorbance('#93a8e8'),
    poolStrength: 0.06,
    wave: 0.07,
    grain: 0.022,
    vignette: 0,
  },
};
