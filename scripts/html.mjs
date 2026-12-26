// Reads a page of the site as a browser does, for the scripts that need its structure (scripts/sync.mjs, which makes the
// index of the search). It knows the HTML that the pages are written in, with the end tags that HTML lets one leave out
// (</li>, </p>), and the few parts of the DOM that src/javascripts/anchor-ids.js and search-entries.js use, no more: a page
// that a browser would have to repair and a character reference that is not in the table below stop the build, with their
// line. scripts/check-pages.mjs compares what comes out with what Chromium reads.
const SVG_NS = 'http://www.w3.org/2000/svg';
const HTML_NS = 'http://www.w3.org/1999/xhtml';
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
// Their content is text up to their closing tag, whatever it looks like.
const RAW = new Set(['script', 'style']);
// The elements that end by themselves: where one of these begins inside them, or where the element around them ends.
const CELL = ['td', 'th', 'tr', 'thead', 'tbody', 'tfoot'];
const ENDED_BY = new Map(Object.entries({
  p: ['address', 'article', 'aside', 'blockquote', 'dd', 'details', 'dialog', 'div', 'dl', 'dt', 'fieldset', 'figcaption', 'figure', 'footer',
    'form', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'header', 'hr', 'li', 'main', 'menu', 'nav', 'ol', 'p', 'pre', 'section', 'summary',
    'table', 'ul'],
  li: ['li'],
  dt: ['dt', 'dd'],
  dd: ['dt', 'dd'],
  td: CELL,
  th: CELL,
  tr: CELL.slice(2),
  thead: CELL.slice(3),
  tbody: CELL.slice(3),
  tfoot: CELL.slice(3),
}).map(([name, enders]) => [name, new Set(enders)]));

export const ENTITIES = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0', ndash: '–', mdash: '—', middot: '·', hellip: '…',
  lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”', times: '×', minus: '−', plusmn: '±', deg: '°', sup2: '²', euro: '€',
  le: '≤', ge: '≥', ne: '≠', infin: '∞', larr: '←', rarr: '→', Aring: 'Å',
  alpha: 'α', beta: 'β', gamma: 'γ', epsilon: 'ε', pi: 'π', sigma: 'σ', Sigma: 'Σ',
};

const TOKEN = /<!--[\s\S]*?-->|<!doctype[^>]*>|<\/([a-z][\w-]*)\s*>|<([a-z][\w-]*)((?:\s+[^\s"'<>/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?)*)\s*(\/?)>|[^<]+|<(?![a-z/!?])/giy;
const ATTRIBUTE = /([^\s"'<>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;

class Text {
  nodeType = 3;

  constructor(value) {
    this.nodeValue = value;
  }

  get textContent() {
    return this.nodeValue;
  }
}

class Element {
  nodeType = 1;
  childNodes = [];

  constructor(name, attributes, namespaceURI, parent) {
    this.name = name;
    this.tagName = namespaceURI === HTML_NS ? name.toUpperCase() : name;
    this.attributes = attributes;
    this.namespaceURI = namespaceURI;
    this.parentNode = parent;
    this.classList = new Set((attributes.get('class') || '').split(/\s+/).filter(Boolean));
    this.classList.contains = this.classList.has;
  }

  get id() {
    return this.attributes.get('id') || '';
  }

  // Whether this element is in one called `name` (or is one).
  within(name) {
    return this.name === name || Boolean(this.parentNode && this.parentNode.within(name));
  }

  get textContent() {
    return this.childNodes.map(node => node.textContent).join('');
  }

  // Selectors of one element by its id, classes and attributes: "[id]", ".exercise", "#material[data-unnumbered]".
  querySelectorAll(selector) {
    const parts = [...selector.matchAll(/#([\w-]+)|\.([\w-]+)|\[([\w-]+)\]/g)];

    if (parts.map(([part]) => part).join('') !== selector) {
      throw new Error(`scripts/html.mjs does not know the selector ${selector}`);
    }

    return this.childNodes.filter(node => node.nodeType === 1).flatMap(node => [
      ...(parts.every(([, id, className, attribute]) => (id ? node.id === id : className ? node.classList.has(className) : node.attributes.has(attribute)))
        ? [node] : []),
      ...node.querySelectorAll(selector),
    ]);
  }

  querySelector(selector) {
    return this.querySelectorAll(selector)[0] || null;
  }

  getElementById(id) {
    return this.querySelector(`#${id}`);
  }
}

// The document of a page's HTML; `where` names the page in an error.
export function parseHtml(html, where) {
  const doc = new Element('#document', new Map(), HTML_NS, null);
  let open = doc;
  let at = 0;

  const fail = (text, position = at) => {
    throw new Error(`${where}:${html.slice(0, position).split('\n').length}: ${text}`);
  };
  const decode = text => text.replace(/&(?:#x([0-9a-f]+)|#(\d+)|([a-z][a-z0-9]*));/gi, (match, hex, decimal, name) => {
    if (name && !(name in ENTITIES)) {
      fail(`unknown character reference ${match} (add it to ENTITIES in scripts/html.mjs)`);
    }

    return name ? ENTITIES[name] : String.fromCodePoint(hex ? parseInt(hex, 16) : Number(decimal));
  });

  while (at < html.length) {
    TOKEN.lastIndex = at;

    const token = TOKEN.exec(html);

    if (!token) {
      fail(`a < that begins no tag: ${html.slice(at, at + 40)}`);
    }

    const [text, closing, opening, written = '', slash] = token;

    if (closing) {
      const name = closing.toLowerCase();

      while (open.name.toLowerCase() !== name && ENDED_BY.has(open.name)) {
        open = open.parentNode;
      }

      if (open.name.toLowerCase() !== name) {
        fail(`</${closing}> in <${open.name}>`);
      }

      open = open.parentNode;
    } else if (opening) {
      const svg = opening.toLowerCase() === 'svg' || open.namespaceURI === SVG_NS;
      const name = svg ? opening : opening.toLowerCase();

      while (!svg && ENDED_BY.get(open.name)?.has(name)) {
        open = open.parentNode;
      }

      // (A <div> in a <b> in a <p>: a browser would take the three apart.)
      if (!svg && ENDED_BY.get('p').has(name) && open.within('p')) {
        fail(`<${name}> in <${open.name}> in a <p>`);
      }

      if (!svg && slash && !VOID.has(name)) {
        fail(`<${name}/> does not close itself`);
      }

      const element = new Element(name, new Map([...written.matchAll(ATTRIBUTE)]
        .map(([, key, double, single, bare]) => [key.toLowerCase(), decode(double ?? single ?? bare ?? '')])), svg ? SVG_NS : HTML_NS, open);

      open.childNodes.push(element);

      if (RAW.has(name)) {
        const end = html.toLowerCase().indexOf(`</${name}`, at + text.length);

        if (end < 0) {
          fail(`<${name}> is not closed`);
        }

        element.childNodes.push(new Text(html.slice(at + text.length, end)));
        at = html.indexOf('>', end) + 1;
        continue;
      }

      if (!slash && (svg || !VOID.has(name))) {
        open = element;
      }
    } else if (!text.startsWith('<!')) {
      open.childNodes.push(new Text(decode(text)));
    }

    at += text.length;
  }

  if (open !== doc) {
    fail(`<${open.name}> is not closed`);
  }

  doc.body = doc.childNodes.flatMap(node => (node.name === 'html' ? node.childNodes : [])).find(node => node.name === 'body') || doc;

  return doc;
}
