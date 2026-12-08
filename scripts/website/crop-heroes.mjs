/**
 * Cut every page's hero image out of a full-page PNG export of the design and
 * encode it for the web.
 *
 * WHY THIS EXISTS ALONGSIDE export-heroes.sh. That script pulls the 36 hero
 * nodes straight from the Figma REST API and is the better route when a token
 * is available. No token ever came good, so the images in public/website/heroes
 * were made this way instead: from a PNG export of the whole design, which
 * needs no API access at all.
 *
 * WHY THE CROP IS EXACT RATHER THAN EYEBALLED. Every desktop frame in the
 * export is exactly 1440 design pixels wide, and the hero occupies the same box
 * in all 37 of them: x=680 (1440 less the 120 gutter less the 640 image),
 * y=131 (the 75 header plus 56 of padding), 640x460. Those numbers are
 * multiplied by the export's scale, so a 2x export crops at {1360, 262,
 * 1280x920}. The scale is read from the frame rather than assumed, and a frame
 * whose width is not a whole multiple of 1440 is reported instead of being
 * silently cropped at the wrong place.
 *
 * WHY WEBP. The slot is 640 CSS pixels wide, so a retina screen wants 1280
 * pixels of image. As PNG that is around 420K per hero; as WebP at q0.95 it is
 * around 96K, and the two are indistinguishable at 1:1 on these screenshots.
 * The whole set is 3.4MB, less than the 1x PNGs it replaced.
 *
 * Playwright's Chromium does the decoding and encoding because the container's
 * Pillow has no working C extension and no PNG tool is installed.
 *
 * Usage:  node scripts/website/crop-heroes.mjs <export-dir> [output-dir]
 *
 * <export-dir> holds the design's page export, one PNG per frame, each named
 * with the page code first, e.g. "WB-P02 · Master Formula.png". Mobile frames
 * carry a -M suffix in the code and are skipped.
 */
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(path.join(HERE, '../../package.json'));
const { chromium } = require('playwright');

const SRC = process.argv[2];
const OUT = process.argv[3] || path.join(HERE, '../../public/website/heroes');
const QUALITY = 0.95;

//  The hero box in design pixels, before the export's scale is applied.
const BOX_1X = { x: 680, y: 131, w: 640, h: 460 };
const FRAME_WIDTH_1X = 1440;

if (!SRC) {
  console.error('usage: node scripts/website/crop-heroes.mjs <export-dir> [output-dir]');
  process.exit(1);
}

const manifest = JSON.parse(
  fs.readFileSync(path.join(HERE, 'hero-manifest.json'), 'utf8'));

//  Map each page code to its desktop frame. A -M suffix marks the mobile
//  frame of the same page, which has a different layout and no hero box.
const frames = {};
for (const f of fs.readdirSync(SRC)) {
  if (!f.toLowerCase().endsWith('.png')) continue;
  const m = /^(WB-[A-Z0-9]+)(-M)? /.exec(f);
  if (m && !m[2]) frames[m[1]] = f;
}

fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage();

let made = 0;
let bytes = 0;
const skipped = [];

for (const entry of manifest) {
  const frame = frames[entry.code];
  if (!frame) {
    skipped.push(`${entry.code}: no desktop frame in the export`);
    continue;
  }
  const b64 = fs.readFileSync(path.join(SRC, frame)).toString('base64');
  const result = await page.evaluate(async ({ b64, BOX_1X, FRAME_WIDTH_1X, QUALITY }) => {
    const img = new Image();
    img.src = 'data:image/png;base64,' + b64;
    await img.decode();

    //  Take the scale from the frame itself. Cropping a frame that is not a
    //  whole multiple of the design width would cut the wrong rectangle.
    const scale = img.naturalWidth / FRAME_WIDTH_1X;
    if (!Number.isInteger(scale) || scale < 1) {
      return { err: `frame is ${img.naturalWidth}px wide, not a whole multiple of ${FRAME_WIDTH_1X}` };
    }
    const box = {
      x: BOX_1X.x * scale, y: BOX_1X.y * scale,
      w: BOX_1X.w * scale, h: BOX_1X.h * scale,
    };
    if (box.x + box.w > img.naturalWidth || box.y + box.h > img.naturalHeight) {
      return { err: 'hero box falls outside the frame' };
    }
    const canvas = document.createElement('canvas');
    canvas.width = box.w;
    canvas.height = box.h;
    canvas.getContext('2d')
      .drawImage(img, box.x, box.y, box.w, box.h, 0, 0, box.w, box.h);
    return { data: canvas.toDataURL('image/webp', QUALITY).split(',')[1], scale, w: box.w, h: box.h };
  }, { b64, BOX_1X, FRAME_WIDTH_1X, QUALITY });

  if (result.err) {
    skipped.push(`${entry.code}: ${result.err}`);
    continue;
  }
  const buf = Buffer.from(result.data, 'base64');
  fs.writeFileSync(path.join(OUT, `${entry.file}-hero.webp`), buf);
  made++;
  bytes += buf.length;
  if (made === 1) console.log(`export is ${result.scale}x, cropping ${result.w}x${result.h}`);
}

await browser.close();

console.log(`${made} heroes written to ${OUT}`);
console.log(`${(bytes / 1024 / 1024).toFixed(1)}MB total, ${(bytes / made / 1024).toFixed(0)}K average`);
if (skipped.length) {
  console.log('\nskipped:');
  for (const s of skipped) console.log('  ' + s);
  process.exitCode = 1;
}
