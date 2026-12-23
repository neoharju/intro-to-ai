// The pictures that stand in for a 3D scene while it starts (src/javascripts/viz/gl/host.js): its first frame, by day and by
// night, wide and narrow, in javascripts/stills/.
//
//   npm run stills          draws them again from the built site, once a change of the scene is final (and then runs
//                           sync.mjs: the service worker's version changes with them)
//
// Each is taken from the scene itself on its page, in Chromium (Playwright, a dev dependency; CHROMIUM_PATH=... uses another
// one), which needs a GPU: without WebGL 2 there is no scene, and the script says so.
import { createReadStream } from 'node:fs';
import { mkdir, stat, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const folder = path.join(root, 'javascripts', 'stills');
// The scenes: the name of the pictures, the page, and the figure on it.
const SCENES = [{ name: 'river', page: 'week1/', figure: 'figure[data-viz="river"]' }];
const VIEWS = [
  { suffix: '', viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1.5 },
  { suffix: '-narrow', viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 },
];
const QUALITY = 0.62;
const TYPES = {
  '.css': 'text/css', '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp',
  '.woff2': 'font/woff2',
};

const server = createServer(async (request, response) => {
  let file = path.join(root, decodeURIComponent(new URL(request.url, 'http://localhost').pathname));

  try {
    file = (await stat(file)).isDirectory() ? path.join(file, 'index.html') : file;
    await stat(file);
    response.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
    createReadStream(file).pipe(response);
  } catch {
    response.writeHead(404).end();
  }
});

await new Promise(resolve => {
  server.listen(0, '127.0.0.1', resolve);
});

const browser = await chromium.launch({
  ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}),
  args: ['--enable-gpu', '--ignore-gpu-blocklist', ...(process.platform === 'linux' ? ['--use-angle=gl-egl'] : [])],
});

// A PNG as WebP, by the browser itself.
async function toWebp(png) {
  const page = await browser.newPage();
  const data = await page.evaluate(async ([source, quality]) => {
    const image = new Image();

    image.src = `data:image/png;base64,${source}`;
    await image.decode();

    const canvas = document.createElement('canvas');

    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    canvas.getContext('2d').drawImage(image, 0, 0);

    return canvas.toDataURL('image/webp', quality).split(',')[1];
  }, [png.toString('base64'), QUALITY]);

  await page.close();

  return Buffer.from(data, 'base64');
}

async function draw({ name, page: address, figure }, { suffix, ...view }, theme) {
  const context = await browser.newContext({ ...view, colorScheme: theme });
  const page = await context.newPage();

  // (Not the pictures of last time, which the page would show under the scene.)
  await page.route('**/javascripts/stills/**', route => route.abort());
  await page.goto(`http://127.0.0.1:${server.address().port}/${address}`);
  // (Square corners: the picture gets its own from the page.)
  await page.addStyleTag({ content: '.vz-gl canvas { transition: none !important; border-radius: 0 !important; }' });
  await page.locator(figure).scrollIntoViewIfNeeded();

  // The scene alone, once it no longer shares its place with the picture that it waits with.
  const canvas = page.locator(`${figure} :not(.is-waiting) > canvas.is-ready`);

  try {
    await canvas.waitFor({ timeout: 60000 });
  } catch {
    throw new Error(`${name}: no 3D scene was drawn (is there a GPU?)`);
  }

  const picture = await toWebp(await canvas.screenshot());
  const file = `${name}-${theme}${suffix}.webp`;

  await writeFile(path.join(folder, file), picture);
  await context.close();
  console.log(`javascripts/stills/${file}: ${(picture.length / 1024).toFixed(1)} KB`);
}

try {
  await mkdir(folder, { recursive: true });

  for (const scene of SCENES) {
    for (const view of VIEWS) {
      await Promise.all(['light', 'dark'].map(theme => draw(scene, view, theme)));
    }
  }
} finally {
  await browser.close();
  server.close();
}
