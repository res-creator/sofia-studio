// Look-dev stills without re-bundling for every frame:
//   node tools/stills.mjs <outdir> <compId>:<frame>[,<frame>...] ...
// Uses the same browser / GL settings as remotion.config.ts. SERVE_URL=<dir from tools/bundle.mjs> reuses a bundle;
// otherwise a temporary bundle is made with public/ hard-linked and deleted at the end (no 0.9 GB copies left in /tmp).
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";
import fs from "node:fs";

const [outDir, ...specs] = process.argv.slice(2);
fs.mkdirSync(outDir, { recursive: true });
const browserExecutable = process.env.REMOTION_BROWSER ?? "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell";
import { execFileSync } from "node:child_process";
const own = !process.env.SERVE_URL;
const serveUrl = own ? path.resolve(`out/.stills_bundle_${process.pid}`) : process.env.SERVE_URL;
if (own) execFileSync("node", ["tools/bundle.mjs", serveUrl], { stdio: "inherit" });
const chromiumOptions = { gl: "swangle" };
for (const spec of specs) {
  const [id, frames] = spec.split(":");
  const composition = await selectComposition({ serveUrl, id, browserExecutable, chromiumOptions });
  for (const fr of frames.split(",")) {
    const t0 = Date.now();
    await renderStill({ composition, serveUrl, frame: Number(fr), output: path.join(outDir, `${id}_${fr}.jpg`), imageFormat: "jpeg", jpegQuality: 90, browserExecutable, chromiumOptions, timeoutInMilliseconds: 240000, onBrowserLog: (l) => { if (l.type === "error" || l.type === "warning") console.log("[browser]", l.type, l.text.slice(0, 300)); } });
    console.log(`${id}:${fr} ${((Date.now() - t0) / 1000).toFixed(1)}s`);
  }
}
if (own) fs.rmSync(serveUrl, { recursive: true, force: true });
