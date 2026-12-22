# Introduction to Artificial Intelligence: personal copy

This is my personal copy of the course material for **Introduction to AI**, a course at the Department of
Computer Science, University of Helsinki. I am only modifying it for my own use. It is not the official
course.

Served at: <https://neoharju.github.io/intro-to-ai/>

## Credits

The course material is the work of the course staff and the contributors of the original repository.
Thank you for making it openly available.

- Original repository: <https://github.com/materiaalit/intro-to-ai/tree/gh-pages>
- Contributors: <https://github.com/materiaalit/intro-to-ai/graphs/contributors>
- Official course site: <https://materiaalit.github.io/intro-to-ai/>

## License

The original material is licensed under the
[Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International License](https://creativecommons.org/licenses/by-nc-sa/4.0/)
(CC BY-NC-SA 4.0), included in [LICENSE](LICENSE). My changes are shared under the same license, and this
copy is for non-commercial use only.

## What I changed

The course staff's own updates are included up to commit `2b90035` of the original `gh-pages` branch
(December 2026).

Compared with the original material:

- **Front-end dependencies:** Bootstrap (its CSS only), highlight.js and Font Awesome are upgraded and, like the
  Inter font and KaTeX (for the formulas), served from this repository instead of third-party CDNs; jQuery and
  Bootstrap's JavaScript are gone (see "Performance"). The shared JavaScript and CSS are built from `src/`.
- **Docker preview:** a `Dockerfile` and `compose.yaml` to preview the site locally.
- **Corrections in weeks 1–7:** factual errors and broken code examples are corrected.
- **Removed:** the original course's Google Analytics tracking, cookie banner and disabled login form,
  unused images, and the icon and font files the pages never load.
- **Design:** a new look (Inter font, a sticky top bar, a header for each week, cards for hints and
  exercises, a table of contents that highlights the current section) and interactive figures in every
  week, from search algorithms and alpha-beta pruning to attention and Q-learning. The figures run the
  algorithms described in the text, in the browser; their code is in `src/javascripts/viz/`. A figure is
  built when it comes near the screen or when the browser is idle (`mountAll` in `viz/lib.js`), so it does
  not hold up the loading of the page, and its animation runs only while it is on screen. Three of them are
  real-time 3D scenes drawn in a worker (see "The 3D figures" below): Q-learning and the boids of Week 6 and
  the multilayer perceptron of Week 4.
- **Practice quiz:** `quiz/` has 20 multiple-choice questions for each week and 11 from the 2025 sample
  exam, each with an explanation.
- **Extra sections on cost and performance:** Weeks 4 and 5 end with optional sections on time and memory
  complexity (from the perceptron and dense layers to attention and the KV cache) and on performance
  engineering (arithmetic intensity and the roofline model, number formats, FlashAttention, memory-bound
  decoding).
- **Extra section on end-to-end learning:** Week 4 has an optional section on end-to-end learning, the partner
  of representation learning: pipelines against one model trained with one loss, why it won in speech,
  vision and translation, what it costs, and where it stands today (language models, driving, robots, and
  the modular systems built around models). Its figure trains a one-number bottleneck both ways
  (`src/javascripts/viz/endtoend.js`).
- **Weight initialization:** Week 4 explains why training starts from random weights at a chosen scale: an
  all-zero start gives the hidden layer no gradient, equal weights keep the units copies of each other, and
  Glorot and He initialization keep signals and gradients at a steady size. Its figure trains a network with
  three hidden units from three starts (`src/javascripts/viz/init.js`).
- **Specification gaming:** the AI Safety chapter of Week 7 (from the original course) has a figure of reward
  hacking: an agent that plans by value iteration for the points it is promised stops finishing a race once a
  bonus beside the track is worth enough (`src/javascripts/viz/specgaming.js`).
- **Colour themes:** light and dark, following the device's setting by default.
- **Text size:** normal, large or extra large reading text, from the "Aa" menu in the navigation bar.
- **Search:** the search button at the right of the navigation bar, Ctrl+K (⌘K on a Mac) or the / key
  searches the sections and exercises of the front page and weeks 1–7, and goes to the chosen one.
- **Zen mode:** the material without the navigation bar, page header, lecture and deadline boxes and footer
  (the lotus button or the Z key; Z or Esc leaves it).

## The 3D figures

Three figures are drawn in 3D, where their ideas are spatial: Q-learning (Week 6) as a board of columns, one for
each cell, each as high as the value of its best action, so that the value of the goal spreads back over the board
like a landscape filling in; the boids (Week 6) as a flock of 3000 birds (1400 on a narrow screen) in a box of space,
whose shadow moves over the floor below; and the multilayer perceptron (Week 4) as the network's output over the
input plane, a surface that bends into shape while the network trains, with the decision boundary where it crosses
one half. Every control, read-out and explanation of their 2D versions is kept, and the 2D drawing stays as their
fallback. Their engine is in `src/javascripts/viz/gl/`, WebGL 2 written for the site
without a library, built into `javascripts/gl/` by its own entry in `scripts/build.mjs`.

**Where each part runs.**

- *The page* keeps the figure's controls and read-outs (ordinary DOM controls, reachable by keyboard) and the
  canvas. `viz/gl/mount.js`, in the week's bundle, loads `javascripts/gl/host.js` when the first 3D figure of a
  page is about to be built; host.js forwards the reader's pointer, wheel, touch and keys, the canvas's size and
  pixel ratio (at most 2), whether it is on screen and the tab shown, the colour theme and the reduced-motion
  setting as messages, and passes the scene's read-outs back to the figure.
- *A module worker* (`javascripts/gl/worker.js`), one for all the 3D figures of a page, gets each figure's canvas
  (`transferControlToOffscreen`) with a WebGL 2 context of its own, and runs everything else: the scene, its
  simulation (the Q-learning and the training of the network with the same code as their 2D figures,
  `qlearning-core.js` and `mlp-core.js`; the flock with the rules and constants of its 2D figure in three
  dimensions, `boids-core.js`), the camera and the drawing, so the figures keep moving and answering whatever the
  page is busy with. Each scene is a module of its
  own (`javascripts/gl/chunks/`), loaded when its figure is built. The worker is terminated when the page view
  ends.
- *The GPU* draws everything, in a few instanced calls: the board's columns are one mesh drawn once for every
  cell, stretched to its height and with its top coloured from its four Q-values in the fragment shader; the birds
  are instances of one mesh whose wings flap and roll into the turns in the vertex shader; and the network of Week 4
  is evaluated from its parameters in the shaders themselves, for the surface's height in the vertex shader and,
  with its exact gradient, for its normal, colour and lines in every pixel.
- *The compositor* only shows the canvas, and fades it in when its first frame is ready.

**The frame.** The scene is drawn into a multisampled HDR target (RGBA16F, 4 samples) with a physically based
material for diagrams: a GGX specular lobe on a soft diffuse. It is lit by a key light with soft shadows (a
1024 x 1024 shadow map with percentage-closer soft shadows, drawn again only when something in it has moved), up to
four point lights (the glow of the goal, the pit and the agent), and a studio environment of five spherical
Gaussians, whose specular light has closed forms for any roughness (the split-sum approximation without a cubemap)
and whose diffuse light is projected once onto nine spherical harmonics. The floor is the colour of the figure's
stage, so the scene stands on the page: the tone curve is run backwards on the CPU to find the light that comes
out as exactly that colour, which only shadows darken. Then bloom (a chain of 13-tap downsamples, the first with
Karis's weights, and tent upsamples), AgX tone mapping and dithering. Labels and numbers are drawn from a
signed-distance-field atlas that the worker makes from the site's Inter (loaded with `FontFace`), so they stay
sharp at any size and angle. The light theme is a high-key white studio with soft grey shadows and little glow;
the dark theme a low-key one with a blue rim light, a pool of light on the floor and glowing emissive parts.

**What keeps frames cheap.** A frame is drawn only when something changed (the camera moves or sways, a
simulation runs, the size or the theme changed), never sooner than 9.2 ms after the last one (the header's rule:
every frame of a screen of up to 100 Hz, every second or third of a faster one), and not at all while the figure
is off screen or the tab hidden. The scene's resolution follows the GPU's time (timer queries where the browser
has them, frames that come late otherwise), down to half, with at most 2.4 million pixels whatever the canvas.
Nothing is allocated in a frame: the scenes write into typed arrays made once. The flock's 3000 birds find their
neighbours in a grid of cells as wide as the view radius, and a boid looks at no more than 32 of them; when its
steps take longer than the frames, it slows down rather than falling behind.

**Fallbacks.** Where the browser cannot start the module worker or hand a canvas over, or where the worker gets
no WebGL 2 context, the same scene is drawn on the page's own thread (`worker.js` imported by host.js, on a new
canvas). Where the page has no WebGL 2 either, or a shader does not compile, the figure draws its 2D picture.
Without `EXT_color_buffer_float` the target is RGBA8 and there is no bloom. A lost WebGL context is rebuilt when
the browser restores it, with the scene's state intact.

**Accessibility and preferences.** Each canvas has an `aria-label` that describes the scene and the keys; it is
focusable, and the arrow keys turn the view, + and − zoom and 0 or Home go back. The wheel zooms only with Ctrl
(or a pinch on a touchpad) or once the figure has the focus, so it still scrolls the page; on a touch screen a
sideways swipe turns the view and a vertical one scrolls the page. The Q-learning board has a hidden grid of its
cells: moving through it with the arrow keys shows each cell's values in the scene and reads them out, and the
values are printed on the tops where they are large enough (as in the 2D figure) and in a card for the cell under
the pointer or a tap. With reduced motion nothing moves by itself: the camera does not sway or glide, the flock
does not start on its own, and the board's columns and the agent jump instead of moving.

**Writing a 3D figure.** On the page, the figure's module builds its controls as for a 2D figure and calls
`mountScene(stage, options)` from `viz/gl/mount.js`:

```js
const scene = mountScene(stage, {
  scene: 'qlearning',                     // the scene module, src/javascripts/viz/gl/scenes/qlearning.js
  label: 'What the canvas shows, and its keys',
  aspect: 0.62, minHeight: 260, maxHeight: 520,
  init: { params },                       // the scene's starting state
  onMessage: message => { /* the scene's read-outs */ },
  onFallback: () => { /* no WebGL 2: build the 2D figure into the stage */ },
});
scene.send({ type: 'params', params });  // anything the scene understands
```

`mountScene` returns null where WebGL 2 does not exist at all; then the figure builds its 2D drawing at once. A
play button (`playButton` of `viz/lib.js`) takes `remoteLoop(scene.send)`, which tells the scene `run { running }`
and follows it with `sync(running)` when the scene stops by itself; `proxyLoop()` stands for either loop, so that a
figure can bind its button before it knows whether it will run in 3D or in 2D. The theme follows by itself.

In the worker, a scene is a module in `src/javascripts/viz/gl/scenes/`, listed in `SCENES` of `worker.js`. It
exports `camera`, the options of its orbit camera (`target`, `points` that must stay in view, `azimuth`,
`elevation`, `sway`, …) or a function of the canvas's width that returns them, and by default a function
`createScene(engine, init)` that returns the scene:

| Member | Called |
| --- | --- |
| `gpu()` | to make its GPU resources: at the start and again after a lost context |
| `message(message)` | with each message of the figure |
| `update(dt, time)` | before each frame: moves the simulation on; returns true while it needs more frames |
| `draw(pass)` | to draw, in the pass `'shadow'` (depth only) and then `'color'` |
| `overlay(width, height)` | optional: draws what is flat on the screen, after tone mapping |
| `hover(origin, direction)`, `tap(origin, direction)` | optional: the ray under the pointer or a tap |
| `theme()`, `motion()`, `resize()` | optional: the theme, the reduced-motion setting or the size changed |

`engine` gives the scene the WebGL context (`gl`), the theme (`colors`, `dark`), `still` (reduced motion), the
`camera`, `send(message)` for read-outs, `redraw()`, `shadowsMoved()`, the point lights (`light(i, …)`,
`lightCount`), what it stands on (`floor`) and what the shadows must cover (`bounds`), `program({ vertex, fragment,
shadow })`, which puts the shared GLSL of `shaders.js` in front of the scene's own (the uniforms of the frame, the
material model `shade()`, the soft shadows `shadowAt()`, and `writeColor()` for the HDR target) and makes the
variant of the shadow pass, and `text`, batches of labels and numbers. `props.js` draws many copies of a mesh in
one call (markers, arrows, an agent), `lines.js` lines of a given width in CSS pixels, and `geometry.js` makes
the meshes.

**Measuring.** With `introai-gl-debug` set to `1` in `localStorage`, each renderer records the intervals between
its frames, its CPU and GPU times (timer queries) and its draw calls, and `await window.IntroAI.gl.report()`
returns them; `window.IntroAI.gl.lose()` loses and restores every figure's context, to try the recovery. With
`introai-gl-mode` set to `page`, the figures are drawn on the page's thread instead of the worker, to compare the
two under load (for example a long task of 50 ms every 100 ms on the page).

## Simplified English

The front page and every week can have a second version of their text in simplified English (about 80%
ASD-STE100 Issue 9), for students whose first language is not English. The "Simplify" switch in the navigation
bar (before the search, on the pages that have a simplified version) swaps it in and back, block by block
(`src/javascripts/simplify.js`); formulas, code, figures and headings stay as they are. The text is written in
`src/simple/weekN.txt` (the front page's in `src/simple/index.txt`), one entry per paragraph, list item, table
cell or caption, keyed by a fingerprint of the original text, and compiled into `weekN/simple.json` (the front
page's into `simple.json`). A page with a simplified version has
`<meta name="introai-simple" content="simple.json">` in its head (`"simple": true` in `src/site.json`). With the
switch on, a page that the reader moves to (see "Moving between pages") comes in simplified English from the
start: the router fetches its `simple.json` with the page (once a visit) and puts the simplified text into each
part of the page before it is shown. What a script writes into a page (the front page's table of progress) has no
simplified version.

```bash
npm run simple                      # compile src/simple/*.txt
npm run simple -- --extract week3   # the blocks of a page and their fingerprints, to write from (index: the front page)
npm run simple -- --check           # stale entries, and lost formulas, links, code or numbers
```

`--extract` and `--check` load the pages in Chromium (see [Checks](#checks)). When the text of a page
changes, `--check` lists the entries whose original no longer exists; until they are updated, those blocks
show their original text.

## Preview locally

GitHub Pages publishes this branch as it is. The pages are plain HTML (`index.html`, `week1/` to `week7/`
and `quiz/`).
To preview them:

```bash
docker compose up --build
```

The site is served at <http://localhost:4567>.

## Formulas and pseudocode

Formulas are written in TeX in the pages, inline in `<span class="math">…</span>` and displayed on a line of
their own in `<div class="math">…</div>` (add `math--key` to set a key equation on a card). Pages with formulas
load `javascripts/katex.js` (KaTeX) and `javascripts/math.js`, which typesets them, and `stylesheets/math.css`.
Pseudocode listings use `<pre class="sh_pseudo"><code>…</code></pre>`, highlighted by the grammar in
`src/javascripts/pseudocode.js`; code listings are highlighted by `javascripts/highlight.js`.

A displayed formula is never wider than the column, on a phone either (`src/javascripts/math-fit.js`): a long
one breaks after a relation or an operation (=, +, ×) onto further lines, a multi-line environment
(`\begin{aligned}`) that is too wide shows its rows one by one instead (typeset beside it, by
`displayHtml` in `src/javascripts/math-options.js`), each of which can break too, and what still does not
fit (a single fraction wider than a phone) is made just small enough. Words in a formula (`\text{…}`) and
lists after commas break like text, so inline formulas stay inside a phone's column too. `npm run check`
opens every exercise and solution and fails if a formula needs scrolling sideways.

A drawn diagram (`<svg class="dg">`) on a narrow screen scrolls sideways instead: `src/javascripts/ui.js` keeps it
at least 3/4 of its viewBox width in pixels, so that its labels stay about 10 px on a phone instead of shrinking
to 5 px. It fades out on the side where there is more; `src/javascripts/scroll-fades.js` measures all of them in
one batch, after the browser's own layout.

### Formulas typeset in advance

`npm run prerender` (`scripts/prerender.mjs`) builds `_site/`, the files that GitHub Pages publishes from this
branch, with every formula of the pages and of the simplified English typeset by KaTeX in advance, with the
settings of `math.js` (`src/javascripts/math-options.js`). A page then shows its formulas at once: at a 4x
slower CPU, as on a mid-range phone, `math.js` takes 12-200 ms instead of 200-770 ms per week. The typeset
formulas are the same as those typeset in the browser, and the gzipped pages grow by 0-22 KB. The code listings
are highlighted in advance too, with the same highlight.js settings (`src/javascripts/highlight-languages.js`),
and the published pages no longer load `katex.js` (77 kB compressed) and `highlight.js` (12 kB); only the
practice quiz, which typesets its questions in the browser, keeps KaTeX.

`.github/workflows/pages.yml` builds `_site/` on every push and publishes it once GitHub Pages is set to
publish from the workflow: in the repository's Settings, Pages, set Source to "GitHub Actions" (once). Until
then GitHub Pages publishes the branch as it is, the formulas are typeset in the browser as before, and the
workflow only builds the site, which still fails if a formula cannot be typeset. The Check workflow also
loads the built site.

## Colour themes

The pages have a light and a dark theme, chosen from the menu in the navigation bar ("Match the system"
follows the device). `javascripts/theme.js`, loaded in the `<head>` of every page, applies the choice
before the page is drawn and remembers it in `localStorage`. The colours are CSS custom properties: the light
values in `src/stylesheets/_tokens.scss`, the dark ones in `src/stylesheets/_themes.scss`, so components
should use the tokens instead of fixed colours. The interactive figures take their colours from `COLORS` in
`src/javascripts/viz/lib.js`, which reads the tokens and updates them when the theme changes: canvases made
with `createCanvas` redraw by themselves, and a figure that uses derived colours (`sequential`, `diverging`)
re-renders with `onThemeChange(render)`.

Code listings are coloured with the `--code-*` tokens of each theme: bold blue keywords, teal names, orange
strings and grey italic comments. They were chosen to stay distinct with colour vision deficiencies (no
red-green or pink contrasts), so check a new colour with a colour-blindness simulator before changing them.

## Moving between pages

The site changes page without leaving the document (`src/javascripts/router.js`). The navigation bar, the
header with its animated network, the footer and the table-of-contents drawer stay; only the page changes:

1. **At once**, from `pages.json` (written by `npm run sync`, about 5 kB compressed, fetched when the browser
   is idle after the first page): the text of the header rolls over into the new page's in place (see "The
   header" below) while a wave of light runs through the network behind it, and the top of the material (the
   lecture and deadline boxes, the list of exercises, the learning objectives) replaces the old material.
2. **As soon as the page has arrived** (usually already in memory, see below): the rest of the material is put
   in below what the reader sees, in slices whose size adapts to the speed of the device, so that the
   network in the header keeps moving; the page's scripts that are not loaded yet are loaded (each only once
   per visit), and the page is set up a step a frame.

Back and forward return to the remembered scroll position of each page, also after a reload. Every page stays
an ordinary HTML document: an address opened directly, or anything unexpected (a failed request, a page that is
not one of the site's), is an ordinary page load, and in browsers with cross-document view transitions such a
load still morphs the header (`_hero.scss`, `hero.js`).

Because pages are no longer unloaded, everything a page sets up for its own material (listeners on `window`
or `document`, observers, animation loops) ends with it: `src/javascripts/page.js` gives each page view an
`AbortSignal` (`pageSignal()`, `onPageEnd()`), and the scripts that only some pages load (`math.js`,
`quiz.js`, `weekN.js`) register how they set up a page with `definePageScript`, so that the router can set
up a page again without loading them twice. `npm run check` visits every page in turn this way.

A page of the site is fetched in advance when the reader points at a link to it for 65 ms, touches it or
moves to it with the keyboard (`src/javascripts/prefetch.js`); the router keeps it in memory, and lets the
browser fetch the scripts that page will need. Nothing is fetched in advance when the reader has asked the
browser to save data.

KaTeX itself is in `javascripts/katex.js`, apart from `math.js`: the site that the Pages workflow publishes
has its formulas typeset in advance, so `scripts/prerender.mjs` removes `katex.js` (260 kB) from every page
but the quiz. Where formulas are typeset in the browser, the router typesets each slice before it goes in.

## The header

The header has the same height on every page (`--hero-height` in `_hero.scss`, the height of the front page's
header at that width), and its text starts at the same place, so a new title replaces the old one where it
stands. The line under the title of a week (the reading time, the exercises, the done ones) is a bar of glass at
the foot of the header, centred over the network; its items are wide enough for every week's text, so a title of
one line or three does not move it, and its icons stay where they are from week to week.

When the router changes page (`src/javascripts/hero-text.js`), the text of the header changes in place: the
letters of the title roll over into those of the new title from left to right, the numbers (the week, the
reading time, the exercises, the done ones, already the reader's own count) roll like the digits of a counter,
up or down, and the words that stay ("of 7", "exercises", "done") stay where they are. The new text is in the
page from the start, in its final place, but transparent while the animation draws each letter over it, where
the browser has put that letter; only transforms and opacity are animated, which the compositor runs at the
screen's own rate (60, 120 or more times a second) while the rest of the page comes in, and nothing moves when it
ends. The header starts to change in the frame after the click, whose own frame shows the click at once
(`router.js`). Parts that one page has and the other has not (the front page's lead and button) fade out or in.
A "Done" mark rolls the count under the title too.

The first page of a visit opens with an intro (`hero.js`, `hero-text.js`, `_hero.scss`, about 1.5 s): the
network bursts out of a point of light in a spiral, with a shockwave, and connects as it settles; an aurora of
the accent colours glows up behind it and a line of light scans the header; then the text decodes and the
numbers count up. It starts with the first frame, so on a slow connection it is what the reader watches while
the page arrives. The text is never kept waiting long: the title is the largest text of a week, which browsers
time as the moment the page is seen (Largest Contentful Paint), so if the page is not ready to bring it in within
0.65 s of the burst, it fades in at once while the burst goes on (`hero-intro--late`), and after 1.6 s it is shown
in any case. A click, a key, the wheel or a touch ends the intro at once, and there is none when the reader
prefers reduced motion, on a reload, when going back or forward, or at an address with a section (`#…`).

## The navigation bar

The bar (`src/partials/navbar.html`, `_navbar.scss`, `navigation.js`) is sized in px, and fits on one line at
every width from 320 px with every text size (the table in `_navbar.scss` says what each button shows at each
width). From 1200 px the links of the pages are in the bar, and a pill behind the current page's link slides to
the next one when the router changes page (a single element, moved by a transform; until the script has made it,
the link has a pill of its own, so nothing changes when it takes over). Below 1200 px they are in a menu, whose
button comes first after the logo and names the page that is shown ("Week 3"; from 576 px). The "Simplify" switch
of the simplified English and the search come next, then the settings of reading (zen mode, text size, colour
theme, table of contents) in one group. Once the page scrolls, a soft shadow lifts the bar off it (a
scroll-driven animation; in browsers without them the line under the bar stays alone).

## Text size

The "Aa" menu (`src/javascripts/font-size-menu.js`) sets `data-font-size="large"` or `"xlarge"` on `<html>`,
which raises the root font size from 16px to 18px or 20px; `theme.js` restores it before the page is drawn.
Everything in the page is sized in `rem`, so it follows. The navigation bar (`_navbar.scss`) is sized in `px`
on purpose, so that it keeps its size and still fits on one line.

## Search

The search (`src/javascripts/search.js`, styles in `_search.scss`) needs no index file. The first time it
opens, it fetches the pages of the navigation bar (not the quiz, whose questions are not in its HTML) and
splits them into sections and exercises, leaving out formulas, figures, buttons and the folded example
solutions (whose answers would show in the results), so the results always match the pages. Every term of the
query must occur in a result; titles count more than the text. A result links to the anchor of its section or
exercise. The anchors are made from the heading text
(`src/javascripts/anchors.js`), the same way in the page and in the search; a heading that has an `id` in the
HTML keeps it, so links such as `../week4/#optimization` stay valid, and the earlier addresses
(`#section-12-…`, `#exercise-3-…`) still lead to their section or exercise. An exercise opens when its
address is visited.

## The practice quiz

The questions are in `src/javascripts/quiz/questions.json`, 20 for each week. Each has the question `q`, four
`options` with the correct one first (`answer` is 0; the page shuffles the options), and an explanation
`explain`. All three may contain HTML and formulas in `<span class="math">…</span>`. Keep the options of a
question similar in length and form, so that the longest one is not a giveaway. Results are kept in the
reader's browser only (`localStorage`, key `introai-quiz-v1`). `quiz/#week-3` opens the questions of week 3.

The questions of the sample exam (*Sample Multiple Choice Questions*, DATA15001, 2025) are in
`src/javascripts/quiz/exam.json`, in the same form, each with the `week` whose material it tests (shown on its
card). Their wording is the exam's own, so their options are not evened out; only the classes of the kNN
question are called "Class A" and "Class B", not to be confused with the letters of the options. The exam's
question on the two key ideas of deep learning (end-to-end learning and representation learning) is left out:
the course covers end-to-end learning only in an extra section of week 4. They are a deck of their own
(`quiz/#sample-exam`, results under the ids `exam-1` to `exam-11`) and are in the mixed bag too. `npm run sync` writes the decks into `quiz/index.html`; the number of questions in its header and first
paragraph is written by hand.

## Glossary

`glossary/index.html` defines the main terms of the course, each with a link to the section that introduces
it (the page check verifies those links). The footer of every page and the front page link to it, and the
search indexes it like the weeks (its footer link has `data-search`). It is not in the navigation bar, which
is full. Its sections have no numbers: `data-unnumbered` on `#material` turns them off in the table of
contents and the search.

## Progress

Every exercise has a "Done" switch in its header (`src/javascripts/progress.js`). A week marks the done
exercises in its list of exercises and counts them under its title ("2 of 5 done"), and the front page shows a table of
the weeks under the course schedule: the exercises marked done and the questions answered in the practice
quiz. Like the quiz results, the marks stay in the browser (`localStorage`, key `introai-progress-v1`, by
the stable anchors of the exercises); nothing is sent anywhere.

## Shared parts and dates

The head, the navigation bar, the footer and the scripts at the end of every page are written once, in
`src/partials/`, and copied into the pages by `npm run sync` (also part of `npm run build`): it rewrites the
regions between `<!-- shared:NAME -->` and `<!-- /shared:NAME -->`, with the title, the scripts and the
simplified-English setting of each page from `src/site.json`. Edit the partials or `src/site.json`, not the
regions in the pages. The pages themselves stay plain HTML, so GitHub Pages serves them as they are.

GitHub Pages cannot send security headers, so the head of every page carries the Content-Security-Policy
of `docker/nginx.conf` as a `<meta http-equiv>`: scripts, styles, fonts and requests only from the site
itself. `npm run sync` takes it from `docker/nginx.conf`, so the two cannot drift apart; `frame-ancestors`
is left out because browsers ignore it in a `<meta>`.

`npm run sync` also writes the line under the title of each week (`<ul class="page-hero__meta">`): the
reading time (about 200 words a minute) and the number of exercises, counted from the page, without the
parts that are commented out, and how many of them are done (written as none; `progress.js` fills in the
reader's number). They are in the page itself, so they are there when it is first drawn.

The dates of the course are in `src/schedule.json`. A date in a page or in `src/simple/weekN.txt` is written
as `<time data-date="lecture-5">We 11/11</time>`; `npm run sync` fills in its text and its `datetime` from the
schedule, so next year's dates change in one file. `npm run sync -- --check` only reports pages that are out
of date.

## Course folder for students

`starter/` is the course folder that students download from the front page as
`files/intro-to-ai-starter.zip`: a uv project with Python 3.12 and the course's packages locked in
`uv.lock`, a `check_setup.py` and a README. Its `pyproject.toml` lets uv take only releases that are at least
14 days old (`exclude-newer`), also for the packages that students add, and on Linux takes PyTorch from the
CPU-only index (about 200 MB instead of about 3 GB with the CUDA libraries). `npm run build` (or
`npm run starter`, `scripts/starter.mjs`) packs the files of `starter/` into the zip, uncompressed and with
fixed dates, so the same files always give the same zip; the Check workflow fails if the committed zip does
not match them.

Before a new course, update the locked versions and rebuild the zip:

```bash
cd starter
uv lock --upgrade
cd ..
npm run starter
```

## Checks

Every push and pull request runs `.github/workflows/check.yml` on GitHub Actions:

- `npm run build` and `npm run simple` must leave the repository unchanged: the committed assets, shared
  parts, dates and `weekN/simple.json` are what the sources build;
- `npm run simple -- --check`: no simplified-English entry has lost its original;
- `npm run budgets`: every script and stylesheet is within its size budget (see "Performance");
- `npm run check` (`scripts/check-pages.mjs`) loads every page in Chromium, on a desktop and at phone width
  (390 px), with the simplified English off and on. It fails on errors in the console, uncaught
  exceptions, requests that the Content-Security-Policy blocks, formulas that KaTeX cannot typeset,
  duplicate ids, links to pages, files or anchors that do not exist, and pages wider than the phone.

To run the page checks locally:

```bash
npm ci
npx playwright install chromium
npm run check
```

`CHROMIUM_PATH=/path/to/chromium npm run check` uses a Chromium that is already installed.

Every Monday, `.github/workflows/links.yml` asks every link to another site whether it still answers
(`npm run links`, `scripts/check-links.mjs`). If a link is broken (404, 410, a name that does not resolve,
an expired certificate), the open issue labelled `links` lists it, and the issue is closed when all links
work again. Sites that turn robots away (401, 403, 429) are listed but do not count as broken.

Every day, `.github/workflows/upstream.yml` compares the original course
([materiaalit/intro-to-ai](https://github.com/materiaalit/intro-to-ai), branch `gh-pages`) with the last
commit merged here, recorded in `.github/upstream-commit`. If the course has changed, the open issue
labelled `upstream` lists the new commits and the files they change. After merging them, write the newest
merged commit into `.github/upstream-commit`; the next run closes the issue.

Dependabot (`.github/dependabot.yml`) proposes weekly updates of the npm packages, the actions and the
Docker base images, each release only 14 days after it came out (most malicious releases are found and
pulled within days). The actions in the workflows are pinned to commits (with the version in a comment),
and every job gets only the permissions it needs. A fork runs scheduled workflows only after Actions are enabled in its
Actions tab, and opens issues only if Issues are on (Settings, General, Features).

## Performance

What a reader downloads and what the browser does, and how to keep it small:

- **No jQuery, no Bootstrap JavaScript.** The exercises fold open with `src/javascripts/collapse.js` (a closed
  exercise is `hidden="until-found"`, so the browser's search in the page finds text in it and opens it), and
  the menus of the navigation bar are `src/javascripts/dropdown.js`; both keep Bootstrap's classes, so its CSS
  still draws them. `main.js` went from 196 kB to 53 kB (69 to 18 kB compressed).
- **ES modules.** The scripts of the pages are modules (`<script type="module">`); what several of them use
  (`page.js`, the figure toolkit `viz/lib.js`, …) is in `javascripts/chunks/` and is loaded once however many
  weeks the reader opens. `katex.js` and `highlight.js` are plain scripts that the pages with formulas or code
  load before the modules (and that the published site does without).
- **Stylesheets.** `stylesheets/main.css` has only the Bootstrap parts and utility classes that the pages use
  (`src/stylesheets/_utilities.scss`: add a utility class there to use it); KaTeX's styles are in
  `stylesheets/math.css`, linked only by the pages with formulas.
- **No layout shifts.** The controls of the navigation bar, the list of exercises of a week and the decks of
  the quiz are written into the pages (`npm run sync`) instead of being added by scripts; Inter is preloaded,
  and until it arrives the text is drawn in "Inter Fallback", Arial scaled to Inter's metrics
  (`src/stylesheets/_fallback-font.scss`). Pictures below the first screen load when they come near, with
  their space kept (`aspect-ratio`); diagrams are lossless WebP and photos come in a 1200 px version.
- **Off-screen blocks are skipped.** The blocks of the material that are off screen are neither laid out nor
  painted until they come near it (`content-visibility: auto` in `_ui.scss`): on a long week most of the elements
  are in formulas (Week 3: 12 500 of 16 000), and laying them all out at once blocked a phone for seconds. Each
  block keeps the height it last had when shown (`contain-intrinsic-size: auto`), so the page does not move when
  it is skipped again. A jump to a section and a restored scroll position (back, forward, reload) lay everything
  out first (`html.render-all`: `renderAll()` in `utils.js`, `router.js`, `theme.js`), so they land on the same
  line as without skipping. The scripts that measure boxes (`math-fit.js`, `scroll-fades.js`) leave the skipped
  ones alone (`isRendered()` in `utils.js`: measuring one would lay its block out) and measure them when they
  come into view. On Lighthouse's mobile profile (slow 4G, a 4 times slower CPU) Week 3's blocking time went from
  3.0 s to 0.35 s and its DOMContentLoaded from 4.2 to 2.6 s; a change of week by the router is set up in 1.0 s
  instead of 5.1 s.
- **Figures and header.** The decision regions of the k-NN figure are computed without allocations into one
  `ImageData` (12 times faster). The 3D figures are drawn in a worker, and their engine is loaded only when one
  of them is about to be built (see "The 3D figures"). The network in the header is drawn in a worker
  (`src/javascripts/hero-render.js`, on an OffscreenCanvas that `hero.js` hands over; on the page itself in a
  browser whose workers cannot draw), with every frame of a screen of up to 100 Hz and every second (third,
  fourth) frame of a faster one: 60 to 100 times a second, also while the page is busy (the wave of a change of
  page, the intro of a first visit), which it does not slow down. It moves by time, not by frame (it ran twice as
  fast on 120 Hz screens), and its lines and nodes are drawn grouped by opacity (some twenty strokes a frame
  instead of three hundred, nothing allocated per frame), with the fade towards the text drawn into it rather
  than a CSS mask, which cost a compositing pass every frame (the mask is used only during the intro).
  `hero.js`, which the `<head>` waits for, is 1.6 kB.
- **Changes of page start at once.** A click on a page shows its effect in the next frame (the pill of the bar,
  the wave of the network, the top of the new page): the letters of the header start to roll in the frame after
  it, and the page itself is parsed after that, so the click's own task is short (7 ms on a desktop, 30 ms at a 4
  times slower CPU, instead of 35 and 150 ms) and nothing stands still while the page comes in. The rolling
  letters, the pill and the fades are transforms and opacity, run by the compositor at the screen's own rate.
- **Service worker** (`src/sw.js`, written to `sw.js` by `npm run sync`). GitHub Pages lets files be cached
  for 10 minutes only; the service worker keeps them, so that a returning reader loads nothing that has not
  changed, and the pages they have opened can be read offline. Its version is a hash of the site's content, so
  any change publishes a new one, which replaces all stored files; the open page then changes page with
  ordinary page loads. To take it away, publish a `sw.js` that deletes the caches
  (`caches.keys()` → `caches.delete`) and calls `self.registration.unregister()`.
- **Budgets.** `npm run budgets` (`scripts/check-budgets.mjs`, part of the Check workflow) fails when a script
  or stylesheet grows over its compressed size limit, or what a week loads on a first visit goes over 80 kB.
  Raise a limit there, on purpose, when the growth is worth it.

Tried and left out, measured: KaTeX's MathML-only output (four times smaller formulas, but browsers draw
aligned equations and limits badly without a math font).

## Rebuild the assets

The shared JavaScript, CSS and fonts in `javascripts/`, `stylesheets/` and `fonts/vendor/` are built from
`src/` and committed, because GitHub Pages does not run a build. After changing `src/` or the dependencies:

```bash
npm ci
npm run build
```

Then commit the changes in `javascripts/`, `stylesheets/` and `fonts/vendor/`.

