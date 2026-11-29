// Chapter 6 copy of stills.mjs that bundles only src/chapters/c6_limit/entry.tsx (isolated from other chapters mid-edit).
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
const serveUrl = await bundle({ entryPoint: path.resolve("src/chapters/c6_limit/entry.tsx"), publicDir: path.resolve("public") });
const chromiumOptions = { gl: "swangle" };
for (const spec of specs) {
  const [id, frames] = spec.split(":");
  const composition = await selectComposition({ serveUrl, id, browserExecutable, chromiumOptions });
  for (const fr of frames.split(",")) {
    const t0 = Date.now();
    await renderStill({ composition, serveUrl, frame: Number(fr), output: path.join(outDir, `${id}_${fr}.jpg`), imageFormat: "jpeg", jpegQuality: 90, browserExecutable, chromiumOptions, timeoutInMilliseconds: 240000 });
    console.log(`${id}:${fr} ${((Date.now() - t0) / 1000).toFixed(1)}s`);
  }
}
