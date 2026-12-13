// Renders every Niyosoft Meta ad to PNG at the exact pixel size.
// Usage: node render.cjs [outDir]      (needs Playwright + Chromium)
const { chromium } = require("playwright");
const path = require("path");
const fs = require("fs");

const out = path.resolve(process.argv[2] || path.join(__dirname, "out"));
const page_url = "file://" + path.join(__dirname, "ads.html");

const concepts = ["billing", "ordering", "website"];
const formats = [
  { f: "feed",   dir: "feed_4x5_1080x1350",       w: 1080, h: 1350 },
  { f: "square", dir: "square_1x1_1080x1080",     w: 1080, h: 1080 },
  { f: "story",  dir: "story_reels_9x16_1080x1920", w: 1080, h: 1920 },
  { f: "land",   dir: "landscape_1.91x1_1200x628", w: 1200, h: 628 },
];
const cardDir = "carousel_1x1_1080x1080";

(async () => {
  // Set CHROMIUM_PATH if Playwright cannot find its own browser (for example a version mismatch).
  const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const jobs = [];
  for (const fm of formats) for (const c of concepts) jobs.push({ c, f: fm.f, dir: fm.dir, w: fm.w, h: fm.h, name: c });
  for (let i = 1; i <= 5; i++) jobs.push({ c: "card" + i, f: "card", dir: cardDir, w: 1080, h: 1080, name: "card" + i });

  for (const j of jobs) {
    const ctx = await browser.newContext({ viewport: { width: j.w, height: j.h }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    await page.goto(`${page_url}?c=${j.c}&f=${j.f}`);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(150);
    const dir = path.join(out, j.dir);
    fs.mkdirSync(dir, { recursive: true });
    const file = path.join(dir, `${j.name}.png`);
    await page.locator(".ad").screenshot({ path: file });
    console.log("saved", path.relative(out, file));
    await ctx.close();
  }
  await browser.close();
})();
