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

The course staff's own updates are included up to commit `336d525` of the original `gh-pages` branch
(December 2026).

Compared with the original material:

- **Front-end dependencies:** Bootstrap (its CSS only), highlight.js and Font Awesome are upgraded and, like the
  Inter font and KaTeX (for the formulas), served from this repository instead of third-party CDNs; jQuery and
  Bootstrap's JavaScript are gone (see "Performance"). The shared JavaScript and CSS are built from `src/`.
- **Docker preview:** a `Dockerfile` and `compose.yaml` to preview the site locally.
- **Corrections in weeks 1–7:** factual errors and broken code examples are corrected.
- **The notes in a new voice:** the prose of weeks 1–7, with their bonus and extra sections, is rewritten: each
  idea starts from the question it answers, is worked through
  concrete examples, and is argued in prose instead of bold labels and lists. The exercises (which must match the
  official course, and do so but for the PyTorch in two of them), the formulas, code, tables, diagrams and figures
  are as they were, and so are the anchors of the sections. The rewrite also corrected small factual slips, such as
  the longest wavelength of Week 5's positional encoding, SRGAN against bicubic interpolation and where a random
  forest draws its features.
- **PyTorch in the exercises:** the two exercises that used TensorFlow and Keras, on the activation functions
  (Week 4) and on the autoencoder (Week 5), use PyTorch here, with the complete script on the page. The tasks and
  the points are the same; the code and the exact numbers differ from the official course.
- **Removed:** the original course's Google Analytics tracking, cookie banner and disabled login form,
  unused images, and the icon and font files the pages never load.
- **Design:** a new look (Inter font, a sticky top bar, a header for each week, cards for hints and
  exercises, a table of contents that highlights the current section) and interactive figures in every
  week, from search algorithms and alpha-beta pruning to attention and Q-learning. The figures run the
  algorithms described in the text, in the browser; their code is in `src/javascripts/viz/`. A figure is
  built when it comes near the screen or when the browser is idle (`mountAll` in `viz/lib.js`), so it does
  not hold up the loading of the page, and its animation runs only while it is on screen. Nine of them are
  real-time 3D scenes drawn in a worker (see "The 3D figures" below): the river crossing and the search of Week 1,
  logistic regression (Week 3), the multilayer perceptron (Week 4), Q-learning, the boids and dead reckoning
  (Week 6), and the race of specification gaming and model collapse (Week 7).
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
  bonus beside the track is worth enough (`src/javascripts/viz/specgaming.js`), in 3D a small track that a kart drives
  (see "The 3D figures").
- **Alignment in practice:** Week 7 ends with an optional section on what is actually done to language models:
  supervised fine-tuning, reward models (logistic regression on pairs of answers), the KL-regularized objective
  and its optimum, a Boltzmann distribution over answers, Goodhart's law when the reward model is optimized too
  hard, DPO, how models are taught to refuse (refusal and borderline examples, red-teaming, Constitutional AI,
  deliberative alignment, classifiers, data filtering and unlearning), why that training is shallow, and whose
  values decide what is refused.
  It has two figures. The first computes the KL-regularized optimum of RLHF exactly, in a toy model where
  answers differ only in length (`src/javascripts/viz/boltzmann.js`, `boltzmann-core.js`): the reference policy is
  a Beta(4, 7) density, the true value 3ℓ(1 − ℓ), and the reward model the same up to ℓ = 0.42 and its tangent beyond;
  lowering β on a slider from 10 to 0.01 moves π* ∝ π_ref e^{r̂/β} to longer answers, and a small chart follows the
  reward model's score (which always rises) and the true value (which peaks at β ≈ 0.09, KL ≈ 0.52 nats, and falls)
  against the KL divergence, on a square-root scale as in Gao et al. (2022). The second trains a network
  (2 → 24 → 24 → 1, tanh, Adam with a weight decay) on a map of requests to learn where to refuse
  (`src/javascripts/viz/refusal.js`, `refusal-core.js`): with its first settings it refuses the harmful requests,
  answers all 27 disguised ones (past tense, role play, another language) and refuses 9 of the 16 borderline ones;
  the weight of harmlessness λ = 4 refuses 14 of them and λ = 0.25 only 3; training on the borderline examples
  refuses none (but then λ = 0.25 answers 3 of the 25 harmful requests, and λ = 4 refuses 3 borderline ones); the
  red-teamers' finds close the past tense and the role play but not the other language. The model of each choice is
  the network trained from the same seeded start on that data, so these numbers do not depend on the order of the
  reader's clicks. Both figures are drawn in a worker (see "Performance").
- **Header and course map:** the network behind the title of every page is a 3D scene in WebGL 2, drawn in a worker,
  that takes a formation of its page's subject and morphs into the next page's as the reader moves on; on the front
  page, a course map of the seven weeks in the same style replaces the cover picture (see "The header" and "The
  course map").
- **Colour themes:** light and dark, following the device's setting by default.
- **Text size:** normal, large or extra large reading text, from the "Aa" menu in the navigation bar.
- **Search:** the search button at the right of the navigation bar, Ctrl+K (⌘K on a Mac) or the / key
  searches the sections and exercises of the front page and weeks 1–7, and goes to the chosen one.
- **Zen mode:** the material without the navigation bar, page header, lecture and deadline boxes and footer
  (the lotus button or the Z key; Z or Esc leaves it).

## The 3D figures

Nine figures are drawn in 3D, where their ideas are spatial: logistic regression (Week 3) as the model's
probability over the plane of its two features, a ramp that turns and sharpens as the model trains, cut by a pane of
glass at the height of the threshold, so that moving the threshold visibly changes nothing of the model, only which
points (they sit on the surface at their predicted p) lie above the glass; Q-learning (Week 6) as a board of columns,
one for each cell, each as high as the value of its best action, so that the value of the goal spreads back over the
board like a landscape filling in; the boids (Week 6) as a flock of 3000 birds (1400 on a narrow screen) in a box of
space, whose shadow moves over the floor below; the multilayer perceptron (Week 4) as the network's output over the
input plane, a surface that bends into shape while the network trains, with the decision boundary where it crosses
one half; the search of Week 1 as a board of tiles that rise as the search takes them from `node_list`, in the order
of the search and in its colours (bluer = later), with a glow that runs behind the search (a ring that spreads evenly
for breadth-first search, a deep probe for depth-first search, a beam towards the goal for A\*), the frontier edged in
yellow, walls standing, mud sunk and hatched, the start and the goal on pedestals and the path found as a lit tube;
and Week 7's race as a small track that a kart drives, with the checkered finish under a gantry, the bonus pad that
glows while it is lit and fills a ring as it recharges, the race that we meant painted as a dashed line (it fades
ahead once the kart leaves it), the route that the plan will drive as orange beads, and the value of the plan on every
cell; and model collapse (Week 7) as a landscape of ridges, the distribution of each generation behind the next,
from the original at the back to the newest in front, so that the tails erode generation after generation; the river
crossing of Week 1 as a stretch of a small river between meadows, with the four of the puzzle and their boat to the
proportions of the real things (see [The river crossing](#the-river-crossing)); and dead reckoning of Week 6 as six
toy rovers that drive the plan on a floor marked out in sides of 50 cm, their wheels rolling, the plan laid as tape and the start
painted as a target; the lead rover's trail is coloured by its error (blue, then aqua, amber and red), a translucent
ghost drives where the robot believes it is with its error in centimetres beside it, an ellipse of two standard
deviations (from the covariance of the six positions) grows while they drive blind and snaps tight at each position
fix, where the lead rover flashes a beacon with a line to the corner it aims for, and red lines join where each
stopped to the start. Every control, read-out and explanation of their 2D versions is kept, and the 2D drawing stays
as their fallback. Their engine is in `src/javascripts/viz/gl/`, WebGL 2 written for the site
without a library, built into `javascripts/gl/` by its own entry in `scripts/build.mjs`, which leaves out the comments
and the indentation of the shaders (`scripts/shaders.mjs`).

**Where each part runs.**

- *The page* keeps the figure's controls and read-outs (ordinary DOM controls, reachable by keyboard) and the
  canvas. `viz/gl/mount.js`, in the week's bundle, loads `javascripts/gl/host.js` when the first 3D figure of a
  page is about to be built; host.js forwards the reader's pointer, wheel, touch and keys, the canvas's size and
  pixel ratio (at most 2), whether it is on screen and the tab shown, the colour theme and the reduced-motion
  setting as messages, and passes the scene's read-outs back to the figure. It hands the canvas over when the reader is
  within two screens of the figure: a page has up to three of them, each takes a context, its programs and tens of
  megabytes of the GPU's memory, and some readers never get there. Until then the worker only loads what the figure
  will need (the scene's module and the letters).
- *A module worker* (`javascripts/gl/worker.js`), one for all the 3D figures of a page, gets each figure's canvas
  (`transferControlToOffscreen`) with a WebGL 2 context of its own, and runs everything else: the scene, its
  simulation (the Q-learning, the training of the network and of the logistic regression and the generations of
  model collapse with the same code as their 2D figures, `qlearning-core.js`, `mlp-core.js`, `logreg-core.js` and
  `collapse-core.js`; the flock with the rules and constants of its 2D figure in three dimensions, `boids-core.js`;
  the search and the plan of the race with those of their 2D figures, `search-core.js` and `specgaming-core.js`),
  the camera and the drawing, so the figures keep moving and answering whatever the
  page is busy with. Each scene is a module of its
  own (`javascripts/gl/chunks/`), loaded when its figure is built. The worker is terminated when the page view
  ends.
- *The GPU* draws everything, in a few instanced calls: the board's columns are one mesh drawn once for every
  cell, stretched to its height and with its top coloured from its four Q-values in the fragment shader; the birds
  are instances of one mesh whose wings flap and roll into the turns in the vertex shader; the network of Week 4
  and the logistic regression of Week 3 are evaluated from their parameters in the shaders themselves, for the
  surface's height in the vertex shader and, with its exact gradient, for its normal, colour and lines in every
  pixel; and the ridges of model collapse are one instanced mesh, a fin with rounded top edges whose height over
  each category the vertex shader reads from a texture of the history (a row per generation, written once). The 351 tiles of the search are one
  instanced call, each tile's state (its order, the frontier, its glow) coloured in the fragment shader; the kart of
  the race is one mesh whose wheels turn in the vertex shader.
- *The compositor* only shows the canvas, and fades it in when its first frame is ready.

**The frame.** The scene is drawn into a multisampled HDR target (RGBA16F, 4 samples) with a physically based
material for diagrams: a GGX specular lobe on a soft diffuse. It is lit by a key light with soft shadows (a
1024 x 1024 shadow map with percentage-closer soft shadows, drawn again only when something in it has moved; the four
pixels of a quad turn their samples to different angles and share what they find through the screen-space
derivatives, which takes the grain out of wide penumbras without more samples), up to four point lights (the glow of
the goal, the pit and the agent), and a studio environment of five spherical Gaussians, whose specular light has
closed forms for any roughness (the split-sum approximation without a cubemap) and whose diffuse light is projected
once onto nine spherical harmonics. What is opaque is drawn first, then the floor, then what blends over both: the
floor's soft shadows are the dearest pixels of a frame, and this way they are worked out only where the floor is seen.
The floor is the colour of the figure's stage, so the scene stands on the page: the tone curve is run backwards on the
CPU to find the light that comes out as exactly that colour, which only shadows darken. Then bloom (a chain of 13-tap
downsamples, the first with Karis's weights, and tent upsamples), AgX tone mapping and dithering. Labels and numbers
are drawn from a signed-distance-field atlas that the worker makes from the site's Inter (loaded with `FontFace`), so
they stay sharp at any size and angle. The light theme is a high-key white studio with soft grey shadows and little
glow; the dark theme a low-key one with a blue rim light, a pool of light on the floor and glowing emissive parts.

**What keeps frames cheap.** A frame is drawn only when something changed (the camera moves or sways, a
simulation runs, the size or the theme changed), never sooner than 9.2 ms after the last one (the header's rule:
every frame of a screen of up to 100 Hz, every second or third of a faster one), and not at all while the figure
is off screen, the tab hidden or the scene stopped (`rest`, below). The picture never depends on how busy the
computer is: its resolution is that of the screen (with at most two pixels to each CSS pixel and at most 2.4
million in all, which only a very large canvas exceeds; a filter that keeps edges, Catmull-Rom, scales that one
up), and nothing of it is given up for speed. What is saved is only what nobody can see: figures, plants, grass
and ground outside the picture, the ground under the water and the grass (drawn last, where the depth test skips
what is hidden), the parts of a reflection that the water does not show; and in the shaders whatever counts for
nothing where it is: pores and threads finer than the pixels, the earth under closed turf, the mist before it
begins. What never changes is worked out once: the shadows of what stands still, how the sward varies over the
meadow, and at the river the whole picture of what stands still, as long as the view rests. Of two graphics
cards the engine asks for the stronger one (`powerPreference`), but it is the browser that decides: on Linux a
browser draws everything on the card that it was started on. A scene moves on by the time that has passed since the last frame, up to a
second, so that a late one does not slow it down; what is worked out step by step catches up too, the waves of the river
and the flock by a quarter of a second at most, and the flock only as long as its steps leave time for the frame. The
scenes write into typed arrays made once, which leaves little to the garbage collector. The flock's 3000 birds find their
neighbours in a grid of cells as wide as the view radius, and a boid looks at no more than 32 of them. What changes in
every frame (the uniforms, the birds) is written into new storage each time, because the GPU may still be reading the
last frame's. The driver compiles a figure's programs on its own threads, and the worker asks now and then whether they
are done instead of waiting for them, so that one figure's start does not stop another; it gives the driver a few of them at
a time, because the same driver draws the page, whose turn comes in between. A figure that has been off
screen or stopped for three seconds gives back its targets and its shadow map (and the river its reflection and its mist),
most of what it takes of the GPU's memory, and its next frame makes them again; its programs and meshes stay.

**Fallbacks.** Where the browser cannot start the module worker or hand a canvas over, or where the worker gets
no WebGL 2 context, the same scene is drawn on the page's own thread (`worker.js` imported by host.js, on a new
canvas). Where the page has no WebGL 2 either, or only one that the processor draws without a graphics card (a few
frames a second, at the cost of the whole page), or where a shader does not compile, the figure draws its 2D picture.
Without `EXT_color_buffer_float` the target is RGBA8 and there is no bloom.

A WebGL context can be lost at any moment: the GPU was reset, or the browser took it back. The page then hides the
canvas, which would turn black. When the browser restores the context, everything on the GPU is made again and the
scene goes on where it was, or starts, if it was lost before its first frame. If it does not come back within five
seconds while the reader is looking, the 2D picture takes over. Whatever takes over goes on from there: with the
controls as they are at that moment, and with what the scene had reached (the walls that the reader drew, the network
as far as it was trained, the rovers as far as they had driven), which the worker sends along when it gives up. The game
at the river is the page's, so it goes on as it stands, and a meal that nobody has seen yet is still served. Only a flock
is scattered anew, and a worker that breaks as a whole takes what it knew with it.

**Accessibility and preferences.** Each canvas has an `aria-label` that describes the scene and the keys; it is
focusable, and the arrow keys turn the view, + and − zoom and 0 or Home go back. The wheel zooms only with Ctrl
(or a pinch on a touchpad) or once the figure has the focus, so it still scrolls the page; on a touch screen a
sideways swipe turns the view and a vertical one scrolls the page. The Q-learning board has a hidden grid of its
cells: moving through it with the arrow keys shows each cell's values in the scene and reads them out, and the
values are printed on the tops where they are large enough (as in the 2D figure) and in a card for the cell under
the pointer or a tap. The search and the race have such grids too: the search's tiles show the order of their visit
(and on the frontier what the priority queue sorts by) where they are large enough, and its card gives a cell's path
cost, h and, for A\*, their sum; in its grid Enter or Space draws on a cell with the tool and S and G move the start
and the goal. The search's board is drawn on in 3D as in 2D: a press on a tile paints it, a press on S or G drags it,
and a press beside the board turns the view (a pinch with two fingers always zooms). The race's card gives a cell's
value and those of its four moves, the plan's in the accent colour. In the logistic regression a click or a tap on the surface adds a point of the chosen class
there (under the pointer a faint copy shows where), as a click on the 2D figure does; in model collapse the ridge
under the pointer or a tap shows its generation, and the probability it gives the category against the original's,
in a card. With reduced motion nothing moves by itself: the
camera does not sway or glide, the flock does not start on its own, the board's columns and the agent, the logistic
regression's surface and glass and the ridges of model collapse jump instead of moving, the search's tiles jump and
its path appears whole, and new points show the race's whole episode at once.

**Writing a 3D figure.** On the page, the figure's module builds its controls as for a 2D figure and calls
`mountScene(stage, options)` from `viz/gl/mount.js`:

```js
const scene = mountScene(stage, {
  scene: 'qlearning',                     // the scene module, src/javascripts/viz/gl/scenes/qlearning.js
  label: 'What the canvas shows, and its keys',
  aspect: 0.62, minHeight: 260, maxHeight: 520,
  init: () => ({ params }),               // what a scene starts with: asked for each time one is made
  still: 'qlearning',                     // optional: a picture to wait with (see The river crossing), and what a
  waiting: 'Loading the board',           //   sign over it says if that takes more than a moment
  ruler: controls,                        // optional: an element as wide as the stage usually is, if it is shown larger
  onMessage: message => { /* the scene's read-outs */ },
  onWake: () => { /* optional, for a figure that stops its scene: the reader has clicked on it */ },
  onFallback: state => { /* no 3D: build the 2D figure into the stage, from what the scene had reached */ },
});
scene.send({ type: 'params', params });  // anything the scene understands
scene.rest(true);                        // stops it, until rest(false)
```

A scene that is stopped keeps its picture: no time passes in it, and nothing is drawn, except one frame where its size, the theme
or a message of the figure changes how it looks. It takes no input but a click, which does what a tap does in a scene that is not
stopped and tells the figure (`onWake`), which can then have it go on.

What the figure has sent before a scene was made comes after its `init`, which knows it already: a message that must not
be played twice has a number (the moves at the river, the drives of the rovers, every restart of the search), and `init`
says which was the last.

`mountScene` returns null where WebGL 2 does not exist at all; then the figure builds its 2D drawing at once. A
play button (`playButton` of `viz/lib.js`) takes `remoteLoop(scene.send)`, which tells the scene `run { running }`
and follows it with `sync(running)` when the scene stops by itself; `proxyLoop()` stands for either loop, so that a
figure can bind its button before it knows whether it will run in 3D or in 2D. The theme follows by itself.

In the worker, a scene is a module in `src/javascripts/viz/gl/scenes/`, listed in `SCENES` of `worker.js`. It
exports `camera`, the options of its orbit camera (`target`, `points` that must stay in view, `azimuth`,
`elevation`, `sway`, …) or a function of the canvas's width that returns them, and by default a function
`createScene(engine, init)` that returns the scene. `init` is what the figure's `init` gave, and in `init.state` what
the scene had reached that this one takes the place of, if there was one. If a scene needs more than its code before it
can start, its module also exports `parts`, a map from names to functions, the longest first, each of which works out one part
of it as plain data and needs none of the others. They are called when the reader is near, by several threads at once
(`crew.js`), and what comes of them is the third argument, by their names. Two more exports are for such a scene: `ahead(engine)`
names programs that the driver can begin with meanwhile, and `later`, a map like `parts`, holds what the scene can do without at
first, which one helper makes once the picture is there. The scene:

| Member | Called |
| --- | --- |
| `gpu()` | to make its GPU resources: at the start and again after a lost context |
| `message(message)` | with each message of the figure |
| `update(dt, time)` | before each frame: moves the simulation on; returns true while it needs more frames |
| `draw(pass, part)` | to draw, in the pass `'shadow'` (depth only), in `'reflection'` if there is water in the picture (`engine.reflection`, below), and then in `'color'`; `part` only for a scene with `movers` |
| `movers(visit, next)` | optional: calls `visit(x, y, z, radius, solid)` for balls round all that moves, and `next()` after each thing (`solid`: it casts a shadow and is mirrored). What does not move is then drawn once, not in every frame (`plate.js`, see [The river crossing](#the-river-crossing)), and `draw` is asked for one `part` at a time: `'still'`, `'moving'`, `'water'`, or `'surface'`, the water's shape once more |
| `stands()` | with `movers`: whether what does not move looks as it did in the last frame |
| `settled()` | optional: draws into the shadow map what never moves, once, and again after `engine.shadowsMoved(true)`; `draw('shadow')` then draws only the rest, on top of it |
| `shaded()` | optional, after `settled()`: these shadows can be read now, for a scene that draws them into something of its own |
| `overlay(width, height)` | optional: draws what is flat on the screen, after tone mapping |
| `hover(origin, direction)`, `tap(origin, direction)` | optional: the ray under the pointer or a tap |
| `press(origin, direction, pointer)`, `drag(…)`, `release(cancelled)` | optional: a scene that is drawn on; a press it takes (`true`) drags in the scene instead of turning the camera, and a second finger lets it go (`release(true)`) |
| `theme()`, `motion()`, `resize()` | optional: the theme, the reduced-motion setting or the size changed |
| `later(name, made)` | with each thing of the module's `later`, when it is there |
| `state()` | optional: returns what the scene has reached, as plain data, for the scene or the 2D drawing that takes its place |
| `drawsFloor` | optional, `true`: `draw('color')` calls `engine.drawFloor()` itself, after its opaque meshes and before what it blends over them; without it the floor is drawn first |

`engine` gives the scene the WebGL context (`gl`), the theme (`colors`, `dark`), `still` (reduced motion), the
`camera`, `send(message)` for read-outs, `redraw()`, `shadowsMoved()`, the point lights (`light(i, …)`,
`lightCount`), what it stands on (`floor`) and what the shadows must cover (`bounds`), `program({ vertex, fragment,
shadow })`, which puts the shared GLSL of `shaders.js` in front of the scene's own (the uniforms of the frame, the
material model `shade()`, the soft shadows `shadowAt()`, and `writeColor()` for the HDR target) and makes the
variant of the shadow pass, `link(vertex, fragment, samplers)`, a program without all that for what the scene draws into
textures of its own, `once(paint)`, which calls `paint()` when all these programs are compiled, before the first frame, to
draw a texture that never changes, and `text`, batches of labels and numbers. (A scene never links a program by itself: the
worker would stand still until it is compiled, and with it the page's other figures.) `props.js` draws many copies of a mesh in
one call (markers, arrows, an agent), `lines.js` lines of a given width in CSS pixels, `geometry.js` makes
the meshes (and `shapes.js` turns profiles on a lathe, sweeps tubes along paths and makes tori and leaves, and
merges meshes into one, tagging each part with a joint and a material), `figures.js` draws such a mesh as an
articulated figure in one call (a skeleton of up to fifteen bones posed on the CPU by angles or by rotations, each
vertex skinned by two of them in the vertex shader; squash and stretch, a tilt, sixteen materials with sheen, glow,
light through thin leaves and a procedural detail drawn as colour and relief: wood, leather, stone; a vertex can lie
between two materials; the figures of a scene share one program, but one with a skin of its own brings the GLSL for it),
`hair.js` grows hair on it, `sculpt.js` sculpts characters from smooth shapes, `quadruped.js` and `biped.js` let them walk,
turn, leap and step over things on planned footprints, `motion.js` does the rest of what a man does (he stoops, and takes hold
of something; arms that reach by inverse kinematics), `pace.js` does long work a little at a time, and `spring.js` moves
values on critically damped springs, as `createSpring` of `viz/lib.js` does on the page.
A scene with water sets `engine.reflection` (the height of its plane, and where it lies), and the engine draws the scene again before its
colour pass, mirrored in that plane, clipped to what lies above it (an oblique near plane) and only as far as the water shows it, at half
the resolution, into a texture that the water samples at its own pixels (`mirror.js`). A scene with mist sets `engine.mist` (`mist.js`): then every program of the scene that ends in
`writeColor()` stands in it, and `writeFading()` lets the edges of what it stands on dissolve in it.

**Measuring.** With `introai-gl-debug` set to `1` in `localStorage`, each renderer records the intervals between
its frames, its CPU and GPU times (timer queries) and its draw calls, and `await window.IntroAI.gl.report()`
returns them, for every figure that the page has been scrolled near; `window.IntroAI.gl.lose()` loses their contexts and
restores them half a second later, to try the recovery (`lose(1e9)`: never). With `introai-gl-mode` set to `page`, the figures are drawn on the page's thread
instead of the worker, to compare the two under load (for example a long task of 50 ms every 100 ms on the page).
With `introai-gl-software` set to `1`, they are also drawn where the processor stands in for the graphics card, as on
the machine that runs the checks, and so are the header and the course map. Without it, such a renderer is refused, and
the 2D drawings take its place: by the browser (`failIfMajorPerformanceCaveat`), or by its name where the browser
ignores that option, as Firefox does (`src/javascripts/renderer-name.js`).

### The river crossing

The largest of the scenes is the river of Week 1 (`scenes/river.js`), modelled in metres.

**The four.** A grey wolf (`wolf.js`), 0.78 m at the shoulder, a white goat (`goat.js`) and a cabbage (`cabbage.js`), each
to the proportions and the colours measured in a photograph, and a farmer in his fifties, 1.75 m tall (`farmer/`). The
animals and the man are sculpted (`sculpt.js`, `clay.js`): ellipsoids, rounded boxes and rounded cones melted into one
smooth body with a smooth minimum, as clay is worked, a bone melting only into the bone it is joined to, carved where they
need it, painted with soft, ragged edges, and turned into a mesh by surface nets, the heads and the hands on finer grids
than the bodies. Their skeletons bend at the knee, the stifle, the hock and the elbow. Their eyes are wet balls between
lids, and the iris lies behind the cornea as in life: the ray from the reader's eye is refracted there and followed to it
(`cornea` in `skins.js`). The wolf has a tongue and teeth, the goat a bar of a pupil, ringed horns, a thin beard and
cloven hooves. Light goes some millimetres through the farmer's skin, so that his ears and his nose glow at the edge of
their shade and his neck does not. His shirt and dungarees are sculpted loose and then drape over him in a small
simulation of cloth (`cloth.js`: position-based dynamics), so that they buckle into folds where real clothes have too much
length; what is sewn or buttoned on lies on them. The cabbage is wrapped leaf by leaf; its veins are grown as a leaf grows
them and painted once on the GPU (`venation.js`), and it can be eaten down to the stump. Every model is shaded by how much
of the sky each of its points sees (`occlusion.js`).

**Their hair** (`hair.js`). The coats of the wolf and the goat, and the farmer's hair and beard, are thousands of curved
strips, each a wisp of nine hairs, drawn in one instanced call: an undercoat, and over it guard hairs, the wolf's pale along
the middle and dark at the tip, gathered into locks. The smaller an animal is on the screen, the fewer and the wider the
wisps: 15 360 on the wolf when the scene starts, up to 36 000 when the reader comes near. Those are planted by a helper as soon
as the game is there (`later` in `river.js`), so that the first look from near does not stop the picture; who comes near before
that sees the coat fill in, by as many wisps a frame as two milliseconds allow.

**Made when the site is built.** To sculpt, to drape and to shade the four takes far longer than a reader should wait, so
`npm run build` does it, once: a scene that says `import wolf from 'model:wolf'` gets the address of the finished model
(`scripts/models.mjs`, a plugin of esbuild). A model is made lighter within limits that nobody sees
(`scripts/models/simplify.mjs`: edge after edge collapses, and each step is checked against the sculpture for its place,
its normal, its bones and its colours) and packed (`scripts/models/pack.mjs`; `packed.js` reads it): the triangles by how
the mesh is wound up along its border, the points by how far off a guess from their neighbours is, all of it through an
adaptive range coder. The four take 660 kB in `javascripts/models/`. Each file begins with a fingerprint of the code that
made it, and a build makes only those again whose code has changed.

**The banks.** The trees and bushes (`foliage.js`) are grown when the scene starts: limbs divide towards clumps of leaves
(space colonization), and their thickness follows from the twigs they carry. The leaves are instanced cards cut out by a
small atlas painted on the GPU, which stores each leaf's tilt, tone and edge rather than a picture. Each is lit by the sun
through the shadow map, by the sky it sees past the rest of the crown, and by light coming through the leaf. The meadow
(`meadow.js`) is a tile of turf of some fifteen thousand blades, painted once on the GPU in the same way, and on it stand
tufts of real blades. The stones, the cattails and the flowers are in `riverside.js`, the boat, its oars, the fish and the
water lilies in `characters.js`. The ground fades into the page at its edges. There is no wind: what grows on the banks
stands still.

**The water** is drawn as water is seen. Its surface is simulated on the GPU (192 × 552 half floats, two textures in
turn, a step each 60th of a second), on a grid that drifts downstream with the current. Its waves run as those of deep
water do, the short ones slower than the long ones: each place is drawn to the mean height of two rings of others round
it, whose sizes and strengths are fitted to that law. All of them are slower than the boat, so that it draws a wake
behind it: the hull pushes the water away where it comes and leaves a hollow where it goes. The blades of the oars,
those who board, a leaping fish and the reader's pointer (moved over the water, or a tap) make rings, the shallows throw
a little of it all back, and steep waves leave foam. The scene is reflected in the surface (drawn again, mirrored in the
water's plane, the waves bending the image), and the bed is seen through it (the refracted ray marched against the
riverbed's heightmap), lit by caustics that a second pass computes from the surface each frame (Evan Wallace's method:
each cell of a fine grid of it lands on the bed brighter as it lands smaller) and shadowed by the boat. What of the bed
depends only on the place, and the shade of what never moves, is painted once, into textures. In the same way the light
that the waves mirror is followed up to the side of the boat (`glimmer.js`), where a net of it dances over the planks.
The water absorbs red first, so that the bed turns green and dark with depth, and Fresnel's law weighs the reflection
against what is seen through.

**The mist** (`mist.js`) lies over the far end of the river and between the trees, and the light falls through it in
shafts. How much of the light comes as far as each place is worked out once, into a texture of three dimensions, from a
depth map of the trees; the mist itself drifts, and is added up in each frame along the reader's rays in a second such
texture that fills the camera's view (a froxel grid of 160 × 96 × 56, the law of Beer and Lambert integrated within each
cell, seven cells filled by one draw into several targets). Every surface looks itself up there at its own distance.
Nothing in it is random, so nothing has to be averaged over frames, and a picture that stands still is right at once.
Where the driver cannot draw to float textures there is no mist.

**What stands still is drawn once** (`plate.js`). The trees, the grass, the stones and the ground, with their light and the
mist, are the same in every frame for as long as the reader keeps the view as it is, and they were most of the work in each.
Once the view has come to rest they are drawn four times more, a picture a frame, one for each sample that the multisampled
target has in a pixel, at the very places where this graphics card has them (it draws edges and counts, to find out where
that is). Out of these four colours and depths for each pixel, the plate, every later frame is put together: their mean,
copied; the water, drawn straight onto it; and in a few rectangles round those who move the multisampled target, with them in
it. What is drawn over the plate looks up in its own shader which of the four samples lie before it, and mixes them in, so
that a reed before the boat has edges as smooth as if both had been drawn together. Where those who move stand in the sun, as
much is taken from the plate's light as their shadows take, and as the mist drifts on, the plate is seen through that of now
instead of that which it was drawn in, a few rows of it anew in each frame. The reflection in the water begins with what
stands still in the same way (`mirror.js`), as the shadow map does. While the reader turns the view, the whole scene is drawn
in every frame.

**What they do.** They idle while they wait (the wolf pants and wags, the goat chews) and move on their feet: where each
foot will stand is planned before they set out, on whatever the ground is like there, and it stays where it is until it is
lifted again; the body goes from footprint to footprint, and two-bone inverse kinematics bends the legs between the two
(`quadruped.js` for the animals, `biped.js` for the farmer). The farmer sits at his oars from the first frame on. The boat
is double-ended, and he keeps one seat for the whole game, left of its middle, so he pulls to the right and pushes to the
left: two strokes a crossing, his hands on the grips, his legs stretched out, leaning into each stroke, the blades dipping
on the drive. An animal runs to the boat and leaps in by itself; at the left bank it passes beside him, the wolf on one side
and the goat on the other, and he leans out of its way. The boat pushes off as it lands, and it leaps out as the boat
touches the other bank, runs on to its place and turns round there. Only for the cabbage does he get up: he pushes the oars
round along the sides of the boat, steps over its end, stoops for the cabbage, carries it back in both hands and stows it in
the bow; at the other bank he sets it down in its place and goes back to his seat (his footprints: `FETCH` in `river.js`).

Such a crossing takes about three seconds with an animal and under two alone; with the cabbage the boat lands after five
or six, and he sits at his oars again after nine and a half. The next move can begin as soon as the farmer is free, while the animal is
still on the way to its place, and it can be made at any time: the one before it is then finished quickly, like a film wound
forward. A move taken back is wound back in the same way. A move that breaks the rules can be made, and loses the game
(`meal.js`): once the boat has left, the wolf stalks up to the goat and bites, and the goat falls over on its side, or the
goat eats the cabbage. The page then says so and offers a new game, and the diagram shows the state as a dead end. The goal
makes the animals jump for joy and the farmer throw up his arms, and a tap on a character or the boat makes that move (while
the search plays its path they only hop in, cross and hop out).

**Looking at them from near.** Zooming goes to what the reader points at, an animal or a place on the ground, and turning
the view then circles that; on the way out it comes back to where it started (`roam` in the options of the camera,
`camera.look` for what is under a ray, `camera.subject` for what the keyboard zooms to). A tree that comes between the reader
and what they look at loses its leaves and goes, and comes back when it is no longer in the way (`clear` in `foliage.js`); its
shadow stays.

**Its size, and stopping it.** With the reader's first move the scene grows to half as large again, or as far as the
window has room for it together with its buttons, and stays so until they stop the game (`go` and `resize` in
`viz/river.js`). It is only shown larger: it is still drawn for the width that it had, which the row of buttons keeps
(`ruler` in the options of `mountScene`), in as many pixels. A small button in its lower right corner (the upper one in
the 2D drawing) stops the game: the scene takes its usual size again and stands still, and nothing of it is drawn any
more (`rest`). The same button, a click on the scene, a move, or a move taken back has it go on from there, larger
again; Reset only sets it up for a new game. A search that is stopped on its way goes on too, unless the reader makes a
move of their own.

**Its start.** The scene starts, and loads its models, only when the reader is within two screens of it. Until it is there, a
picture of its first frame stands in its place (`still` in the options of `mountScene`; `javascripts/stills/`: by day and by
night, wide and narrow), with a sign that the game is loading if that takes more than a moment, and moves that the reader
makes meanwhile are played once it is. What it works out before it can start (the models unpacked, the coats planted, the
trees grown) comes in eight parts, and up to five threads make them at once (`crew.js`): the worker that draws, and up to four
helpers, workers of the same script that end when all is there. A part whose helper cannot be started, fails or does not
answer is made by the worker that draws. The parts are written as generators that yield now and then, and run a few
milliseconds at a time (`pace.js`), so that the page's other 3D figures go on meanwhile, as does the page itself in a browser
whose workers cannot draw. After a change to how the scene looks at its start, take the pictures again, on a computer with a
GPU:

```bash
npm run build
npm run stills
```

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

After `npm run simple`, run `npm run sync` too: the version in `sw.js` is made from the compiled files as well.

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

The site is served at <http://localhost:4567>. The image holds the whole published site, its service worker included (see
"Performance"): after a change, the browser shows the version it has stored once more, and the new one from the next load
on. With "Update on reload" in its developer tools (Application, Service workers) it shows the change at once.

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

On every push, `.github/workflows/pages.yml` runs the checks. One of them builds `_site/` and loads every page of it, and
when all of them pass, that very copy is published, once GitHub Pages is set to publish from the workflow: in the
repository's Settings, Pages, set Source to "GitHub Actions" (once). Until then GitHub Pages publishes the branch as it
is, the formulas are typeset in the browser as before, and the workflow only checks the site, which still fails if a
formula cannot be typeset.

## Colour themes

The pages have a light and a dark theme, chosen from the menu in the navigation bar ("Match the system"
follows the device). `javascripts/theme.js`, loaded in the `<head>` of every page, applies the choice
before the page is drawn and remembers it in `localStorage`. The colours are CSS custom properties: the light
values in `src/stylesheets/_tokens.scss`, the dark ones in `src/stylesheets/_themes.scss`, so components
should use the tokens instead of fixed colours. `--muted` is the palest one for text; `--faint`, for arrows, edges and
what is switched off, has too little contrast to be read. The interactive figures take their colours from `COLORS` in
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
   header" below) while the network behind it morphs into the new page's formation, in a wave from left to right,
   and the top of the material (the lecture and deadline boxes, the list of exercises, the learning objectives)
   replaces the old material.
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
network bursts out of a point of light in spirals, nearest nodes first, with a shockwave that pushes the dust
aside, and connects as it settles; an aurora of the accent colours glows up behind it and a line of light scans
the header; then the text decodes and the numbers count up. It starts with the first frame that the network can
draw, so on a slow connection it is what the reader watches while the page arrives. The text is never kept
waiting long: the title is the largest text of a week, which browsers time as the moment the page is seen (Largest
Contentful Paint), so if the page is not ready to bring it in within 0.65 s of the burst, it fades in at once while
the burst goes on (`hero-intro--late`), and after 1.6 s it is shown in any case. A click, a key, the wheel or a
touch ends the intro at once, and there is none when the reader prefers reduced motion, on a reload, when going
back or forward, or at an address with a section (`#…`).

### The network

The network (`src/javascripts/graphics/`) is a 3D scene in WebGL 2, drawn in a worker (see "Performance"). Each page
has its **formation**, drawn from its subject (`formations.js`):

| Page | Formation |
|---|---|
| Front page, quiz, glossary | a constellation of assemblies, each node wired to its nearest neighbours, a few hubs in amber |
| Week 1 | a game tree, its levels taking turns (MAX, MIN), the principal variation lit in amber, two branches pruned |
| Week 2 | naive Bayes: a class node and its features on a tilted wheel, each feature with its observed values, the prior |
| Week 3 | a Bayesian network: a directed acyclic graph of causes and effects, in layers |
| Week 4 | a neural network: layers, fully connected, the weights blue or amber by their sign |
| Week 5 | a row of tokens and arcs of attention in three planes, one per head (one head attends to the first token) |
| Week 6 | a flock (boids), its links coming and going as the birds pass each other |
| Week 7 | two structures, an intended one (pale) and a learned one, slowly drawn into alignment and never quite there |

A formation stands right of the title, in focus; the other nodes drift behind it, out of focus, with dust in front
and behind; the eye drifts slowly and follows the pointer a little (parallax), and the formation sways so that its
depth shows. Signals of light run along its edges as its subject would think (`behaviors.js`): searches down the
tree, evidence to the class node, causes to effects, forward passes, a key to the query that attends to it, a ripple
through the flock, corrections from the learned structure to the intended one. When the router changes page, the
network morphs into the new formation as a wave from left to right, like a forward pass: each place of the new
formation takes the nearest node, which starts when the front reaches it and carries on with the motion it had; the
old edges dissolve as the front passes them and the new ones appear as their nodes arrive. Between pages with the
same formation (the front page, the quiz and the glossary), only the light runs through. The network recedes
behind the text: `hero.js` measures the lines of the header's text (when the page or the fonts change), and the
scene is drawn faint behind them, as well as fading towards the left as before.

The scene is drawn with high dynamic range (`shaders.js`, `pipeline.js`): glowing nodes and anti-aliased edges with
a soft falloff, bokeh-like depth of field (out of focus, a node or a mote of dust widens into a disc with its
energy kept), streaks behind fast nodes, bloom down and up a chain of half-size targets, AgX tone mapping, a breathing
atmosphere, film grain and a vignette. In the light theme the same scene is ink on paper instead of light: its
values are the absorbance of inks, which mix as on paper, so lines darken where they cross and the bloom becomes a
soft wash of colour. Under reduced motion it is a still picture of the formation (signals stopped on their edges),
drawn again for a new page, a new size or a new theme. The setting is followed while the page is open: turned on, the
scene stops in that picture, and turned off, it sets off from it.

The next page carries on from the network: when the reader leaves a page, the nodes and their formation are kept
for the tab (`sessionStorage`), and a page loaded in full (not by the router) starts where they were and morphs
into its own formation. Where the scene cannot be drawn (no WebGL 2, only a software renderer, or a driver that does
not compile its programs), the network is the 2D one of before (`hero-2d.js`, loaded only then), and in a browser whose
workers cannot draw, the renderer runs on the page.

## The course map

Under the header, the front page shows the seven weeks as seven small formations of the network, the same as their
headers', on a path of light from Week 1 to Week 7 (`src/javascripts/course-map.js`, `graphics/map-view.js`,
`_course-map.scss`). Each week is a real link, with its number and the title of its header (`npm run sync` writes
them from the weeks' pages), so the map works with the keyboard and screen readers, and the drawing is decoration
behind the links: the week that the pointer or the keyboard is on brightens and grows a little, the others dim, and
the path lights up to it; a click goes to the week (and the header morphs into its formation). From 768 px the
weeks are in a row, their titles taking turns below and above it; narrower, in a column, the titles beside them. The
layout is the page's: the script sends the places of the weeks to the drawing whenever they move.

Until the drawing is there, and where it cannot be (as in the header), the map is a plain list of the weeks, their
numbers on a line, in the same layout, so nothing moves when the drawing fades in over it. Under reduced motion the
drawing is a still picture that changes step by step with the focus. The map has a worker of its own (creating a WebGL
context, and destroying one, keeps the browser's GPU process busy, and the header's frames would wait for it), made
the first time the front page is shown, after the intro of the header: when the reader leaves the front page,
everything its page view set up ends and the GPU memory of its frames is given back, and when the front page comes
back, the same canvas goes into the new map and is drawn at once.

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

## The interactive figures

Every figure is a `<figure class="viz" data-viz="…">` in the page, built by its script in `src/javascripts/viz/`
through `mountAll` (`viz/lib.js`) and framed by `_viz.scss`: a card whose header is the figure's title alone (no
badge), the figure, and the caption. Its controls are real form controls drawn by CSS (buttons, segmented controls whose
selection slides to the chosen option, sliders with a filled track and a tick for each position when they have few,
checkboxes, selects), so they work with the keyboard and screen readers, with a focus ring and a pressed state.
A line chart is a slider to them: the arrow keys, Page Up and Page Down, Home and End move its crosshair, and the values
there are read out.
What moves in the frame (a press, a hover, the thumb of a segmented control, the vote bars of the k-NN figure, the
probability bars of the sampling figure, the highlighted line of the alpha-beta pseudocode) is animated by
transforms and opacity only, which the browser's compositor runs. The read-outs use tabular figures, so numbers do
not shift as they change. The light theme is lit from above (white controls with a sheen, shadows that soften with
distance); the dark one is made of lifted navy surfaces with hairlines and a little glow on what is active.

A figure moves to each new state instead of jumping to it. Its drawing follows the state on springs
(`createAnimator` and `createSpring` in `viz/lib.js`: critically damped, so they settle without overshooting, and
they keep their speed when the target moves on), in one animation loop per figure that runs only while something
moves, the figure is on screen and the tab is visible (`createLoop`), and allocates nothing in its frames. The
decision line of the perceptron turns to its new place, the pruned branches of alpha-beta fade and their cuts draw
themselves, the 1000 people of the Bayes figure change colour in a sweep across the grid, the threshold of the
information gain glides to the next split, the arcs of the attention figure morph to a new query token, the curve
of the positional encoding morphs from one dimension to the next, and the numbers of the read-outs count to their
new values (`stat`; values that change continuously, during a played run or while a slider is dragged, are shown
exactly at once). With reduced motion, also when it is turned on while the page is open, every figure jumps to its new
state.

The canvases are drawn at the screen's pixel ratio, up to 2, and again when the browser has emptied them (the graphics
card was reset). Markers and dots are drawn from small pictures made
once for each shape, size and colour, each with a soft shadow, which drawn on the canvas itself would cost a blur
for every marker in every frame.

The decision regions of the k-NN figure (Week 3) are computed by the GPU (`viz/knn-field.js`, WebGL 2): a fragment
shader classifies every pixel of the plot by its k nearest training points, with the same rule as the figure's own
code, once for each change of k, distance or data, and a second pass draws the result as a pale tint with an
anti-aliased contour along the borders between the regions, cross-fading from the previous regions. A new set of
regions is computed in bands, a few rows a frame, sized by the GPU time they take where the browser can measure it,
so that no frame waits for a whole field on a slower GPU; the old regions stay until the new ones are complete.
Without WebGL 2, or while its context is lost, the figure draws its regions itself, as before, in blocks of
6 × 6 pixels. The context is given back when the reader leaves the page.

## Text size

The "Aa" menu (`src/javascripts/font-size-menu.js`) sets `data-font-size="large"` or `"xlarge"` on `<html>`,
which raises the root font size from 16px to 18px or 20px; `theme.js` restores it before the page is drawn.
Everything in the page is sized in `rem`, so it follows. The navigation bar (`_navbar.scss`) is sized in `px`
on purpose, so that it keeps its size and still fits on one line.

## Search

The search (`src/javascripts/search.js`, styles in `_search.scss`) looks in `search.json`, which `npm run sync`
writes and the browser fetches the first time the search opens: the pages of the navigation bar (not the quiz, whose
questions are not in its HTML) and the glossary, split into their sections and exercises, without formulas, figures,
buttons and the folded example solutions, whose answers would show in the results
(`src/javascripts/search-entries.js`). Every term of the query must occur in a result; titles count more than the
text. Without a connection, a reader who has not searched before does not have that file; the pages that they have
opened are then split in the browser, by the same code (`src/javascripts/search-index.js`).

`npm run sync` reads the pages with a small parser of its own (`scripts/html.mjs`), which knows the HTML that they are
written in and stops at anything that a browser would have to repair, with its line. The page check compares
`search.json` with what Chromium reads in the pages, so that a result always matches its page.

A result links to the anchor of its section or exercise. The anchors are made from the heading text
(`src/javascripts/anchor-ids.js`), the same way in the page and in the search; a heading that has an `id` in the
HTML keeps it, so links such as `../week4/#optimization` stay valid, and the earlier addresses
(`#section-12-…`, `#exercise-3-…`) still lead to their section or exercise (`src/javascripts/anchors.js`). An exercise
opens when its address is visited.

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
the stable anchors of the exercises); nothing is sent anywhere. An exercise that gets a new name keeps its old
anchor in `data-was` (`<div class="exercise" data-was="exercise-…">`), so that the readers' marks and the links to
it stay.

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
reader's number). They are in the page itself, so they are there when it is first drawn. It writes the course map
of the front page too (`<ol class="course-map__weeks">`), a link to every week with the title of its header, so that
the map never names a week by an old title.

The list of exercises of a week and the decks of the quiz are in the pages too, and their scripts make them again with
what the reader has done. Both are described once, in `src/javascripts/exercise-list.js` and `quiz-home.js`:
`npm run sync` writes the description as HTML, the browser makes nodes of it (`markup.js`).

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

In between, only security updates change them (see "Updates by Dependabot").

## Checks

Every push and pull request runs `.github/workflows/check.yml` on GitHub Actions; on a push it is the first part of
`.github/workflows/pages.yml`, which publishes the site only if every check passes. Three jobs run side by side: one for
the repository as it is, one for the site with its formulas typeset in advance, and one for the Docker image.

- `npm run build` and `npm run simple` must leave the repository unchanged: the committed assets, shared
  parts, dates and `weekN/simple.json` are what the sources build;
- `npm run simple -- --check`: no simplified-English entry has lost its original;
- `npm run budgets`: every script, stylesheet and page is within its size budget (see "Performance");
- `npm run check` (`scripts/check-pages.mjs`) loads every page in Chromium, on a desktop and at phone width
  (390 px), with the simplified English off and on. It fails on errors in the console, uncaught
  exceptions, requests that the Content-Security-Policy blocks, 3D figures whose shaders do not compile,
  formulas that KaTeX cannot typeset, duplicate ids, links to pages, files or anchors that do not exist, pages wider
  than the phone, a header or a course map that does not follow the setting for reduced motion, an index of the search
  that does not match the pages, and a service worker that does not install or does not show a page again without a
  connection;
- the site with its formulas typeset in advance (`npm run prerender`) is built, and goes through the budgets and the page
  check as well (`npm run budgets -- --root=_site`, `npm run check -- --root=_site`);
- the image of the `Dockerfile` is built and started, and the same page check loads every page from it, under the
  headers of `docker/nginx.conf` (`npm run check -- --url=http://localhost:4567/`), so that a file that the image
  lacks is noticed.

To run the page checks locally:

```bash
npm ci
npx playwright install chromium
npm run check
```

`CHROMIUM_PATH=/path/to/chromium npm run check` uses a Chromium that is already installed. The page check does up to four
of its parts at a time, each in a browser of its own; `npm run check -- --jobs=1` does one after another, on a computer
that has other things to do.

Every Monday, `.github/workflows/links.yml` asks every link to another site whether it still answers
(`npm run links`, `scripts/check-links.mjs`). If a link is broken (404, 410, a name that does not resolve,
an expired certificate), the open issue labelled `links` lists it, and the issue is closed when all links
work again. Sites that turn robots away (401, 403, 429) are listed but do not count as broken; a DOI
whose publisher turns the check away is looked up in the DOI system instead, and counts as working if it is
registered.

Every day, `.github/workflows/upstream.yml` compares the original course
([materiaalit/intro-to-ai](https://github.com/materiaalit/intro-to-ai), branch `gh-pages`) with the last
commit merged here, recorded in `.github/upstream-commit`. If the course has changed, the open issue
labelled `upstream` lists the new commits and the files they change. After merging them, write the newest
merged commit into `.github/upstream-commit`; the next run closes the issue.

The actions in the workflows are pinned to commits (with the version in a comment), and every job gets only the
permissions it needs. A fork runs scheduled workflows only after Actions are enabled in its Actions tab, and opens issues
only if Issues are on (Settings, General, Features).

### Updates by Dependabot

Dependabot (`.github/dependabot.yml`) proposes weekly updates of the npm packages, the actions and the
Docker base images, each release only 14 days after it came out (most malicious releases are found and
pulled within days), and of nginx only the stable ones. The course folder for students is left out on purpose, as its
versions change before a new course only; security updates come for it too.

An update of the npm packages changes the built files as well, which Dependabot cannot build, so the checks fail on its
commit. `.github/workflows/rebuild.yml` puts that right by itself: whenever Dependabot pushes such an update, it runs
`npm run build` and `npm run simple`, adds what has changed to the branch in a commit of its own, and runs all the
checks on that commit. The pull request shows their result as "Check", with a link to the run; once it is green, the
update can be merged. (An update that changes no built file, of Playwright for example, gets no such commit: it passes
the checks as it is.)

- **Who can write.** The packages are code from elsewhere. The job that installs and runs them can only read the
  repository, and hands over what it has built. The job that commits runs none of their code, and commits nothing if
  anything but the built files has changed. When the build writes a new kind of file, that job stops and names it: add
  it to the list in the workflow. What a package puts into the built files is not looked at, no more than in a build by
  hand; the 14 days are the guard against that.
- **"Approve workflows to run".** The pull request has this button because GitHub starts the checks once more for the
  commit of the workflow, and holds them back until somebody approves them. Nobody has to: they are the same checks.
- **Rebasing.** Any change of the site gives `sw.js` a new version, and so does the update. The two are then in
  conflict, and Dependabot makes its branch anew on top of the latest `gh-pages`. By default it stops doing so once
  somebody else has pushed to the branch, but it does push over commits with `[dependabot skip]` in their message
  ([GitHub's documentation](https://docs.github.com/en/code-security/how-tos/secure-your-supply-chain/manage-your-dependency-security/manage-dependabot-prs#allowing-dependabot-to-rebase-and-force-push-over-extra-commits)).
  The commit of the workflow has it, and is made again each time that Dependabot has pushed.
- **A commit of your own** on the branch stops the rebasing, so that it is not lost. The workflow does not run for it:
  commit the built files with it. With `[dependabot skip]` in its message too, it lasts until the next rebase only. The
  comment `@dependabot recreate` on the pull request starts over, without any commit that was added.
- **After 30 days** Dependabot no longer rebases a pull request by itself; the comment `@dependabot rebase` asks it to.
- **Security updates of the course folder** (`starter/`) get the new zip in the same way. But uv takes only releases there
  that are at least 14 days old (`exclude-newer`), also when Dependabot runs it. If the release with the fix is younger,
  the update fails with a note on the alert, and Dependabot does not try again by itself
  ([its open issue](https://github.com/dependabot/dependabot-core/issues/16984)). When the release is old enough, "Create
  Dependabot security update" on the page of the alert starts it again. The checks do not install the course folder:
  before merging, `uv run check_setup.py` in `starter/` shows whether the new versions work together.

If an update needs a change of the sources as well (a new major version may), the workflow or the checks fail. Then
make the change on the branch of the pull request, build the files there, and commit everything that has changed:

```bash
npm ci
npm run build
npm run simple
npm run sync
```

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
- **Figures.** The decision regions of the k-NN figure are computed by the GPU (see "The interactive figures");
  without WebGL 2, without allocations into one `ImageData` (12 times faster than the first version).
  The 3D figures are drawn in a worker, and their engine is loaded only when one of them is about to be built (see
  "The 3D figures").
- **Header and course map.** The network of the header is drawn in a worker (`src/javascripts/hero-render.js`,
  on an OffscreenCanvas that `hero.js` hands over; on the page itself in a browser whose workers cannot draw), so
  that its frames keep coming while the page is busy (a change of page, the intro of a first visit), which it does
  not slow down; the course map of the front page has a worker of its own running the same script. Who does what:
  - the main thread only forwards: the sizes (measured in a ResizeObserver, where the layout is done anyway), the
    lines of the header's text, the pointer, the theme, the page, what is on screen; the letters of the title and
    the fades are transforms and opacity, which the compositor runs;
  - the worker moves the nodes (a few hundred: their morphs, the flock, the signals) in JavaScript, and hands the
    GPU at most 18 kB a frame (the nodes as a small texture written into one of two in turn, the alphas of the
    edges, the links and the signals), into storage allocated once: nothing is allocated per frame. The edges
    themselves change only with a formation;
  - the GPU does the rest, with fewer than twenty draw calls a frame: the dust is placed and moved entirely in its
    vertex shader, every sprite and strip is shaped and anti-aliased per pixel, and bloom, tone mapping, the
    atmosphere and the grain are passes over the image (the scene in half floats, the bloom chain in
    R11F_G11F_B10F, half the memory traffic; 8-bit targets with headroom where float targets are missing).
  What keeps a frame cheap: it is drawn with every frame of a screen of up to 100 Hz and every second (third,
  fourth) frame of a faster one, 60 to 100 times a second, and moves by time, not by frame; only while it is on
  screen and the tab is shown (the course map is parked, its GPU memory given back, while the reader is elsewhere);
  the pixel ratio is at most 2 and a canvas has at most 3.4 million pixels; when frames come late, the scene is drawn
  at 80, 66 or 50 % of the canvas's resolution, a step at a time, and climbs back when they are on time again
  (`graphics/loop.js`); the shaders are compiled in the background (KHR_parallel_shader_compile), so that a view
  never stops the worker while they compile; a lost WebGL context is restored. The frame times of this renderer have
  not been measured yet: with `sessionStorage` key `introai-graphics-debug` set to `1` (`gpu` adds the GPU time of
  each frame, from timer queries), the event `introai:graphics-ask` makes each renderer answer with an
  `introai:graphics-stats` event that holds the intervals between its frames and its work on the CPU.
  `hero.js`, which the `<head>` waits for, is 2.0 kB.
- **Figures drawn in a worker.** The two figures of Week 7's bonus on alignment in practice are drawn and animated
  in a worker (`javascripts/viz-worker.js`, built from `src/javascripts/viz-worker.js`, loaded only when one of them
  is built), on canvases that the page hands over (OffscreenCanvas, `src/javascripts/viz/offscreen.js`), so that they
  keep moving when the page is busy and cost it almost nothing: the page keeps the controls, the read-outs, the
  tooltips and the labels, which are HTML over the canvases (in the site's type, following the text size and the
  theme by themselves); it tells the worker the size of each canvas, the colours of the theme, whether the figure is
  on screen and whether the reader prefers reduced motion. The figure of the KL-regularized optimum glides to each
  new β and sweeps β with Play (`boltzmann-render.js`). The figure of refusals trains its network in the worker and
  draws its probability of refusing as a relief map with WebGL 2 (`refusal-field.js`): a first pass evaluates the
  network on a grid of a point every 4 CSS px into a half-float texture, a second draws every pixel from it (a
  bicubic sample, the light on the slopes, contour lines and the boundary antialiased at any pixel density); the
  requests are on a 2-D canvas on top, drawn again only when they change. Without WebGL 2 (or while its context is
  lost) the surface is drawn in JavaScript instead, on a coarser grid; in a browser whose workers cannot draw, the
  same script runs on the page. Neither draws twice within 9.2 ms (every second frame of a screen faster than
  100 Hz), nor at all off screen or in a hidden tab, and the relief map drops to 3/4 and then 1/2 of the pixel
  density while frames come late. Nothing is allocated per frame in the worker. Their frame times have not been
  measured yet (the machine they were built on was shared); with `window.IntroAIVizDebug = {}` set before the page
  loads, `await IntroAIVizDebug.figures.refusal.stats()` (or `.boltzmann`) returns the worker's own frame intervals
  and work, and on GPUs with `EXT_disjoint_timer_query_webgl2` the GPU time of the relief map.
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
- **Budgets.** `npm run budgets` (`scripts/check-budgets.mjs`, part of the Check workflow) fails when a script,
  a stylesheet or a page grows over its compressed size limit, or the scripts and styles that a week loads on a first
  visit go over 120 kB. The limits of the pages are for the site with its formulas typeset in advance
  (`npm run budgets -- --root=_site`), which are part of the page there. Raise a limit there, on purpose, when the
  growth is worth it.

Tried and left out, measured: KaTeX's MathML-only output (four times smaller formulas, but browsers draw
aligned equations and limits badly without a math font).

## Rebuild the assets

The shared JavaScript, CSS and fonts in `javascripts/`, `stylesheets/` and `fonts/vendor/` are built from
`src/` and committed, because GitHub Pages does not run a build. After changing `src/` or the dependencies:

```bash
npm ci
npm run build
```

Then commit everything that has changed: `javascripts/`, `stylesheets/` and `fonts/vendor/`, what the pages take from them
(the addresses of the fonts), `sw.js`, whose version changes with them, and, after an update of a package, its version and
license in `THIRD_PARTY_NOTICES.txt`. The build also makes the models of the river crossing (`javascripts/models/`) when
their code has changed; the pictures in `javascripts/stills/` are taken by `npm run stills` (see
[The river crossing](#the-river-crossing)).

