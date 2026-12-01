// pn: 2.5D photo WITHOUT WebGL (lib/DepthPhoto renders BLACK in this headless Chromium — never use it). Read-only re-export of lib/as/Depth25.
// Prep: python3 -I tools/depth.py image <img> <depth.png> → python3 -I tools/pn/layers.py <img> <depth.png> public/img/pn/<name> [0.45,0.72]
//   <Depth25 name="img/pn/c3_metro" push={0.08} slide={36}> …overlay… </Depth25>   (≤ 6 s per shot)
export { Depth25 } from "../as/Depth25";
