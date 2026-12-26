// What the search finds in a page: its sections and exercises, each with its text. scripts/sync.mjs makes the index of
// the whole site from it when the site is built (search.json); in the browser it reads the pages that are stored there
// when that file cannot be had (search-index.js), and scripts/check-pages.mjs compares the two. Formulas, figures,
// buttons and the example solutions are left out of the text.
import { anchors } from './anchor-ids.js';

const SVG_NS = 'http://www.w3.org/2000/svg';
const SKIP = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE', 'BUTTON', 'SELECT', 'TEXTAREA', 'CANVAS', 'IFRAME']);
const BLOCK = /^(?:P|LI|DIV|TD|TH|H[1-6]|PRE|FIGCAPTION|BLOCKQUOTE|DT|DD|SUMMARY|TR|BR|UL|OL|TABLE|FIGURE)$/;

export function clean(text) {
  return text.replace(/\s+/g, ' ').trim();
}

// The section numbers of the table of contents (table-of-contents.js): 1, 1.1, 1.2, 2, ...
function sectionNumbers(headings) {
  const stack = [{ level: 0, number: '', count: 0 }];

  return headings.map(node => {
    const level = Number(node.tagName.slice(1));

    while (stack[stack.length - 1].level >= level) {
      stack.pop();
    }

    const parent = stack[stack.length - 1];

    parent.count += 1;

    const number = parent.number ? `${parent.number}.${parent.count}` : `${parent.count}`;

    stack.push({ level, number, count: 0 });

    return number;
  });
}

// The entries of a page that is called `name`: [{ kind: 'page' | 'section' | 'exercise', number, title, id, text }], what
// comes before the first section first. `doc` is the page in the browser, or as scripts/html.mjs reads it.
export function entriesOf(name, doc) {
  const { sections, exercises } = anchors(doc);
  // A page without section numbers (the glossary: data-unnumbered) shows its titles as they are.
  const numbered = !doc.querySelector('#material[data-unnumbered]');
  const numbers = numbered ? sectionNumbers(sections.map(section => section.node)) : [];
  const intro = { kind: 'page', title: name, parts: [] };
  const sectionOf = new Map(sections.map((section, i) => [section.node, {
    kind: 'section', number: numbers[i], title: clean(section.node.textContent), id: section.id, parts: [],
  }]));
  const exerciseOf = new Map(exercises.map(exercise => {
    const heading = exercise.node.querySelector('.exercise__heading');

    return [exercise.node, { kind: 'exercise', title: clean(heading ? heading.textContent : 'Exercise'), id: exercise.id, parts: [] }];
  }));
  let current = intro;

  // Every piece of text goes to the section it follows, or to its exercise.
  function walk(node, exercise) {
    for (const child of node.childNodes) {
      if (child.nodeType === 3) {
        (exercise || current).parts.push(child.nodeValue);
        continue;
      }

      // The model solutions are left out too: a result would show the answer in its excerpt, and lead to a
      // section where the answer is folded away.
      if (child.nodeType !== 1 || child.namespaceURI === SVG_NS || SKIP.has(child.tagName)
        || child.classList.contains('math') || child.classList.contains('solution')) {
        continue;
      }

      if (sectionOf.has(child)) {
        current = sectionOf.get(child);
        continue;
      }

      if (exerciseOf.has(child)) {
        walk(child, exerciseOf.get(child));
        continue;
      }

      if (child.classList.contains('exercise__heading')) {
        continue;
      }

      const block = BLOCK.test(child.tagName);

      if (block) {
        (exercise || current).parts.push(' ');
      }

      walk(child, exercise);

      if (block) {
        (exercise || current).parts.push(' ');
      }
    }
  }

  walk(doc.getElementById('material') || doc.body, null);

  return [intro, ...sectionOf.values(), ...exerciseOf.values()]
    .map(({ parts, ...entry }) => ({ ...entry, text: clean(parts.join('')) }))
    .filter(entry => entry.kind !== 'page' || entry.text);
}
