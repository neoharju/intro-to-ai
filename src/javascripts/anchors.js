// The anchors of a page (anchor-ids.js) in the page itself: it gives them to its sections and exercises, and goes to the one
// that an address, a link or a search result names.
import { anchors } from './anchor-ids.js';
import { isOpen, setOpen } from './collapse';
import { navOffset, prepareJump, scrollToId } from './utils';

// Gives the sections their ids and the exercises theirs (read by exercises.js). Runs before the other
// modules, while the page still has only the ids of its HTML.
export function applyAnchors(doc = document) {
  const { sections, exercises } = anchors(doc);

  sections.forEach(({ node, id }) => {
    node.id = id;
  });

  exercises.forEach(({ node, id }) => {
    node.setAttribute('data-anchor', id);
  });
}

// The element with this id. An exercise that has been renamed also answers to its anchor from before, which the
// page keeps in its data-was.
function find(id) {
  return document.getElementById(id) || document.querySelector(`.exercise[data-was="${CSS.escape(id)}"]`);
}

// Goes to the section or the exercise with this id; an exercise is opened first. The addresses that the
// pages had before (#section-12-attention-layer, #exercise-3-towers-of-hanoi-1-p) still lead there. Returns
// what it went to, or null.
export function reveal(id, instant = false) {
  let target = find(id);

  if (!target) {
    const old = id.match(/^(section|exercise)-\d+-(.+?)(?:-root)?$/);

    if (old) {
      target = find(old[1] === 'section' ? old[2] : `exercise-${old[2]}`);
    }
  }

  if (!target) {
    return null;
  }

  const exercise = target.closest('.exercise');

  if (exercise) {
    const body = exercise.querySelector('.collapse');

    // At once: the page is about to scroll to it.
    if (body && !isOpen(body)) {
      setOpen(body, true, { animate: false });
    }

    target = exercise;
  }

  if (instant) {
    prepareJump(target);
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - navOffset(), behavior: 'auto' });
  } else {
    // The same short animation as the links of the table of contents.
    scrollToId(target.id);
  }

  return target;
}

// The browser looks for the target of the address (#...) while the page loads, before the scripts have
// given the sections and the exercises their ids: go there now. Two things can still move it: the browser, which
// finds the id in the next frame, jumps to it itself (to the body of an exercise, with its heading under the
// navigation bar), and fonts that load later change the heights above it. So go there again after both, unless the
// reader has scrolled on meanwhile.
export function revealHash() {
  let id = '';

  try {
    id = decodeURIComponent(window.location.hash.slice(1));
  } catch (error) {
    return;
  }

  const target = id && reveal(id, true);

  if (!target || document.readyState === 'complete') {
    return;
  }

  let y = window.scrollY;

  // The reader has not scrolled if the page is where it was, or if the target is (the browser moves the page along
  // when something above it changes its height).
  const again = () => {
    if (Math.abs(window.scrollY - y) < 2 || Math.abs(target.getBoundingClientRect().top - navOffset()) < 120) {
      reveal(id, true);
      y = window.scrollY;
    }
  };

  window.requestAnimationFrame(() => window.requestAnimationFrame(again));
  window.addEventListener('load', again, { once: true });
}
