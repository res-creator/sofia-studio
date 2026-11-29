// Agent C copy of stills.mjs: same, but removes its webpack bundle from /tmp on exit (bundles are ~0.8 GB each) and keeps going after a bad frame.
// Look-dev stills without re-bundling for every frame:
//   node tools/stills.mjs <outdir> <compId>:<frame>[,<frame>...] ...
// Uses the same browser / GL settings as remotion.config.ts.
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";
import fs from "node:fs";

const [outDir, ...specs] = process.argv.slice(2);
fs.mkdirSync(outDir, { recursive: true });
const browserExecutable = process.env.REMOTION_BROWSER ?? "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell";
const serveUrl = process.env.SERVE_URL ?? await bundle({ entryPoint: path.resolve("src/index.ts"), publicDir: path.resolve("public") });
if (!process.env.SERVE_URL) process.on("exit", () => { try { fs.rmSync(serveUrl, { recursive: true, force: true }); } catch {} });
const chromiumOptions = { gl: "swangle" };
try {
for (const spec of specs) {
  const [id, frames] = spec.split(":");
  const composition = await selectComposition({ serveUrl, id, browserExecutable, chromiumOptions });
  for (const fr of frames.split(",")) {
    const t0 = Date.now();
    try { await renderStill({ composition, serveUrl, frame: Number(fr), output: path.join(outDir, `${id}_${fr}.jpg`), imageFormat: "jpeg", jpegQuality: 90, browserExecutable, chromiumOptions, timeoutInMilliseconds: 240000 }); } catch (e) { console.error("STILL ERROR", id, fr, e.message.slice(0, 200)); continue; }
    console.log(`${id}:${fr} ${((Date.now() - t0) / 1000).toFixed(1)}s`);
  }
}
} catch (e) { console.error("STILL ERROR", e.message); }
