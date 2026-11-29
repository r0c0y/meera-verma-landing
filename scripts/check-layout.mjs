#!/usr/bin/env node
/**
 * Responsive layout check in real Google Chrome (headless), driven over the
 * DevTools protocol with Node's built-in WebSocket. No Playwright or Puppeteer.
 *
 * For each QA width it emulates a true device viewport, loads the page and:
 *   - compares document scrollWidth with clientWidth (horizontal overflow),
 *   - lists any element whose right edge passes the viewport,
 *   - saves a full-page screenshot to qa/screenshots/<width>.png,
 *   - below 1024px, opens the mobile menu, re-checks overflow and saves <width>-menu.png.
 * It also writes the rendered DOM to qa/rendered.html for the W3C validator.
 *
 * Usage: npm run preview, then  npm run check:layout [-- --url=http://127.0.0.1:4173/]
 * Exits 1 if any width overflows.
 */
import { spawn } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const WIDTHS = [320, 375, 390, 768, 1440];
const DESKTOP_NAV_MIN = 1024;
const args = Object.fromEntries(
  process.argv.slice(2).map((arg) => arg.replace(/^--/, '').split('=')),
);
const url = args.url ?? 'http://127.0.0.1:4173/';
const outDir = args.out ?? 'qa';
const chromePath =
  process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

mkdirSync(join(outDir, 'screenshots'), { recursive: true });
const profileDir = mkdtempSync(join(tmpdir(), 'layout-check-'));
const removeProfile = () =>
  rmSync(profileDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });

/** Starts headless Chrome and resolves with its DevTools WebSocket URL. */
function launchChrome() {
  const chrome = spawn(chromePath, [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--no-first-run',
    '--remote-debugging-port=0',
    `--user-data-dir=${profileDir}`,
    'about:blank',
  ]);
  const ready = new Promise((resolve, reject) => {
    let log = '';
    chrome.stderr.on('data', (chunk) => {
      log += chunk;
      const match = log.match(/DevTools listening on (ws:\/\/\S+)/);
      if (match) resolve(match[1]);
    });
    chrome.on('exit', (code) => reject(new Error(`Chrome exited early (${code}):\n${log}`)));
  });
  return { chrome, ready };
}

/** Minimal DevTools protocol client over one browser WebSocket. */
function connect(wsUrl) {
  const socket = new WebSocket(wsUrl);
  let nextId = 0;
  const pending = new Map();
  const listeners = [];
  socket.addEventListener('message', ({ data }) => {
    const message = JSON.parse(data);
    if (message.id && pending.has(message.id)) {
      const { resolve, reject } = pending.get(message.id);
      pending.delete(message.id);
      message.error ? reject(new Error(message.error.message)) : resolve(message.result);
    } else if (message.method) {
      listeners.forEach((listener) => listener(message));
    }
  });
  const send = (method, params = {}, sessionId) =>
    new Promise((resolve, reject) => {
      const id = ++nextId;
      pending.set(id, { resolve, reject });
      socket.send(JSON.stringify({ id, method, params, sessionId }));
    });
  const once = (method, sessionId) =>
    new Promise((resolve) => {
      const listener = (message) => {
        if (message.method === method && message.sessionId === sessionId) {
          listeners.splice(listeners.indexOf(listener), 1);
          resolve(message.params);
        }
      };
      listeners.push(listener);
    });
  const opened = new Promise((resolve, reject) => {
    socket.addEventListener('open', resolve);
    socket.addEventListener('error', reject);
  });
  return { opened, send, once, close: () => socket.close() };
}

// Runs in the page: overflow numbers plus the first few elements that stick out.
const MEASURE = `(() => {
  const root = document.documentElement;
  const limit = root.clientWidth + 0.5;
  const offenders = [...document.querySelectorAll('body *')]
    .filter((el) => el.getBoundingClientRect().right > limit)
    .slice(0, 5)
    .map((el) => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') +
      (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\\s+/).slice(0, 3).join('.') : ''));
  return JSON.stringify({ scrollWidth: root.scrollWidth, clientWidth: root.clientWidth, offenders });
})()`;

async function main() {
  const { chrome, ready } = launchChrome();
  const cdp = connect(await ready);
  await cdp.opened;

  const { targetId } = await cdp.send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await cdp.send('Target.attachToTarget', { targetId, flatten: true });
  const page = (method, params) => cdp.send(method, params, sessionId);
  await page('Page.enable');
  await page('Runtime.enable');

  const evaluate = async (expression) =>
    (await page('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })).result
      .value;
  const settle = () =>
    evaluate(
      'document.fonts.ready.then(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))))',
    );
  const screenshot = async (file, fullPage) => {
    const { cssContentSize } = await page('Page.getLayoutMetrics');
    const { data } = await page('Page.captureScreenshot', {
      format: 'png',
      captureBeyondViewport: fullPage,
      ...(fullPage && {
        clip: { x: 0, y: 0, width: cssContentSize.width, height: cssContentSize.height, scale: 1 },
      }),
    });
    writeFileSync(join(outDir, 'screenshots', file), Buffer.from(data, 'base64'));
  };

  const results = [];
  for (const width of WIDTHS) {
    await page('Emulation.setDeviceMetricsOverride', {
      width,
      height: 900,
      deviceScaleFactor: 1,
      mobile: width < 768,
    });
    const loaded = cdp.once('Page.loadEventFired', sessionId);
    await page('Page.navigate', { url });
    await loaded;
    await settle();

    const metrics = JSON.parse(await evaluate(MEASURE));
    await screenshot(`${width}.png`, true);
    const row = { width, ...metrics, overflow: metrics.scrollWidth - metrics.clientWidth };

    if (width < DESKTOP_NAV_MIN) {
      await evaluate(`document.querySelector('[aria-controls="primary-navigation"]').click()`);
      await settle();
      const menu = JSON.parse(await evaluate(MEASURE));
      const expanded = await evaluate(
        `document.querySelector('[aria-controls="primary-navigation"]').getAttribute('aria-expanded')`,
      );
      await screenshot(`${width}-menu.png`, false);
      row.menuOverflow = menu.scrollWidth - menu.clientWidth;
      row.menuExpanded = expanded;
    }
    results.push(row);
  }

  const html = await evaluate(`'<!DOCTYPE html>\\n' + document.documentElement.outerHTML`);
  writeFileSync(join(outDir, 'rendered.html'), html);

  cdp.close();
  const exited = new Promise((resolve) => chrome.once('exit', resolve));
  chrome.kill();
  await exited;
  removeProfile();

  console.table(
    results.map(({ width, clientWidth, scrollWidth, overflow, menuOverflow, menuExpanded }) => ({
      width,
      clientWidth,
      scrollWidth,
      overflow,
      menuOverflow: menuOverflow ?? '-',
      menuExpanded: menuExpanded ?? '-',
    })),
  );
  // A page that ignores the requested width (e.g. no viewport meta) would hide overflow,
  // and a menu that did not open would leave the menu check meaningless: both fail.
  const failures = results.filter(
    (r) =>
      r.overflow > 0 ||
      r.menuOverflow > 0 ||
      r.clientWidth !== r.width ||
      (r.width < DESKTOP_NAV_MIN && r.menuExpanded !== 'true'),
  );
  for (const f of failures) {
    console.error(
      `FAIL at ${f.width}px: viewport ${f.clientWidth}px, overflow ${f.overflow}px, ` +
        `menu expanded ${f.menuExpanded ?? '-'}, offenders:`,
      f.offenders,
    );
  }
  console.log(
    `Screenshots: ${join(outDir, 'screenshots')}  Rendered DOM: ${join(outDir, 'rendered.html')}`,
  );
  process.exit(failures.length ? 1 : 0);
}

main().catch((error) => {
  console.error(error);
  removeProfile();
  process.exit(1);
});
