// Performance budgets: the compressed size of every script and stylesheet that the pages load, and of what a
// week needs on its first visit, must stay under the limits below (about 20 % above their sizes when the
// limits were set). A change that goes over them fails the Check workflow, so that the site does not grow
// slower a little at a time; raise a limit on purpose, in this file, when the growth is worth it.
//
// With --root=_site (the site the Pages workflow publishes, npm run prerender), it also checks that its pages
// do not load KaTeX or highlight.js: their formulas and code are typeset and highlighted in advance.
//
//   npm run budgets
//   npm run budgets -- --root=_site
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const rootArgument = process.argv.find(arg => arg.startsWith('--root='));
const root = rootArgument ? path.resolve(rootArgument.slice('--root='.length)) : repo;
const site = JSON.parse(await readFile(path.join(repo, 'src', 'site.json'), 'utf8'));
const KB = 1024;

// gzip, level 9: what GitHub Pages sends is about this size.
const BUDGETS = {
  'javascripts/theme.js': 1 * KB,
  // The network of the header: hero.js in the <head> (it puts the canvas in and hands it to a worker), and
  // hero-render.js, which draws it in the worker (or on the page, where workers cannot draw), and the course map of
  // the front page in a worker of its own. Raised from 2.75 kB: it is now a WebGL 2 renderer (its shaders, the
  // pipeline of bloom and tone mapping, the eight formations and their choreographies, the header and the map), all
  // of it run in the worker, never on the page's main thread, fetched in parallel with the page and kept by the
  // service worker after the first visit. hero-2d.js, the 2D network that it replaces, is loaded only where WebGL 2 is
  // not available.
  'javascripts/hero.js': 2.25 * KB,
  'javascripts/hero-render.js': 26 * KB,
  'javascripts/hero-2d.js': 3 * KB,
  // The course map of the front page (course-map.js).
  'javascripts/home.js': 2 * KB,
  // The drawing of the figures drawn off the page (Week 7's bonus: viz/offscreen.js), loaded only when one of them is
  // built, in a worker; never part of a first visit. Raised from 4.75 kB: the training of the refusal figure and its
  // surface in WebGL (refusal-render.js, refusal-field.js, refusal-core.js: 10.3 kB).
  'javascripts/viz-worker.js': 17.5 * KB,
  'javascripts/main.js': 22 * KB,
  // Raised from 1 kB: it keeps displayed formulas inside the column (math-fit.js, breakable text).
  'javascripts/math.js': 2 * KB,
  'javascripts/quiz.js': 30 * KB,
  'javascripts/highlight.js': 15 * KB,
  'javascripts/katex.js': 90 * KB,
  // Raised from 33 kB: the frame and controls of the interactive figures (_viz.scss), drawn in both themes with
  // depth (layered shadows, hairlines), the sliding thumb of the segmented controls, sliders with a filled track,
  // drawn checkboxes and selects, and their states (3.4 kB).
  'stylesheets/main.css': 35 * KB,
  'stylesheets/math.css': 5 * KB,
  'pages.json': 7 * KB,
  'sw.js': 3.5 * KB,
  // The engine of the 3D figures, in no first visit: loaded only when a 3D figure is about to be built. host.js on
  // the page (it starts the worker and forwards the reader's input), worker.js in the worker (the renderer).
  'javascripts/gl/host.js': 3 * KB,
  'javascripts/gl/worker.js': 20 * KB,
};
// Raised from 13 kB: the decision regions of Week 3's k-NN figure computed by the GPU (viz/knn-field.js with its
// shaders, 2.6 kB), and the figures that move to each new state instead of jumping (Week 3: 14.2 kB).
const WEEK = 15.5 * KB;
// Week 7 has the two figures of its bonus on alignment in practice (boltzmann.js, refusal.js, and the page side of
// figures drawn in a worker, offscreen.js: 8.7 kB); what they draw and train is in viz-worker.js.
const WEEK_LIMITS = { 7: 18 * KB };
const CHUNKS = 12 * KB;
// The scenes of the 3D figures and the engine's code they share with worker.js (javascripts/gl/chunks/), each loaded
// in the worker when its figure is built. Raised from 30 kB: the search of Week 1 (a board that is searched and drawn
// on, its path as a lit tube, 8.2 kB with its shaders), the race of Week 7's specification gaming (a track with a
// kart and the values of the plan, 9.4 kB with specgaming-core.js), and the scenes of Week 3's logistic regression
// and Week 7's model collapse (13.4 kB, with their models in logreg-core.js and collapse-core.js), and the river
// crossing of Week 1 (its river and banks, the water's simulation, reflection, refraction and caustics, and its
// characters: sculpted in detail, with faces, hands, clothes and fur, and moving at the pace of the real things,
// walking, leaping into the boat, stepping in, sitting down and rowing with their hands on the oars, stooping for the
// cabbage; 31.8 kB) and the dead reckoning of Week 6 (rovers, the ghost of what the robot believes and the ellipse of
// their spread, 4.6 kB), with the skinned figures (detail and fur) and shapes they share (7.5 kB), never part of a
// first visit. Raised from 100 kB for the river's characters, from 108 kB for its wolf (his own sculpture and coat of
// hair, matched to a photograph, wolf.js, hair.js and clay.js) and for the losing moves played out (meal.js), and from
// 122 kB for its goat (goat.js) and its cabbage (cabbage.js, with the veins of its leaves painted on the GPU, venation.js),
// matched to photographs too, and the shade of their creases (occlusion.js). Raised from 140 kB for its farmer (farmer/: his
// face, hair, hands, hat and boots) and for his clothes, which drape over him in a small simulation of cloth (cloth.js). Raised
// from 160 kB for its banks: oaks and bushes that grow leaf by leaf (foliage.js), a meadow of blades on turf painted on the GPU
// (meadow.js), and rocks, cattails and flowers (riverside.js).
const GL_CHUNKS = 172 * KB;
// Everything a week loads the first time (theme.js, hero.js, the stylesheets and the modules with their
// chunks; not KaTeX and highlight.js, which the published site does without). Raised from 75 kB: the header's
// rolling text and the intro of the first page of a visit (hero-text.js, hero.js, _hero.scss: 4.6 kB). Raised
// from 80 kB: the figure of Week 4 on weight initialization (viz/init.js, 2.6 kB). Raised from 82 kB: the WebGL 2
// network of the header (hero-render.js, 19.6 kB more, all of it for the worker, which fetches it in parallel with
// the page and runs it off the main thread; hero.js 0.4 kB), the styles of the front page's course map (0.8 kB),
// the figures of Week 7's bonus on alignment in practice (8.7 kB in week7.js), the new frame of the figures and
// their motion, in every week (_viz.scss and viz/lib.js: springs, counting read-outs, markers with soft shadows,
// 5.9 kB), Week 3's decision regions on the GPU, and the 3D figures (viz/gl/mount.js, which loads the engine when
// a 3D figure is built, and the figures' controls for their scenes: 2 kB; the engine itself, about 40 kB, is never
// part of a first visit).
const FIRST_VISIT = 120 * KB;

const problems = [];
const sizes = new Map();

async function gzipped(file) {
  if (!sizes.has(file)) {
    sizes.set(file, gzipSync(await readFile(path.join(root, file)), { level: 9 }).length);
  }

  return sizes.get(file);
}

function over(file, size, limit) {
  if (size > limit) {
    problems.push(`${file}: ${(size / KB).toFixed(1)} kB, over its budget of ${(limit / KB).toFixed(1)} kB`);
  }
}

for (const [file, limit] of Object.entries(BUDGETS)) {
  over(file, await gzipped(file), limit);
}

const chunks = (await readdir(path.join(root, 'javascripts', 'chunks'))).map(name => `javascripts/chunks/${name}`);
let chunkTotal = 0;

for (const chunk of chunks) {
  chunkTotal += await gzipped(chunk);
}

over('javascripts/chunks/*', chunkTotal, CHUNKS);

const glChunks = (await readdir(path.join(root, 'javascripts', 'gl', 'chunks'))).map(name => `javascripts/gl/chunks/${name}`);
let glTotal = 0;

for (const chunk of glChunks) {
  glTotal += await gzipped(chunk);
}

over('javascripts/gl/chunks/*', glTotal, GL_CHUNKS);

for (const week of [1, 2, 3, 4, 5, 6, 7]) {
  over(`javascripts/week${week}.js`, await gzipped(`javascripts/week${week}.js`), WEEK_LIMITS[week] || WEEK);
}

for (const [page, config] of Object.entries(site.pages).filter(([page]) => /^week\d/.test(page))) {
  const files = ['javascripts/theme.js', 'javascripts/hero.js', 'javascripts/hero-render.js', 'stylesheets/main.css', 'stylesheets/math.css', ...chunks,
    ...config.scripts.filter(script => !['katex.js', 'highlight.js'].includes(script)).map(script => `javascripts/${script}`)];
  let total = 0;

  for (const file of files) {
    total += await gzipped(file);
  }

  over(`${page} (scripts and styles of a first visit)`, total, FIRST_VISIT);
}

// The published site: formulas and listings done in advance.
if (rootArgument) {
  for (const [page, config] of Object.entries(site.pages)) {
    const html = await readFile(path.join(root, page), 'utf8');

    if (/javascripts\/highlight\.js/.test(html)) {
      problems.push(`${page} loads highlight.js, but its listings are highlighted in advance`);
    }

    if (!config.scripts.includes('quiz.js') && /javascripts\/katex\.js/.test(html)) {
      problems.push(`${page} loads katex.js, but its formulas are typeset in advance`);
    }
  }
}

if (problems.length) {
  problems.forEach(problem => console.error(`✗ ${problem}`));
  process.exit(1);
}

console.log(`Every file is within its budget (main.js ${(sizes.get('javascripts/main.js') / KB).toFixed(1)} kB, main.css `
  + `${(sizes.get('stylesheets/main.css') / KB).toFixed(1)} kB, chunks ${(chunkTotal / KB).toFixed(1)} kB, compressed).`);
