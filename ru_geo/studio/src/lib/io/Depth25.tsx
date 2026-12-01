// io: 2.5D photo WITHOUT WebGL (lib/DepthPhoto renders BLACK headless — never use it). Read-only re-export of lib/as/Depth25.
// Prep: python3 -I tools/depth.py image <img> <depth.png> → python3 -I tools/io/layers.py <img> <depth.png> public/img/io/<name> [0.45,0.72]
//   <Depth25 name="img/io/c4_radio" push={0.08} slide={36}> …overlay… </Depth25>   (≤ 6 s per shot)
export { Depth25 } from "../as/Depth25";
