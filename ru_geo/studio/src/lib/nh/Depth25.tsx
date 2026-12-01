// nh: 2.5D photo WITHOUT WebGL (lib/DepthPhoto renders BLACK in this headless Chromium). Read-only re-export of lib/as/Depth25.
// Prep: python3 -I tools/depth.py <img> <depth.png> (see tools/depth.py) → python3 -I tools/nh/layers.py <img> <depth.png> public/img/nh/<name> [0.45,0.72]
//   <Depth25 name="img/nh/c0_keys" push={0.08} slide={36}> …overlay pinned to the background layer… </Depth25>   (≤ 6 s per shot)
export { Depth25 } from "../as/Depth25";
