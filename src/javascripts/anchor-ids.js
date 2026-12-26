// The anchors of the sections and the exercises of a page, made from their text: the same heading gets the same
// anchor on every visit, and a link from another page (a search result, for example) can name a section before that
// page has run its scripts. The page (anchors.js) and the index of the search (search-entries.js, which
// scripts/sync.mjs also runs, outside the browser) make them with this same function, so that they always agree.
import { kebabCase } from 'lodash-es';

import { exerciseNodes } from './exercise-list.js';

function claim(base, taken) {
  let id = base;

  for (let n = 2; taken.has(id); n++) {
    id = `${base}-${n}`;
  }

  taken.add(id);

  return id;
}

// { sections: [{ node, id }], exercises: [{ node, id }] } in the order of the page. A heading that has an
// id in the page keeps it: other pages link to such ids (../week4/#optimization). Only the ids written in
// the page count as taken, so a page parsed from its HTML gets the same anchors as the page in the browser.
export function anchors(doc) {
  const taken = new Set([...doc.querySelectorAll('[id]')].map(node => node.id));

  const sections = [...doc.querySelectorAll('.material-heading')].map(node => ({
    node,
    id: node.id || claim(kebabCase(node.textContent) || 'section', taken),
  }));

  const exercises = exerciseNodes(doc).map(node => {
    const heading = node.querySelector('.exercise__heading');

    return { node, id: claim(`exercise-${kebabCase(heading ? heading.textContent : '') || 'item'}`, taken) };
  });

  return { sections, exercises };
}
