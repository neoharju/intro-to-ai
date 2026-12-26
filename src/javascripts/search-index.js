// The index and the matching of the material search (search.js).
//
// The index is a file, search.json: scripts/sync.mjs splits the pages into their sections and exercises when the site is
// built (search-entries.js), so that the first search has no page to fetch and to parse. A reader without a connection
// may not have that file yet; then the pages that the service worker has stored are split here, by the same code.
import { clean, entriesOf } from './search-entries.js';
import { SCRIPTS } from './scripts-url';

// The root of the site: the scripts are in javascripts/ under it.
const ROOT = new URL('../', SCRIPTS);
export const MAX_RESULTS = 20;

// One character for one character, so that positions in the normalized text are positions in the original text too.
function plain(ch) {
  return ch.length > 1 ? ch : ch.normalize('NFD')[0].toLowerCase()[0];
}

// Lower case without accents. (Most of the text is ASCII, which needs no more than toLowerCase.)
export function norm(text) {
  return text.replace(/[\u0080-\u{10ffff}]/gu, plain).toLowerCase();
}

// --- The index -------------------------------------------------------------------------------------------

// An entry of search-entries.js, on the page { name, url }, as the matching and the results need it.
function ready(page, { kind, number, title, id, text }) {
  const full = number ? `${number}. ${title}` : title;

  return {
    kind,
    page: page.name,
    url: id ? `${page.url}#${id}` : page.url,
    id: id || '',
    title: full,
    text,
    ntitle: norm(full),
    nbare: norm(title),
    ntext: norm(text),
    npage: norm(page.name),
  };
}

export async function fromFile() {
  const response = await fetch(new URL('search.json', ROOT).href, { credentials: 'same-origin' });

  if (!response.ok) {
    throw new Error(`search.json: ${response.status}`);
  }

  const { pages } = await response.json();

  return pages.flatMap(({ name, path, entries }) => entries.map(entry => ready({ name, url: new URL(path, ROOT).href }, entry)));
}

// The pages of the navigation bar and the footer links marked data-search (the glossary), without the quiz
// (its questions are not in its HTML): the same as in scripts/sync.mjs.
function sitePages() {
  const seen = new Set();

  return [...document.querySelectorAll('.navbar .navbar-nav .nav-link, .footer a[data-search]')]
    .map(link => {
      const url = new URL(link.getAttribute('href'), window.location.href);

      url.hash = '';

      return { name: clean(link.textContent), url: url.href };
    })
    .filter(page => !/\/quiz\/(?:index\.html)?$/.test(new URL(page.url).pathname) && !seen.has(page.url) && seen.add(page.url));
}

export async function fromPages() {
  const parser = new DOMParser();
  const lists = await Promise.all(sitePages().map(async page => {
    try {
      const response = await fetch(page.url, { credentials: 'same-origin' });

      return response.ok
        ? entriesOf(page.name, parser.parseFromString(await response.text(), 'text/html')).map(entry => ready(page, entry))
        : [];
    } catch (error) {
      return [];
    }
  }));

  return lists.flat();
}

let indexPromise = null;

export function loadIndex() {
  if (!indexPromise) {
    indexPromise = fromFile().catch(() => {
      // With a connection again, the next search asks for the file again: not every page may have been stored.
      window.addEventListener('online', () => {
        indexPromise = null;
      }, { once: true });

      return fromPages();
    });
  }

  return indexPromise;
}

// --- Matching -------------------------------------------------------------------------------------------

export function terms(query) {
  return norm(query).split(/\s+/).filter(term => term.length > 1 || /\d/.test(term));
}

// Every term must occur in the title, the text or the page name. A term at the start of a word of the
// title counts most, then the title, then how often it occurs in the text; among titles that match, the
// one that the query covers best (an exact title, or a short one that begins with the query) comes first.
// When no entry has every term, the entries that miss only one of several terms are shown instead.
export function match(index, words) {
  const all = [];
  const most = [];
  const query = words.join(' ');

  for (const entry of index) {
    let score = 0;
    let first = -1;
    let missing = 0;

    for (const word of words) {
      const inTitle = entry.ntitle.indexOf(word);
      const inText = entry.ntext.indexOf(word);
      const inPage = entry.npage.indexOf(word);

      if (inTitle < 0 && inText < 0 && inPage < 0) {
        missing += 1;
        continue;
      }

      if (inTitle >= 0) {
        score += inTitle === 0 || /[^a-z0-9]/.test(entry.ntitle[inTitle - 1]) ? 30 : 15;
      }

      if (inText >= 0) {
        let count = 0;

        for (let i = inText; i >= 0 && count < 10; i = entry.ntext.indexOf(word, i + word.length)) {
          count += 1;
        }

        score += 2 + count;

        if (first < 0 || inText < first) {
          first = inText;
        }
      }

      if (inPage >= 0) {
        score += 2;
      }
    }

    if (missing > 1 || (missing === 1 && words.length < 2)) {
      continue;
    }

    const fit = entry.nbare === query ? 20 : (entry.nbare.startsWith(query) ? 6 : 0) + 12 * Math.min(1, query.length / Math.max(entry.nbare.length, 1));
    const result = { entry, score: score + (entry.ntitle.includes(query) ? fit : 0) + (entry.kind === 'section' ? 1 : 0), first };

    (missing ? most : all).push(result);
  }

  const results = all.length ? all : most;

  return { partial: !all.length && most.length > 0, results: results.sort((a, b) => b.score - a.score).slice(0, MAX_RESULTS) };
}

export function snippet(text, first) {
  if (first < 0) {
    return text.length > 160 ? `${text.slice(0, 160)}…` : text;
  }

  let start = Math.max(0, first - 60);
  let end = Math.min(text.length, first + 120);

  // Start and end at whole words.
  if (start > 0) {
    const space = text.indexOf(' ', start);

    start = space >= 0 && space < first ? space + 1 : start;
  }

  if (end < text.length) {
    const space = text.lastIndexOf(' ', end);

    end = space > first ? space : end;
  }

  return `${start > 0 ? '…' : ''}${text.slice(start, end)}${end < text.length ? '…' : ''}`;
}
