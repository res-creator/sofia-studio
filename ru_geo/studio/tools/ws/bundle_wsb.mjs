// Low-disk variant of tools/ws/bundle_ws.mjs (builder B, ws ch.4–7): bundles src/ws/index.ts with an EMPTY publicDir (so nothing
// is copied), then hard-links every file of public/ into <outDir>/public. Needs ~no extra disk.
//   node tools/ws/bundle_wsb.mjs <outDir>
import { bundle } from "@remotion/bundler";
import path from "node:path";
import fs from "node:fs";
const outDir = path.resolve(process.argv[2]);
fs.rmSync(outDir, { recursive: true, force: true });
const empty = path.resolve("out/.empty_public"); fs.mkdirSync(empty, { recursive: true });
const serve = await bundle({ entryPoint: path.resolve("src/ws/index.ts"), publicDir: empty, outDir });
const pub = path.resolve("public"); let n = 0;
const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); const rel = path.relative(pub, p); const dst = path.join(serve, "public", rel);
  if (e.isDirectory()) { fs.mkdirSync(dst, { recursive: true }); walk(p); } else { try { fs.linkSync(p, dst); } catch { fs.symlinkSync(p, dst); } n++; } } };
fs.mkdirSync(path.join(serve, "public"), { recursive: true }); walk(pub);
console.log("bundle", serve, "linked", n);
