// Bundle src/hg with an EMPTY publicDir, then hard-link the real public/ into it (no 1.6 GB copy). Run from the studio dir.
import { bundle } from "@remotion/bundler";
import path from "node:path";
import fs from "node:fs";
import { execFileSync } from "node:child_process";
const outDir = path.resolve(process.argv[2]); const empty = process.argv[3];
fs.rmSync(outDir, { recursive: true, force: true });
const serve = await bundle({ entryPoint: path.resolve("src/hg/index.ts"), publicDir: empty, outDir });
fs.mkdirSync(path.join(serve, "public"), { recursive: true });
execFileSync("cp", ["-al", path.resolve("public") + "/.", path.join(serve, "public")]);
console.log("bundle", serve);
