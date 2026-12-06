// Runs T1-T8 and the hostile inputs of report section 8 on the RUNNING page (npm run dev),
// through headless Edge and the Chrome DevTools Protocol: it types into the real inputs, reads
// what the page shows, and saves screenshots. Node 22+ (global WebSocket), no packages.
//   node scripts/page-cases.mjs [url] [edgePath] [evidenceDir]
import { spawn } from 'node:child_process';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const url = process.argv[2] ?? 'http://localhost:5192/';
const edge = process.argv[3] ?? 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const evidence = process.argv[4] ?? '../evidence';
const port = 9333;
const profile = mkdtempSync(join(tmpdir(), 'w12-edge-'));
const browser = spawn(edge, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`,
  '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let target;
for (let i = 0; i < 50 && !target; i++) {
  await sleep(200);
  try { target = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === 'page'); } catch { /* not up yet */ }
}
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r, { once: true }));
let id = 0;
const pending = new Map();
ws.addEventListener('message', (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
});
const send = (method, params = {}) => new Promise((resolve) => { const n = ++id; pending.set(n, resolve); ws.send(JSON.stringify({ id: n, method, params })); });
const js = async (expr) => (await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })).result.result.value;

async function viewport(width, height, mobile = false) {
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile });
}
async function shot(file) {
  const h = await js('Math.ceil(document.documentElement.scrollHeight)');
  const w = await js('document.documentElement.clientWidth');
  const r = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: 0, width: w, height: h, scale: 1 } });
  writeFileSync(join(evidence, file), Buffer.from(r.result.data, 'base64'));
}
// Types like a user: React reads the native value setter + an input event.
const fill = (sel, value) => js(`(() => { const el = document.querySelector(${JSON.stringify(sel)});
  const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
  set.call(el, ${JSON.stringify(value)}); el.dispatchEvent(new Event('input', { bubbles: true })); })()`);
const blocked = (yes) => js(`document.querySelectorAll('input[name=room-blocked]')[${yes ? 1 : 0}].click()`);
const read = () => js(`(() => { const s = document.querySelector('[role=status]');
  if (!s) return null;
  return { heading: s.querySelector('p').textContent, message: s.querySelectorAll('p')[1].textContent,
    isAvailable: s.querySelector('[data-testid=isAvailable]').textContent,
    reasonCode: s.querySelector('[data-testid=reasonCode]').textContent }; })()`);
const bookings = () => js(`[...document.querySelectorAll('ul.divide-y li')].map((li) => [...li.querySelectorAll('span')].map((s) => s.textContent.trim()).filter(Boolean).join(' ')).join(', ')`);

await send('Page.enable');
await viewport(1280, 900);
await send('Page.navigate', { url });
await sleep(2500);

const log = [`page: ${url}  run at ${new Date().toISOString()}`, `bookings before: ${await bookings()}`];
const cases = [
  ['T1', '11:30', '60', false], ['T2', '10:30', '60', false], ['T3', '11:30', '60', true],
  ['T4', '11:30', '0', false], ['T5', '11:30', '121', false], ['T6', '08:00', '30', false],
  ['T7', '13:00', '60', false],
  ['DAST-abc', '11:30', 'abc', false], ['DAST-minus5', '11:30', '-5', false], ['DAST-1.5', '11:30', '1.5', false],
  ['DAST-xss', '11:30', '<img src=x onerror=alert(1)>', false], ['DAST-start-xss', '<img src=x onerror=alert(1)>', '60', false],
];
for (const [name, start, dur, isBlocked] of cases) {
  await fill('#now-input', '09:00');
  await fill('#start-input', start);
  await fill('#duration-input', dur);
  await blocked(isBlocked);
  await sleep(150);
  const r = await read();
  log.push(`${name}: start=${start} durationMinutes=${dur} roomBlocked=${isBlocked ? 'yes' : 'no'} now=09:00 -> ` +
    (r ? `${r.heading} | isAvailable=${r.isAvailable} reasonCode=${r.reasonCode} message="${r.message}"` : 'no decision shown'));
  if (name === 'DAST-xss') {
    log.push(`  img elements injected into the page: ${await js('document.querySelectorAll("main img").length')}`);
    await shot('code-xss-input.png');
  }
}
log.push(`T8: bookings after T1-T7 and the hostile inputs: ${await bookings()}`);

// The evidence screenshots: T2 at desktop width, T1 at phone width.
await blocked(false);
await fill('#start-input', '10:30'); await fill('#duration-input', '60'); await sleep(150);
await shot('code-desktop.png');
await viewport(375, 812, true);
await fill('#start-input', '11:30'); await fill('#duration-input', '60'); await sleep(300);
log.push(`narrow 375px: horizontal overflow = ${await js('document.documentElement.scrollWidth > document.documentElement.clientWidth')}`);
await shot('code-narrow.png');

console.log(log.join('\n'));
writeFileSync(join(evidence, '..', 'app', 'scripts', 'page-cases-output.txt'), log.join('\n') + '\n');
ws.close();
browser.kill();
