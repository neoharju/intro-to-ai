// Performance budgets: the compressed size of every script and stylesheet that the pages load, of what a
// week needs on its first visit, and of the pages themselves must stay under the limits below (about 20 % above
// their sizes when the limits were set). A change that goes over them fails the Check workflow, so that the site
// does not grow slower a little at a time; raise a limit on purpose, in this file, when the growth is worth it.
//
// With --root=_site (the site the Pages workflow publishes, npm run prerender), it also checks that its pages
// do not load KaTeX or highlight.js: their formulas and code are typeset and highlighted in advance.
//
//   npm run budgets
//   npm run budgets -- --root=_site
import { readFile, readdir, stat } from 'node:fs/promises';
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
  // The index of the search: the text of the whole course, loaded when a reader searches for the first time.
  'search.json': 240 * KB,
  'sw.js': 3.5 * KB,
  // The engine of the 3D figures, in no first visit: loaded only when a 3D figure is about to be built. host.js on
  // the page (it starts the worker and forwards the reader's input), worker.js in the worker (the renderer). worker.js
  // was raised from 20 kB: what stands still at the river is drawn once and reused (plate.js: 3 kB), and several threads
  // make what a scene needs (crew.js). host.js was raised from 3 kB: a figure can stop its scene (0.2 kB).
  'javascripts/gl/host.js': 3.25 * KB,
  'javascripts/gl/worker.js': 24 * KB,
};
// Raised from 13 kB: the decision regions of Week 3's k-NN figure computed by the GPU (viz/knn-field.js with its
// shaders, 2.6 kB), and the figures that move to each new state instead of jumping (Week 3: 14.2 kB).
const WEEK = 15.5 * KB;
// Week 7 has the two figures of its bonus on alignment in practice (boltzmann.js, refusal.js, and the page side of
// figures drawn in a worker, offscreen.js: 8.7 kB); what they draw and train is in viz-worker.js. Week 1 has the river
// crossing, which grows while the reader plays, its buttons in place, until they stop it (viz/river.js: 1.1 kB).
const WEEK_LIMITS = { 1: 16.25 * KB, 7: 18 * KB };
const CHUNKS = 12 * KB;
// The scenes of the 3D figures and the engine's code they share with worker.js (javascripts/gl/chunks/), each loaded
// in the worker when its figure is built, never part of a first visit. About half of it is the river crossing of Week 1
// (scenes/river.js: 89 kB): the water's simulation, reflection, refraction and caustics, the mist and its light, the
// banks with their oaks, meadow and stones, the coats of hair, and the characters' moves, from stepping into the boat to
// a losing meal. The others take 4 to 9 kB each with their shaders: the search of Week 1, Week 3's logistic regression,
// Week 4's network, Week 6's Q-learning, boids and dead reckoning, the race and the model collapse of Week 7. Lowered
// from 172 kB: the river's characters are sculpted when the site is built, not in the reader's browser
// (scripts/models.mjs), and the shaders are sent without their comments (scripts/shaders.mjs). Raised from 160 kB: the
// waves and the wake of the boat, the leaps into it, and the picture of what stands still, which is drawn only once.
const GL_CHUNKS = 168 * KB;
// What that makes (javascripts/models/): the wolf, the goat, the cabbage and the farmer, their meshes, their hair's roots
// and the shade of their creases, packed; about 660 kB in all, sent as they are, since they do not compress further.
// They are loaded with the river's scene, when the reader is near it, and kept by the service worker.
const GL_MODELS = 720 * KB;
// The first frame of a scene that takes a moment to start (javascripts/stills/, npm run stills), of which a reader loads
// one: a theme, wide or narrow.
const GL_STILL = 80 * KB;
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
// The pages, which the scripts and styles come on top of. Their sizes are those of the site with the formulas typeset in
// advance (Week 3: 114 kB, 88 kB without them), so it is with --root=_site that they come near these limits.
const PAGES = {
  'index.html': 12 * KB,
  'week1/index.html': 52 * KB,
  'week2/index.html': 45 * KB,
  'week3/index.html': 138 * KB,
  'week4/index.html': 112 * KB,
  'week5/index.html': 90 * KB,
  'week6/index.html': 68 * KB,
  'week7/index.html': 64 * KB,
  'quiz/index.html': 4 * KB,
  'glossary/index.html': 14 * KB,
};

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

// (These are sent as they are: their size is what a reader loads.)
async function sizeOf(folder) {
  const names = await readdir(path.join(root, 'javascripts', folder)).catch(() => []);

  return Promise.all(names.map(async name => [`javascripts/${folder}/${name}`, (await stat(path.join(root, 'javascripts', folder, name))).size]));
}

const models = await sizeOf('models');
const modelTotal = models.reduce((sum, [, size]) => sum + size, 0);

over('javascripts/models/*', modelTotal, GL_MODELS);
(await sizeOf('stills')).forEach(([file, size]) => over(file, size, GL_STILL));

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

for (const page of Object.keys(site.pages)) {
  if (!(page in PAGES)) {
    problems.push(`${page} has no budget (PAGES in scripts/check-budgets.mjs)`);
  }

  over(page, await gzipped(page), PAGES[page]);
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
  + `${(sizes.get('stylesheets/main.css') / KB).toFixed(1)} kB, chunks ${(chunkTotal / KB).toFixed(1)} kB, the longest page `
  + `${(Math.max(...Object.keys(site.pages).map(page => sizes.get(page))) / KB).toFixed(1)} kB, compressed; the 3D scenes `
  + `${(glTotal / KB).toFixed(1)} kB, compressed, and their models ${(modelTotal / KB).toFixed(1)} kB).`);
