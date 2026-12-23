// Loads a model that was made when the site was built: `place` is what an import such as 'model:wolf' gives (scripts/models.mjs),
// its file in the folder of the site's scripts. (This code is in javascripts/gl/ there, or in javascripts/gl/chunks/.)
import { unpack } from './packed';
import { concat } from './sculpt';

const SCRIPTS = import.meta.url.replace(/gl\/(?:chunks\/)?[^/]*$/, '');

export async function fetchModel(place) {
  const response = await fetch(new URL(place, SCRIPTS));

  if (!response.ok) {
    throw new Error(`${place}: ${response.status}`);
  }

  return new Uint8Array(await response.arrayBuffer());
}

// The model's mesh, from its file, a part at a time (pace.js).
export function* meshOf(bytes) {
  return concat(yield* unpack(bytes));
}
