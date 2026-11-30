// Low-disk variant of tools/ws/bundle_ws.mjs (editor pass, winter_sun): bundles src/ws with an EMPTY public dir (nothing copied),
// then hard-links every file of public/ into <outDir>/public (needs ~no extra disk, unlike the copy-then-link of bundle_ws.mjs).
//   node tools/ws/bundle_ws_lowdisk.mjs <outDir>
import { bundle } from "@remotion/bundler";
import path from "node:path";
import fs from "node:fs";
import { execFileSync } from "node:child_process";
const outDir = path.resolve(process.argv[2]);
fs.rmSync(outDir, { recursive: true, force: true });
const empty = path.resolve(outDir + "_emptypub"); fs.mkdirSync(empty, { recursive: true });
const serve = await bundle({ entryPoint: path.resolve("src/ws/index.ts"), publicDir: empty, outDir });
fs.rmSync(empty, { recursive: true, force: true });
fs.rmSync(path.join(serve, "public"), { recursive: true, force: true });
execFileSync("cp", ["-al", path.resolve("public"), path.join(serve, "public")]);
console.log("bundle", serve, "public hard-linked");
