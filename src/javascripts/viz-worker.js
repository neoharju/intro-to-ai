// The renderers of the figures that are drawn off the page (javascripts/viz-worker.js; see viz/offscreen.js). In a
// worker, the first message (init) names the renderer and hands it the figure's canvases; every later message goes
// to it. On the page (a browser whose workers cannot draw), the script only defines the renderers, and
// offscreen.js calls them directly. The script is loaded only when a figure that needs it is built.
import boltzmann from './viz/boltzmann-render';

const RENDERERS = { boltzmann };

if (typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope) {
  let receive = null;

  self.onmessage = event => {
    if (!receive) {
      receive = RENDERERS[event.data.name]((message, transfer) => self.postMessage(message, transfer || []));
    }

    receive(event.data);
  };
} else {
  window.IntroAIVizRenderers = RENDERERS;
}
