// A plugin of esbuild for the engine of the 3D figures (src/javascripts/viz/gl/): it takes out of the shaders what only
// those who write them need, the comments and the indentation. The shaders are GLSL in template literals, which a
// minifier of JavaScript leaves as they are, so that every reader would load them.
//
// Only the text of the templates is touched; the JavaScript round it (strings, regular expressions, comments, the
// expressions in the templates) is read just well enough to know where a template begins and ends. A place in a shader that
// code fills in later cannot be marked with a comment, which would be taken out too: figures.js marks its own with @SURFACE@.
import { readFile } from 'node:fs/promises';

// Whether a slash after this code begins a regular expression, and is no division.
const beforeRegex = /(?:^|[(,=:[!&|?{};+\-*%~^<>]|\b(?:return|typeof|case|in|of|delete|void|throw|new|else|do))\s*$/;

export function plain(source, name = '') {
  let out = '';
  let at = 0;

  const copyTo = end => {
    out += source.slice(at, end);
    at = end;
  };
  // Past the end of what begins here and ends with `mark`, unless a backslash goes before it.
  const past = mark => {
    let end = at + 1;

    while (end < source.length && source[end] !== mark) {
      end += source[end] === '\\' ? 2 : 1;
    }

    return end + 1;
  };
  const pastRegex = () => {
    let end = at + 1;

    for (let inClass = false; end < source.length && (inClass || source[end] !== '/'); end++) {
      if (source[end] === '\\') {
        end += 1;
      } else if (source[end] === '[' || source[end] === ']') {
        inClass = source[end] === '[';
      }
    }

    return end + 1;
  };
  const lineEnd = from => {
    const end = source.indexOf('\n', from);

    return end < 0 ? source.length : end;
  };

  // The code up to the end of the file or, in a template, up to the brace that closes the expression.
  function code(inTemplate) {
    let open = 0;

    while (at < source.length) {
      const c = source[at];

      if (source.startsWith('//', at)) {
        copyTo(lineEnd(at));
      } else if (source.startsWith('/*', at)) {
        copyTo(source.indexOf('*/', at) + 2);
      } else if (c === '"' || c === "'") {
        copyTo(past(c));
      } else if (c === '`') {
        template();
      } else if (c === '/' && beforeRegex.test(out.slice(-40))) {
        copyTo(pastRegex());
      } else if (c === '}' && inTemplate && open === 0) {
        return;
      } else {
        open += c === '{' ? 1 : c === '}' ? -1 : 0;
        copyTo(at + 1);
      }
    }
  }

  function template() {
    copyTo(at + 1);

    while (source[at] !== '`') {
      if (at >= source.length) {
        throw new Error(`${name}: a template that does not end`);
      }

      if (source.startsWith('${', at)) {
        copyTo(at + 2);
        code(true);
        copyTo(at + 1);
      } else if (source[at] === '\\') {
        copyTo(at + 2);
      } else if (source[at] === '\n') {
        // (A line's indentation, and lines with nothing in them.)
        out = out.replace(/[ \t]+$/, '');
        out += '\n';
        at += /^\s+/.exec(source.slice(at, at + 400))[0].length;
      } else if (source.startsWith('//', at) && /\s$/.test(out)) {
        const end = Math.min(lineEnd(at), source.indexOf('`', at));
        const comment = source.slice(at, end);

        if (!/^\/\/(?:\s|$)/.test(comment) || comment.includes('${')) {
          throw new Error(`${name}: comments are left out of the shaders, so this can neither mark a place nor hold an expression: ${comment}`);
        }

        at = end;
      } else {
        copyTo(at + 1);
      }
    }

    copyTo(at + 1);
  }

  code(false);

  return out;
}

export const shadersPlugin = {
  name: 'shaders',
  setup(build) {
    build.onLoad({ filter: /[\\/]viz[\\/]gl[\\/].*\.js$/ }, async args => ({
      contents: plain(await readFile(args.path, 'utf8'), args.path),
      loader: 'js',
    }));
  },
};
