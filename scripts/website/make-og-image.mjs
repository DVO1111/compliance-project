/**
 * Draw the 1200x630 share card at public/og-image.png.
 *
 * WHY A SCRIPT AND NOT A FILE SOMEBODY EXPORTED. The card carries the
 * brand's logo, its two typefaces and its navy; all three live in this
 * repository and all three change. A PNG dropped in by hand goes stale
 * silently and nobody looks at a share card until it is wrong in public.
 * Re-run this instead.
 *
 * It is NOT part of the build. The card changes about as often as the
 * logo does, and making every deploy launch a browser to redraw a file
 * that did not change is a poor trade. Run it when the brand or the home
 * page's wording changes, and commit the result.
 *
 * Usage:  node scripts/website/make-og-image.mjs
 */
import { createRequire } from 'node:module';
const { chromium } = createRequire('/home/user/compliance-project/package.json')('playwright');
import fs from 'node:fs';
const R = '/home/user/compliance-project';
const b64 = (p) => fs.readFileSync(p).toString('base64');
//  Sora alone. The headline was Bricolage Grotesque until the design moved
//  every heading onto Sora; the card follows the brand rather than keeping
//  a face the product no longer uses.
const sora = b64(`${R}/node_modules/@fontsource-variable/sora/files/sora-latin-wght-normal.woff2`);
const logo = b64(`${R}/public/criateur-logo-white.svg`);

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:'Sora';src:url(data:font/woff2;base64,${sora}) format('woff2');font-weight:100 800;}
*{margin:0;padding:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#0d1933;display:flex;flex-direction:column;
 justify-content:space-between;padding:72px 80px;font-family:'Sora',sans-serif;overflow:hidden;position:relative}
.glow{position:absolute;right:-180px;top:-180px;width:620px;height:620px;border-radius:50%;
 background:radial-gradient(circle,rgba(143,209,150,.16) 0%,rgba(13,25,51,0) 70%)}
img{width:119.2px;height:54px;display:block}  /* both dimensions: the logo SVG carries preserveAspectRatio="none" and stretches to fill if only one is given */
/*  Sora is the wider face: at 64px the headline ran past the card, so the
    size comes down a step and the tracking eases from -1.4px. Measured on
    the render, not guessed. */
h1{font-family:'Sora',sans-serif;font-weight:600;font-size:58px;line-height:1.12;
 letter-spacing:-1.1px;color:#fff;max-width:1000px}
.sub{font-size:25px;line-height:1.45;color:#bbc3db;max-width:860px;margin-top:22px}
.foot{display:flex;align-items:center;gap:14px;font-size:19px;color:#8fd196;letter-spacing:.14em;
 text-transform:uppercase;font-weight:600}
.rule{height:4px;width:76px;background:#3e7a41;border-radius:2px}
</style></head><body>
<div class="glow"></div>
<img src="data:image/svg+xml;base64,${logo}" alt="">
<div>
  <h1>The operating system for regulated manufacturing.</h1>
  <p class="sub">Execute quality. Control compliance. Prove it instantly.</p>
</div>
<div class="foot"><span class="rule"></span><span>NAFDAC &nbsp;·&nbsp; SON &nbsp;·&nbsp; PCN</span></div>
</body></html>`;

const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await p.setContent(html, { waitUntil: 'load' });
await p.evaluate(() => document.fonts.ready);
await p.waitForTimeout(400);
await p.screenshot({ path: `${R}/public/og-image.png` });
await b.close();
console.log('wrote public/og-image.png');
