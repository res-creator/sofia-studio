// Low-disk variant of bundle_hg.mjs: bundles with an EMPTY public dir (no 1.9 GB copy), then hard-links every file of public/
// into <outDir>/public.   node tools/hg/bundle_hg_lowdisk.mjs <outDir>
import { bundle } from "@remotion/bundler";
import path from "node:path";
import fs from "node:fs";
import os from "node:os";
const outDir = path.resolve(process.argv[2]);
fs.rmSync(outDir, { recursive: true, force: true });
const empty = fs.mkdtempSync(path.join(os.tmpdir(), "hgpub-"));
const pub = path.resolve("public");
const serve = await bundle({ entryPoint: path.resolve("src/hg/index.ts"), publicDir: empty, outDir });
fs.rmSync(empty, { recursive: true, force: true });
let n = 0;
const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); const rel = path.relative(pub, p);
  const dst = path.join(serve, "public", rel);
  if (e.isDirectory()) { fs.mkdirSync(dst, { recursive: true }); walk(p); } else { fs.rmSync(dst, { force: true }); fs.linkSync(p, dst); n++; } } };
fs.mkdirSync(path.join(serve, "public"), { recursive: true }); walk(pub);
console.log("bundle", serve, "linked", n);
