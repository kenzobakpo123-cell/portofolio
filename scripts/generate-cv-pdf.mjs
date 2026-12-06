#!/usr/bin/env node
/**
 * Renders /cv to a one-page A4 PDF with headless Chrome.
 *
 *   npm run cv:pdf                       # expects next dev/start on :3000
 *   npm run cv:pdf -- --url http://localhost:3001/cv
 *   npm run cv:pdf -- --out public/cv/cv.pdf
 *
 * Set CHROME_PATH if Chrome is not in a standard location.
 */
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";

const args = process.argv.slice(2);
const value = (flag, fallback) => {
  const index = args.indexOf(flag);
  return index !== -1 && args[index + 1] ? args[index + 1] : fallback;
};

const url = value("--url", "http://localhost:3000/cv");
const out = resolve(value("--out", "public/cv/muhammad-noer-kafabik-cv.pdf"));

const candidates = [
  process.env.CHROME_PATH,
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/google-chrome-stable",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
].filter(Boolean);

const chrome = candidates.find((candidate) => existsSync(candidate));
if (!chrome) {
  console.error("Chrome not found. Set CHROME_PATH to the Chrome/Chromium executable.");
  process.exit(1);
}

mkdirSync(dirname(out), { recursive: true });
const profile = mkdtempSync(join(tmpdir(), "cv-pdf-"));

console.log(`Rendering ${url}`);
const run = spawnSync(
  chrome,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-sandbox",
    "--hide-scrollbars",
    "--no-pdf-header-footer",
    "--virtual-time-budget=6000",
    `--user-data-dir=${profile}`,
    `--print-to-pdf=${out}`,
    url,
  ],
  { stdio: "inherit" },
);

rmSync(profile, { recursive: true, force: true });

if (run.status !== 0 || !existsSync(out)) {
  console.error("PDF generation failed. Is the site running at", url, "?");
  process.exit(1);
}

const bytes = readFileSync(out);
const pages = Math.max(...[...bytes.toString("latin1").matchAll(/\/Count\s+(\d+)/g)].map((m) => Number(m[1])), 0);
const kb = Math.round(statSync(out).size / 1024);

console.log(`Wrote ${out} (${kb} KB, ${pages} page${pages === 1 ? "" : "s"})`);
if (pages !== 1) {
  console.error("Expected exactly one A4 page. Tighten the CV layout before shipping this PDF.");
  process.exit(1);
}
