// The exercises of a page and the list of them at its top. scripts/sync.mjs writes the list and the number of exercises
// into the page (their anchors are only made in the browser, so its links lead to the list itself), exercises.js makes the
// list again with links to the exercises, and progress.js counts those that are done.

// "Towers of Hanoi (1p)" -> { name: "Towers of Hanoi", points: "1p" }. Also matches "(up to 5p)" and
// "(no points)"; headings without points keep their full text as the name.
const POINTS = /\s*\(((?:up to )?\d+(?:\.\d+)?p|no points)\)\s*$/;

function splitPoints(heading) {
  const text = heading.replace(/\s+/g, ' ').trim();
  const match = text.match(POINTS);

  return match
    ? { name: text.slice(0, match.index), points: match[1] }
    : { name: text, points: undefined };
}

export function exerciseNodes(doc) {
  return [...doc.querySelectorAll('.exercise')];
}

// [{ node, heading, name, points }] in the order of the page, as its HTML has them: exercises.js adds to the headings.
export function exercisesOf(doc) {
  return exerciseNodes(doc).map(node => {
    const heading = node.querySelector('.exercise__heading');

    return { node, heading, ...splitPoints(heading ? heading.textContent : '') };
  });
}

// The links of the list, described as in markup.js. `linkOf` gives the attributes of an exercise's link that are not the
// same in the page and in the browser.
export function exerciseLinks(exercises, linkOf) {
  return exercises.map((exercise, index) => {
    const { name, points } = exercise;

    return ['a', { class: 'exercise-list__link', ...linkOf(exercise), 'aria-label': `Exercise ${index + 1}: ${name}${points ? ` (${points})` : ''}` },
      ['span', { class: 'exercise-list__number' }, String(index + 1)],
      ['span', { class: 'exercise-list__name' }, name],
      points ? ['span', { class: 'points-pill' }, points] : null];
  });
}
