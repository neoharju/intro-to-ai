// HTML that is made twice: scripts/sync.mjs writes it into the pages, so that they do not grow when their scripts run, and
// the browser makes it again with what the reader has done. It is described once, as [tag, attributes, ...children],
// where a child is another description, a text or null, and an attribute that is a function (onClick) is a listener, which
// only the browser has.
export function escapeHtml(text) {
  return text.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}

export function toHtml(description) {
  if (!Array.isArray(description)) {
    return escapeHtml(description || '');
  }

  const [tag, attributes, ...children] = description;
  const written = Object.entries(attributes)
    .filter(([, value]) => typeof value === 'string')
    .map(([name, value]) => ` ${name}="${escapeHtml(value)}"`);

  return `<${tag}${written.join('')}>${children.map(toHtml).join('')}</${tag}>`;
}

export function toNode([tag, attributes, ...children]) {
  const node = document.createElement(tag);

  Object.entries(attributes).forEach(([name, value]) => {
    if (typeof value === 'function') {
      node.addEventListener(name.slice(2).toLowerCase(), value);
    } else if (value !== undefined) {
      node.setAttribute(name, value);
    }
  });
  node.append(...children.filter(child => child !== null).map(child => (Array.isArray(child) ? toNode(child) : child)));

  return node;
}
