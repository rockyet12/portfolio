#!/usr/bin/env node

import { createRequire } from "node:module";
import { execSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const args = Object.fromEntries(
  process.argv.slice(2).map((a) => {
    const [k, ...v] = a.replace(/^--/, "").split("=");
    return [k, v.length ? v.join("=") : true];
  })
);

const url = args.url || "http://localhost:3000";
const widths = String(args.widths || "390,834,1440").split(",").map((w) => parseInt(w.trim(), 10));
const height = parseInt(args.height || "900", 10);
const lang = args.lang === "en" ? "en" : "es";
const outDir = resolve(String(args.out || ".playwright-verify"));
const anchors = args.at ? String(args.at).split(",").map((s) => s.trim()) : [];
const jsonOnly = Boolean(args.json);

function loadPlaywright() {
  const require = createRequire(import.meta.url);
  const roots = [process.cwd(), execSync("npm root -g", { encoding: "utf8" }).trim()];
  for (const root of roots) {
    try {
      return require(require.resolve("playwright", { paths: [root] }));
    } catch {}
  }
  console.error("playwright not found. Install it with:\n  npm i -g playwright && playwright install chromium");
  process.exit(1);
}

const { chromium } = loadPlaywright();
mkdirSync(outDir, { recursive: true });

async function scrollThrough(page) {
  await page.evaluate(async () => {
    const step = Math.max(200, Math.round(window.innerHeight * 0.55));
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 200));
    }
    window.scrollTo(0, document.body.scrollHeight);
    await new Promise((r) => setTimeout(r, 350));
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 400));
  });
}

async function verifyWidth(browser, width) {
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 2,
    locale: lang === "es" ? "es-AR" : "en-US",
  });
  const page = await context.newPage();
  const consoleErrors = [];
  const pageErrors = [];
  const httpFailures = [];

  page.on("console", (m) => m.type() === "error" && consoleErrors.push(m.text()));
  page.on("pageerror", (e) => pageErrors.push(e.message));
  page.on("response", (r) => r.status() >= 400 && httpFailures.push(`${r.status()} ${r.url()}`));

  await page.addInitScript((l) => {
    try {
      window.localStorage.setItem("portfolio-lang", l);
    } catch {}
  }, lang);

  let navigated = true;
  try {
    await page.goto(url, { waitUntil: "networkidle", timeout: 45000 });
  } catch (e) {
    navigated = false;
    pageErrors.push(`navigation: ${e.message.split("\n")[0]}`);
  }

  if (navigated) {
    await page.waitForTimeout(900);
    await scrollThrough(page);
  }

  const metrics = await page.evaluate(() => {
    const doc = document.documentElement;
    const clipped = (el) => {
      let p = el.parentElement;
      while (p && p !== document.documentElement) {
        const ox = getComputedStyle(p).overflowX;
        if (ox === "hidden" || ox === "clip" || ox === "auto" || ox === "scroll") return true;
        p = p.parentElement;
      }
      return false;
    };

    const offenders = [];
    document.querySelectorAll("body *").forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.width === 0) return;
      if (r.right > doc.clientWidth + 1 && !clipped(el)) {
        const cls = typeof el.className === "string" ? el.className : el.className.baseVal || "";
        offenders.push({
          tag: el.tagName,
          cls: cls.slice(0, 70),
          left: Math.round(r.left),
          right: Math.round(r.right),
          text: (el.textContent || "").trim().slice(0, 40),
        });
      }
    });

    const invisible = [];
    document.querySelectorAll("section, article, h1, h2, h3, main > div").forEach((el) => {
      if (parseFloat(getComputedStyle(el).opacity) < 0.5) {
        const cls = typeof el.className === "string" ? el.className : el.className.baseVal || "";
        invisible.push(`${el.tagName} .${cls.slice(0, 50)}`);
      }
    });

    const brokenImages = Array.from(document.images)
      .filter((img) => img.complete && img.naturalWidth === 0)
      .map((img) => img.currentSrc || img.src);

    const smallTargets = [];
    document.querySelectorAll("a[href], button, input, select, textarea").forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return;
      if (r.width < 24 || r.height < 24) {
        const cls = typeof el.className === "string" ? el.className : el.className.baseVal || "";
        smallTargets.push(`${el.tagName} ${Math.round(r.width)}x${Math.round(r.height)} .${cls.slice(0, 40)}`);
      }
    });

    return {
      scrollWidth: doc.scrollWidth,
      clientWidth: doc.clientWidth,
      pageHeight: document.body.scrollHeight,
      offenders: offenders.slice(0, 8),
      invisible: [...new Set(invisible)].slice(0, 8),
      brokenImages,
      smallTargets: [...new Set(smallTargets)].slice(0, 10),
    };
  });

  await page.screenshot({
    path: `${outDir}/${width}-full.png`,
    fullPage: true,
    animations: "disabled",
  });

  for (const selector of anchors) {
    try {
      const y = await page.evaluate(
        (sel) => {
          const el = document.querySelector(sel);
          return el ? el.getBoundingClientRect().top + window.scrollY : null;
        },
        selector
      );
      if (y === null) {
        consoleErrors.push(`anchor not found: ${selector}`);
        continue;
      }
      await page.evaluate((yy) => window.scrollTo(0, Math.max(0, yy - 24)), y);
      await page.waitForTimeout(700);
      const name = selector.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "");
      await page.screenshot({
        path: `${outDir}/${width}-${name}.png`,
        animations: "disabled",
      });
    } catch (e) {
      consoleErrors.push(`anchor ${selector}: ${e.message.split("\n")[0]}`);
    }
  }

  await context.close();

  return {
    width,
    overflow: {
      horizontal: metrics.scrollWidth > metrics.clientWidth,
      scrollWidth: metrics.scrollWidth,
      clientWidth: metrics.clientWidth,
      offenders: metrics.offenders,
    },
    invisible: metrics.invisible,
    brokenImages: metrics.brokenImages,
    smallTargets: metrics.smallTargets,
    console: [...new Set(consoleErrors)],
    pageErrors,
    http: [...new Set(httpFailures)].slice(0, 10),
    pageHeight: metrics.pageHeight,
  };
}

const browser = await chromium.launch();
const results = [];
for (const width of widths) {
  if (!jsonOnly) console.error(`checking ${width}px ...`);
  results.push(await verifyWidth(browser, width));
}
await browser.close();

const failures = [];
for (const r of results) {
  r.pageErrors.forEach((e) => failures.push(`${r.width}px pageerror: ${e}`));
  r.console.forEach((e) => failures.push(`${r.width}px console: ${e}`));
  if (r.overflow.horizontal) {
    const top = r.overflow.offenders[0];
    failures.push(
      `${r.width}px overflow: scrollWidth ${r.overflow.scrollWidth} > clientWidth ${r.overflow.clientWidth}` +
        (top ? ` — ${top.tag}.${top.cls} [${top.left},${top.right}]` : "")
    );
  }
  if (r.invisible.length) failures.push(`${r.width}px invisible: ${r.invisible.join(", ")}`);
  if (r.brokenImages.length) failures.push(`${r.width}px broken images: ${r.brokenImages.join(", ")}`);
  r.http.forEach((h) => failures.push(`${r.width}px http: ${h}`));
}

const report = { url, lang, widths, screenshots: outDir, results, failures, ok: failures.length === 0 };
writeFileSync(`${outDir}/report.json`, JSON.stringify(report, null, 2));

if (jsonOnly) {
  console.log(JSON.stringify(report, null, 2));
} else {
  console.log(`\n${report.ok ? "PASS" : "FAIL"} — ${results.length} viewports, ${failures.length} issue(s)`);
  console.log(`report: ${outDir}/report.json`);
  if (failures.length) failures.forEach((f) => console.log(` - ${f}`));
}

process.exit(report.ok ? 0 : 1);
