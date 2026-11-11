/**
 * Lighthouse mobile audit of the static export (`out/`).
 *
 * Serves `out/`, audits it with Playwright's Chromium (no system Chrome
 * needed), writes `lighthouse/report.html` + `report.json`, and exits non-zero
 * if any category scores below the SPEC budget (95).
 *
 * Usage: `npm run lighthouse` (builds first).
 */
import { spawn } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';

import { chromium } from '@playwright/test';
import * as chromeLauncher from 'chrome-launcher';
import lighthouse from 'lighthouse';

const PORT = 4320;
const URL = `http://localhost:${PORT}/`;
const BUDGET = 0.95;
const OUT_DIR = 'lighthouse';

async function waitForServer(url, timeoutMs = 15_000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      if ((await fetch(url)).ok) return;
    } catch {
      // Not listening yet.
    }
    await new Promise((resolve) => setTimeout(resolve, 200));
  }
  throw new Error(`Server at ${url} did not start`);
}

const server = spawn('npx', ['serve', 'out', '-l', String(PORT)], {
  stdio: 'ignore',
});
let chrome;

try {
  await waitForServer(URL);
  chrome = await chromeLauncher.launch({
    chromePath: chromium.executablePath(),
    chromeFlags: ['--headless=new'],
  });

  // Default config = mobile emulation with simulated throttling.
  const result = await lighthouse(URL, {
    port: chrome.port,
    output: ['html', 'json'],
    logLevel: 'error',
  });
  if (!result) throw new Error('Lighthouse returned no result');

  const [html, json] = result.report;
  await mkdir(OUT_DIR, { recursive: true });
  await writeFile(`${OUT_DIR}/report.html`, html);
  await writeFile(`${OUT_DIR}/report.json`, json);

  const failing = [];
  for (const { title, score } of Object.values(result.lhr.categories)) {
    const value = Math.round((score ?? 0) * 100);
    console.log(`${value >= BUDGET * 100 ? '✓' : '✗'} ${title}: ${value}`);
    if ((score ?? 0) < BUDGET) failing.push(title);
  }
  console.log(`Report: ${OUT_DIR}/report.html`);

  if (failing.length) {
    console.error(`Below ${BUDGET * 100}: ${failing.join(', ')}`);
    process.exitCode = 1;
  }
} finally {
  await chrome?.kill();
  server.kill();
}
