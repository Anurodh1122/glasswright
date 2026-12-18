// Browser test (needs WebGPU): node engine/tests/measured.mjs
// On flat grey 128 the recipe gives known values at a shape's centre:
// clear 32.2 + 0.9483 * 128 = 153.6; regular (side >= 110 pt) tone curve at 128 = 123.2.
// Regular on a 62 pt bar over the page (barLook 2): 134.3 by the small-shape curve.
import { spawn } from "node:child_process"; import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os"; import path from "node:path"; import { fileURLToPath, pathToFileURL } from "node:url";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms)), dir = mkdtempSync(path.join(tmpdir(), "gw-"));
const edge = spawn("C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  ["--headless=new", "--enable-unsafe-webgpu", "--disable-extensions", "--remote-debugging-port=0", `--user-data-dir=${dir}`, "--window-size=800,600", "about:blank"]);
let port; for (let i = 0; i < 100 && !port; i++) { await sleep(100); try { port = readFileSync(path.join(dir, "DevToolsActivePort"), "utf8").split("\n")[0]; } catch {} }
const page = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === "page");
const ws = new WebSocket(page.webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
let id = 0; const wait = new Map();
ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id) wait.get(d.id)?.(d.result); };
const send = (method, params = {}) => new Promise((r) => { wait.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
await send("Page.enable");
await send("Page.navigate", { url: pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), "measured.page.html")).href });
await sleep(4000);
const shot = (await send("Page.captureScreenshot")).data;
const got = (await send("Runtime.evaluate", { awaitPromise: true, returnByValue: true, expression: `(async () => {
  const i = new Image(); i.src = "data:image/png;base64,${shot}"; await i.decode();
  const c = Object.assign(document.createElement("canvas"), { width: i.width, height: i.height }).getContext("2d"); c.drawImage(i, 0, 0);
  const k = devicePixelRatio, at = (x, y) => c.getImageData(x * k, y * k, 1, 1).data[0];
  return [glass.capabilities.backend || "", at(140, 110), at(400, 110), at(270, 450), at(160, 331)];
})()` })).result.value;
edge.kill(); await sleep(500); try { rmSync(dir, { recursive: true, force: true }); } catch {}
const [, clear, regular, outside, bar] = got;
const ok = Math.abs(clear - 153.6) <= 2 && Math.abs(regular - 123.2) <= 2 && Math.abs(outside - 128) <= 1 && Math.abs(bar - 134.3) <= 3;
console.log(`${ok ? "PASS" : "FAIL"} clear ${clear} (153.6), regular ${regular} (123.2), outside ${outside} (128), bar over the page ${bar} (134.3)`);
process.exit(ok ? 0 : 1);
