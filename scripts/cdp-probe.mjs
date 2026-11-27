/**
 * Temporary debug probe — emulates phone viewports via CDP, dumps the
 * navbar toggle layout state, and captures a screenshot per width.
 * Usage: node scripts/cdp-probe.mjs
 * Requires Edge/Chrome running with --remote-debugging-port=9222.
 */
import { writeFileSync } from "node:fs";

const widths = [393, 360, 412];
const list = await (await fetch("http://127.0.0.1:9222/json")).json();
const page = list.find((t) => t.type === "page");
if (!page) throw new Error("no page target");
const ws = new WebSocket(page.webSocketDebuggerUrl);

let msgId = 0;
const pending = new Map();
const send = (method, params = {}) =>
  new Promise((resolve) => {
    const id = ++msgId;
    pending.set(id, resolve);
    ws.send(JSON.stringify({ id, method, params }));
  });

ws.onmessage = (event) => {
  const msg = JSON.parse(event.data);
  if (msg.id && pending.has(msg.id)) {
    pending.get(msg.id)(msg.result);
    pending.delete(msg.id);
  }
};
await new Promise((resolve) => (ws.onopen = resolve));
await send("Page.enable");

for (const width of widths) {
  await send("Emulation.setDeviceMetricsOverride", {
    width,
    height: 852,
    deviceScaleFactor: 2,
    mobile: true,
  });
  await send("Page.navigate", { url: "http://localhost:3000/" });
  await new Promise((r) => setTimeout(r, 6000));

  const expression = `(() => {
    const btn = document.querySelector('[aria-label="Open menu"]');
    const pill = document.querySelector('header .relative.z-50');
    if (!btn || !pill) return JSON.stringify({ error: "missing", btn: !!btn });
    const r = btn.getBoundingClientRect();
    const p = pill.getBoundingClientRect();
    return JSON.stringify({
      innerWidth: window.innerWidth,
      toggle: { x: Math.round(r.x), right: Math.round(r.right), y: Math.round(r.y), display: getComputedStyle(btn).display },
      pillRight: Math.round(p.right),
      insidePill: r.right <= p.right,
    });
  })()`;
  const res = await send("Runtime.evaluate", { expression, returnByValue: true });
  console.log(`── ${width}px ──`, res.result?.value);

  const shot = await send("Page.captureScreenshot", { format: "png" });
  writeFileSync(`.screens/cdp-${width}.png`, Buffer.from(shot.data, "base64"));
  console.log(`   screenshot → .screens/cdp-${width}.png`);
}

ws.close();
process.exit(0);
