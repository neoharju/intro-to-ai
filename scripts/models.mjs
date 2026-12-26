// The models of the 3D scenes (javascripts/models/*.bin): the figures of the river crossing take long to sculpt, to drape and
// to shade, so all of that is done here, once, and the scene loads what comes of it (src/javascripts/viz/gl/models.js).
// scripts/build.mjs uses this file as a plugin of esbuild: a scene says
//
//   import wolf from 'model:wolf';
//
// and gets the name of the file. The model is baked (scripts/models/bake.mjs) by the code of its figure (its model(), in
// src/javascripts/viz/gl/), each in a thread of its own; the file remembers which code it was made with, and as long as that
// is the same it is left as it is: a build takes no longer for the models, unless one of them has changed.
import { createHash } from 'node:crypto';
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Worker } from 'node:worker_threads';
import * as esbuild from 'esbuild';

import { KEY } from '../src/javascripts/viz/gl/packed.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const figures = path.join(root, 'src', 'javascripts', 'viz', 'gl');
const folder = path.join(root, 'javascripts', 'models');
const digest = data => createHash('sha256').update(data).digest();

// The code that bakes a model, in one piece, and the files that it is made of.
async function codeOf(name) {
  const file = name === 'farmer' ? './farmer/index.js' : `./${name}.js`;
  const { outputFiles, metafile } = await esbuild.build({
    stdin: {
      contents: `import { parentPort, workerData } from 'node:worker_threads';
        import { bake } from '../../../../scripts/models/bake.mjs';
        import { model } from '${file}';
        parentPort.postMessage(bake(model(), workerData));`,
      resolveDir: figures,
    },
    absWorkingDir: root,
    bundle: true,
    minify: true,
    format: 'cjs',
    platform: 'node',
    write: false,
    metafile: true,
  });

  return { code: outputFiles[0].text, inputs: Object.keys(metafile.inputs).filter(input => !input.startsWith('<')).map(input => path.join(root, input)) };
}

// The bytes of a model: as they are in javascripts/models/, if they were made with this code, and otherwise baked.
async function baked(name, code) {
  const key = digest(code).subarray(0, KEY);

  for (const file of (await readdir(folder).catch(() => [])).filter(one => one.startsWith(`${name}-`))) {
    const bytes = await readFile(path.join(folder, file));

    if (bytes.subarray(0, KEY).equals(key)) {
      return { file, bytes };
    }
  }

  const bytes = Buffer.from(await new Promise((resolve, reject) => {
    const worker = new Worker(code, { eval: true, workerData: new Uint8Array(key) });

    worker.once('message', resolve);
    worker.once('error', reject);
  }));

  // (Named after what it holds, not after the code.)
  return { file: `${name}-${digest(bytes.subarray(KEY)).toString('hex').slice(0, 8)}.bin`, bytes };
}

export const modelsPlugin = {
  name: 'models',
  setup(build) {
    const used = new Map();

    build.onResolve({ filter: /^model:/ }, args => ({ path: args.path.slice('model:'.length), namespace: 'model' }));
    build.onLoad({ filter: /.*/, namespace: 'model' }, async args => {
      const { code, inputs } = await codeOf(args.path);
      const { file, bytes } = await baked(args.path, code);

      used.set(args.path, file);
      await mkdir(folder, { recursive: true });
      await writeFile(path.join(folder, file), bytes);

      return { contents: `export default ${JSON.stringify(`models/${file}`)};`, watchFiles: inputs };
    });
    // The files of models as they were before are of no use any more.
    build.onEnd(async result => {
      if (!result.errors.length) {
        const stale = (await readdir(folder).catch(() => [])).filter(file => ![...used.values()].includes(file));

        await Promise.all(stale.map(file => rm(path.join(folder, file))));
      }
    });
  },
};
