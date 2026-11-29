import { Config } from "@remotion/cli/config";

// Headless Chromium preinstalled in this environment (Remotion's own download is blocked here).
// Override with REMOTION_BROWSER=/path/to/chrome if you render elsewhere.
const browser = process.env.REMOTION_BROWSER ??
  "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell";
Config.setBrowserExecutable(browser);
Config.setChromiumOpenGlRenderer("swangle"); // software WebGL (SwiftShader); use "angle" on a GPU machine
Config.setVideoImageFormat("jpeg");
Config.setJpegQuality(92);
Config.setConcurrency(Number(process.env.CONC ?? 3));
Config.setOverwriteOutput(true);
Config.setDelayRenderTimeoutInMilliseconds(120000);
