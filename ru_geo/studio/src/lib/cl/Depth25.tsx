// cl: 2.5D photo WITHOUT WebGL (lib/DepthPhoto renders BLACK headless — never use it). Read-only re-export of lib/as/Depth25.
// Prep: python3 -I tools/depth.py image <img> <depth.png> → python3 -I tools/cl/layers.py <img> <depth.png> public/img/cl/<name> [0.45,0.72]
//   <Depth25 name="img/cl/c1_stockholm" push={0.08} slide={36}> …overlay… </Depth25>   (≤ 6 s per shot)
export { Depth25 } from "../as/Depth25";
