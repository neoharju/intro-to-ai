// Builds javascripts/main.js, the interactive figures of each week (javascripts/week1.js, ...) and the engine of
// their 3D figures (javascripts/gl/), the formula typesetting (javascripts/math.js, and KaTeX itself in
// javascripts/katex.js), the practice quiz (javascripts/quiz.js), the course map of the front page
// (javascripts/home.js), the colour theme and the header animation (javascripts/theme.js and hero.js, loaded in the
// <head>, hero-render.js, the worker that draws the header and the course map, and hero-2d.js, its 2D network where
// WebGL 2 is not available), stylesheets/main.css and fonts/vendor/* from src/, and keeps THIRD_PARTY_NOTICES.txt in step
// with the npm packages in them.
// The outputs are committed: GitHub Pages serves this branch as-is, without a build step.
//
//   npm run build          one-off build
//   npm run build -- --watch
import { readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';
import * as sass from 'sass';

import { modelsPlugin } from './models.mjs';
import { shadersPlugin } from './shaders.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const watch = process.argv.includes('--watch');

// Compiles SCSS with Dart Sass; esbuild then bundles the resulting CSS, including the plain
// CSS @imports of vendor stylesheets and the fonts they reference.
const sassPlugin = {
  name: 'sass',
  setup(build) {
    build.onLoad({ filter: /\.scss$/ }, args => {
      const result = sass.compile(args.path, {
        loadPaths: [path.join(root, 'node_modules')],
        quietDeps: true,
        // Bootstrap 5 is consumed through @import; it has no module-system (@use) entry point.
        silenceDeprecations: ['import'],
      });

      return {
        contents: result.css,
        loader: 'css',
        resolveDir: path.dirname(args.path),
        watchFiles: result.loadedUrls.filter(url => url.protocol === 'file:').map(url => fileURLToPath(url)),
      };
    });
  },
};

// KaTeX lists every font as woff2, woff and ttf. Every browser the site supports reads woff2, so the
// fallbacks are dropped and only the woff2 files are copied to fonts/vendor.
const katexFontsPlugin = {
  name: 'katex-fonts',
  setup(build) {
    build.onLoad({ filter: /[\\/]katex[\\/]dist[\\/]katex\.css$/ }, async args => {
      const css = await readFile(args.path, 'utf8');

      return {
        contents: css.replace(/,\s*url\([^)]+\.woff\) format\("woff"\),\s*url\([^)]+\.ttf\) format\("truetype"\)/g, ''),
        loader: 'css',
        resolveDir: path.dirname(args.path),
      };
    });
  },
};

// The scripts that every page runs before it is drawn (theme.js, hero.js) and those loaded on demand as plain
// scripts (katex.js, highlight.js) are single files; the stylesheets too.
const shared = {
  absWorkingDir: root,
  outdir: '.',
  bundle: true,
  minify: true,
  // Browsers from 2020-2021 onwards (esbuild cannot down-level destructuring for Safari < 15)
  target: ['chrome80', 'edge80', 'firefox78', 'safari15', 'ios15'],
  logLevel: 'info',
};

const classic = {
  ...shared,
  entryPoints: {
    'javascripts/katex': 'src/javascripts/katex.js',
    'javascripts/highlight': 'src/javascripts/highlight.js',
    'javascripts/theme': 'src/javascripts/theme.js',
    'javascripts/hero': 'src/javascripts/hero.js',
    'javascripts/hero-render': 'src/javascripts/hero-render.js',
    'javascripts/hero-2d': 'src/javascripts/hero-2d.js',
    // The renderers of the figures drawn off the page (viz/offscreen.js), run in a worker or, failing that, on the page.
    'javascripts/viz-worker': 'src/javascripts/viz-worker.js',
    'stylesheets/main': 'src/stylesheets/main.scss',
    'stylesheets/math': 'src/stylesheets/formulas.scss',
  },
  format: 'iife',
  loader: { '.woff2': 'file', '.woff': 'file', '.ttf': 'file' },
  assetNames: 'fonts/vendor/[name]-[hash]',
  // The MOOC logo font is a static file that is already in /fonts/mooc.
  external: ['../fonts/mooc/*'],
  plugins: [sassPlugin, katexFontsPlugin],
};

// The scripts of the pages are ES modules (<script type="module">): what several of them use (the page life of
// page.js, the toolkit of the interactive figures, ...) is in javascripts/chunks/, loaded once however many
// weeks the reader opens.
const modules = {
  ...shared,
  entryPoints: {
    'javascripts/main': 'src/javascripts/main.js',
    'javascripts/math': 'src/javascripts/math.js',
    'javascripts/quiz': 'src/javascripts/quiz.js',
    'javascripts/home': 'src/javascripts/home.js',
    ...Object.fromEntries([1, 2, 3, 4, 5, 6, 7].map(week => [`javascripts/week${week}`, `src/javascripts/weeks/week${week}.js`])),
  },
  format: 'esm',
  splitting: true,
  chunkNames: 'javascripts/chunks/[name]-[hash]',
};

// The engine of the 3D figures (src/javascripts/viz/gl/), loaded only when a 3D figure is about to be built: host.js
// on the page (viz/gl/mount.js imports it), worker.js in the module worker that host.js starts (or on the page,
// where workers cannot draw), and each scene, in javascripts/gl/chunks/, when its figure needs it, with the models it
// loads, in javascripts/models/ (models.mjs), and its shaders without their comments (shaders.mjs). None of it is in what a
// week loads at first.
const gl = {
  ...shared,
  entryPoints: {
    'javascripts/gl/host': 'src/javascripts/viz/gl/host.js',
    'javascripts/gl/worker': 'src/javascripts/viz/gl/worker.js',
  },
  format: 'esm',
  splitting: true,
  chunkNames: 'javascripts/gl/chunks/[name]-[hash]',
  plugins: [modelsPlugin, shadersPlugin],
};

// The notices name the version of every npm package that the built files contain, and repeat its license file. Both are
// taken from the package itself, so that an update cannot leave them behind. The rest is written by hand: what a package
// is used for, and what does not come from npm.
async function writeNotices() {
  const file = path.join(root, 'THIRD_PARTY_NOTICES.txt');
  const rule = `${'='.repeat(80)}\n`;
  const { dependencies } = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'));
  // The table at the top; then, for every package, its title between two rules and its license.
  const [table, ...sections] = (await readFile(file, 'utf8')).split(rule);
  const rows = table.split('\n');

  for (const name of Object.keys(dependencies)) {
    const folder = path.join(root, 'node_modules', name);
    const { version } = JSON.parse(await readFile(path.join(folder, 'package.json'), 'utf8'));
    const license = (await readFile(path.join(folder, 'LICENSE'), 'utf8')).replace(/\r\n/g, '\n').trim();
    // (A row of the table has the version after the name; a sentence above it may begin with the name too.)
    const row = rows.findIndex(line => line.startsWith(`${name} `) && /^\S+ +\d/.test(line));
    const title = sections.findIndex(line => line.startsWith(`${name} `));

    if (row < 0 || title < 0) {
      throw new Error(`THIRD_PARTY_NOTICES.txt: ${name} is not in the table, or has no section with its license`);
    }

    rows[row] = rows[row].replace(/^(\S+ +)\S+ +/, (all, start) => start + `${version} `.padEnd(10));
    sections[title] = sections[title].replace(/ \S+/, ` ${version}`);
    sections[title + 1] = `\n${license}\n${title + 2 < sections.length ? '\n' : ''}`;
  }

  await writeFile(file, [rows.join('\n'), ...sections].join(rule));
}

await writeNotices();
await rm(path.join(root, 'fonts', 'vendor'), { recursive: true, force: true });
await rm(path.join(root, 'javascripts', 'chunks'), { recursive: true, force: true });
await rm(path.join(root, 'javascripts', 'gl'), { recursive: true, force: true });

if (watch) {
  await Promise.all([classic, modules, gl].map(async options => (await esbuild.context(options)).watch()));
} else {
  await Promise.all([classic, modules, gl].map(options => esbuild.build(options)));
}
