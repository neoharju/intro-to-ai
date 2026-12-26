import { exerciseLinks, exercisesOf } from './exercise-list.js';
import { toNode } from './markup.js';
import { scrollToId } from './utils';

// "Exercise 1.2:" before the headings of the exercises (an exercise may have sub-headings, <h2>).
export function numberHeadings(headings, label) {
  let indices = [];

  headings.forEach(heading => {
    const hIndex = parseInt(heading.nodeName.substring(1)) - 1;

    if (indices.length - 1 > hIndex) {
      indices = indices.slice(0, hIndex + 1);
    }

    if (indices[hIndex] === undefined) {
      indices[hIndex] = 0;
    }

    indices[hIndex]++;

    heading.insertAdjacentHTML('afterbegin', `
          <small class="text-muted">
            ${label(indices)}
          </small>
        `);
  });
}

class Exercises {
  mount() {
    this.exercises = exercisesOf(document);
    this.exerciseListNode = document.getElementById('exercise-list');

    if (this.exerciseListNode) {
      this.exerciseListNode.addEventListener('click', event => {
        const link = event.target.closest('.exercise-list__link');

        if (link) {
          scrollToId(`${link.getAttribute('href').substring(1)}-root`);
        }
      });
    }

    this.addIds();
    numberHeadings([...document.querySelectorAll('.exercise h1, .exercise h2')], indices => `Exercise ${indices.join('.')}:`);
    this.renderExercisesList();
  }

  addIds() {
    this.exercises.forEach(({ node, heading, name, points }) => {
      // The anchor comes from anchors.js, which the search uses too.
      const id = node.getAttribute('data-anchor');

      node.setAttribute('data-name', name);

      if (points) {
        node.setAttribute('data-points', points);
        heading.replaceChildren(document.createTextNode(`${name} `), toNode(['span', { class: 'points-pill' }, points]));
      }

      node.setAttribute('data-href', `#${id}`);
      node.id = `${id}-root`;
      node.querySelectorAll('.collapse').forEach(part => { part.id = id; });
      node.querySelectorAll('.exercise__toggle').forEach(toggle => toggle.setAttribute('href', `#${id}`));
    });
  }

  renderExercisesList() {
    if (this.exerciseListNode) {
      const links = exerciseLinks(this.exercises, ({ node }) => ({ href: node.getAttribute('data-href'), 'data-bs-toggle': 'collapse' }));

      this.exerciseListNode.replaceChildren(...links.map(toNode));
    }
  }
}

export default Exercises;
