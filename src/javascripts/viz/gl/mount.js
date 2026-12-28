// What a figure's module needs to become a 3D figure (on the page, in the bundle of its week): mountScene starts it,
// and the rest of the engine is loaded only then (host.js on the page, worker.js and the scene in the worker), so
// that a week's first visit does not carry it. See "3D figures" in the README.
//
//   const scene = mountScene(stage, {
//     scene: 'qlearning',                      // the scene module (viz/gl/scenes/qlearning.js)
//     label: 'What the canvas shows',          // its aria-label
//     aspect: 0.62, minHeight: 240, maxHeight: 460,
//     init: () => ({ ... }),                   // what the scene starts with: the figure's controls as they are now
//     still: 'qlearning',                      // optional: a picture of the first frame (npm run stills) to wait with,
//     waiting: 'Loading the board',            //   and what a sign over it says, if that takes more than a moment
//     ruler: element,                          // optional, for a figure that shows its scene larger than it is drawn: an
//                                              //   element that keeps the stage's usual width (the scene is drawn for that)
//     onMessage: message => { ... },           // the scene's read-outs
//     onWake: () => { ... },                   // for a figure that stops its scene: the reader has clicked on it at rest
//                                              //   (called after onMessage with what the scene says to that click)
//     onFallback: state => { ... },            // no WebGL 2 here: build the 2D figure into the stage
//   });
//   scene.send({ type: 'params', ... });       // anything the scene understands
//   scene.rest(true);                          // stops it: it keeps its picture, and draws no more until rest(false)
//
// init is called whenever a scene is made: when the reader comes near the figure, and again if the figure has to
// move from the worker to the page. A scene that ran before then left what it had reached (its state(), or null): the
// next scene gets it as init.state, and the 2D figure as the argument of onFallback.
//
// mountScene returns null where WebGL 2 does not exist at all; then the figure builds its 2D drawing at once.
import { COLORS, onThemeChange } from '../lib';
import { pageSignal } from '../../page';
import { SCRIPTS } from '../../scripts-url';

const dark = () => document.documentElement.getAttribute('data-theme') === 'dark';

export function mountScene(stage, options) {
  if (typeof WebGL2RenderingContext !== 'function') {
    return null;
  }

  const signal = pageSignal();
  let handle = null;
  let queue = [];
  let resting = false;

  stage.classList.add('vz-gl');
  import(new URL('gl/host.js', SCRIPTS).href).then(host => {
    if (signal.aborted) {
      return;
    }

    handle = host.attach(stage, { ...options, colors: { ...COLORS }, dark: dark() });
    queue.forEach(([message, transfer]) => handle.send(message, transfer));
    queue = null;

    if (resting) {
      handle.rest(true);
    }
  }, () => {
    if (!signal.aborted) {
      stage.classList.remove('vz-gl');
      options.onFallback();
    }
  });

  // The palette of the new theme, once viz/lib.js has read it.
  onThemeChange(() => {
    if (handle) {
      handle.theme({ ...COLORS }, dark());
    }
  });

  return {
    send(message, transfer) {
      if (handle) {
        handle.send(message, transfer);
      } else if (queue) {
        queue.push([message, transfer]);
      }
    },
    rest(yes) {
      resting = yes;

      if (handle) {
        handle.rest(yes);
      }
    },
  };
}

// A play button's loop (playButton in viz/lib.js) for a simulation that runs in the scene: the scene is told to run
// or to stop, and tells when it stopped by itself (sync).
export function remoteLoop(send) {
  let running = false;
  const listeners = [];
  const set = (value, tell) => {
    if (value !== running) {
      running = value;
      listeners.forEach(listener => listener(running));
    }

    if (tell) {
      send({ type: 'run', running: value });
    }
  };

  return {
    start: () => set(true, true),
    stop: () => set(false, true),
    toggle: () => set(!running, true),
    isRunning: () => running,
    onChange: listener => listeners.push(listener),
    sync: value => set(value, false),
  };
}

// A loop that stands for another one, which can be swapped: a figure binds its play button to it before it knows
// whether it will run in 3D (remoteLoop) or in 2D (createLoop of viz/lib.js), and swaps when it falls back.
export function proxyLoop() {
  let target = null;
  let running = false;
  const listeners = [];
  const emit = value => {
    if (value !== running) {
      running = value;
      listeners.forEach(listener => listener(value));
    }
  };

  return {
    start: () => target && target.start(),
    stop: () => target && target.stop(),
    toggle: () => target && target.toggle(),
    isRunning: () => running,
    onChange: listener => listeners.push(listener),
    // Uses `next` from now on; it starts running if the previous one was.
    use(next) {
      const was = running;

      if (target) {
        target.stop();
      }

      target = next;
      next.onChange(value => {
        if (target === next) {
          emit(value);
        }
      });
      emit(next.isRunning());

      if (was) {
        next.start();
      }
    },
  };
}
