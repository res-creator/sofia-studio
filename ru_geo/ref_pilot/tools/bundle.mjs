// Shared (from agent C's fix): bundle the project ONCE into <outDir> and replace the copied public/ files with hard links to the originals
// (a normal bundle copies all of public/, ~0.9 GB, and every `remotion render` / stills run makes a new one in /tmp).
//   node tools/bundle_c.mjs <outDir>      -> then: npx remotion render <outDir> <comp> ...   or   SERVE_URL=<outDir> node tools/stills.mjs ...
import { bundle } from "@remotion/bundler";
import path from "node:path";
import fs from "node:fs";
const outDir = path.resolve(process.argv[2]);
fs.rmSync(outDir, { recursive: true, force: true });
const pub = path.resolve("public");
const serve = await bundle({ entryPoint: path.resolve("src/index.ts"), publicDir: pub, outDir });
let n = 0;
const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else {
  const rel = path.relative(path.join(serve, "public"), p); const src = path.join(pub, rel);
  if (fs.existsSync(src)) { fs.rmSync(p); try { fs.linkSync(src, p); } catch { fs.copyFileSync(src, p); } n++; } } } };
walk(path.join(serve, "public"));
console.log("bundle", serve, "linked", n);
