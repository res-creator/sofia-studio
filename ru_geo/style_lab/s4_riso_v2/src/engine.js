// PRINT ENGINE — every surface in the film is a printed sheet.
// A sheet = a density canvas (R = Blue ink, G = Yellow, B = Fluorescent Pink, A = paper mask) + a mesh in a 3D table scene.
// The halftone is computed in the fragment shader, in the sheet's own space (px) or on the sphere (lon/lat) for the
// rubber map, so dots stay crisp at any zoom and stretch with the material.
window.ENG = (() => {
const VS = `#version 300 es
in vec3 aPos; in vec2 aUV; in vec2 aGeo; in float aShade;
uniform mat4 uVP; uniform mat4 uV; uniform int uShadow; uniform vec3 uL; uniform float uZs;
out vec2 vUV; out vec2 vGeo; out float vShade; out float vDepth; out vec3 vW;
void main(){
  vec3 p = aPos;
  if (uShadow == 1) { p.xy += uL.xy * (p.z - uZs) / -uL.z; p.z = uZs + 0.003; }
  vUV = aUV; vGeo = aGeo; vShade = aShade; vW = p;
  vDepth = -(uV * vec4(p, 1.)).z;
  gl_Position = uVP * vec4(p, 1.);
}`;
const FS = `#version 300 es
precision highp float; precision highp int;
uniform sampler2D uTex; uniform sampler2D uTexB; uniform int uTwo;
uniform vec2 uSize; uniform float uPer; uniform vec2 uOff[3]; uniform float uAng[3];
uniform vec3 uInk[3]; uniform vec3 uPaper; uniform int uMode; uniform int uGeo; uniform float uGeoPer;
uniform float uFocus; uniform float uDof; uniform float uSeed; uniform float uShadowA; uniform float uAlpha; uniform float uBlurAdd;
uniform vec3 uPool; uniform int uShadow; uniform float uSheet; uniform int uGrat;
in vec2 vUV; in vec2 vGeo; in float vShade; in float vDepth; in vec3 vW;
out vec4 o;
float h(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
mat2 R(float a){ float c=cos(a), s=sin(a); return mat2(c,-s,s,c); }
void main(){
  float blur = clamp(abs(vDepth - uFocus) * uDof, 0., 5.) + uBlurAdd;
  bool back = (uTwo == 1) && !gl_FrontFacing;
  vec2 uv = back ? vec2(1. - vUV.x, vUV.y) : vUV;
  if (uShadow == 1) {
    float a = (back ? texture(uTexB, uv, 3.5 + blur) : texture(uTex, uv, 3.5 + blur)).a;
    o = vec4(0., 0., 0., a * uShadowA); return;
  }
  vec4 base = back ? texture(uTexB, uv, blur) : texture(uTex, uv, blur);
  float alpha = base.a * uAlpha;
  if (alpha < 0.003) discard;
  vec2 px = uv * uSize;
  vec3 col = uMode == 1 ? vec3(1.) : uPaper;
  float gline = 0.;
  if (uGrat == 1) {   // graticule printed with a constant line width, every 15 degrees
    vec2 dg = vGeo * 57.29578;
    float dm = abs(fract(dg.x / 15. + .5) - .5) * 15., dpp = abs(fract(dg.y / 15. + .5) - .5) * 15.;
    vec2 wd = max(fwidth(dg), vec2(1e-4));
    gline = max(1. - smoothstep(.55, 1.25, dm / wd.x), 1. - smoothstep(.55, 1.25, dpp / wd.y)) * step(abs(dg.y), 80.);
  }
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    vec2 q = uv + uOff[i] / uSize;
    vec4 s = back ? texture(uTexB, q, blur) : texture(uTex, q, blur);
    float d = i == 0 ? max(s.r, gline) : (i == 1 ? s.g : s.b);
    float spot;
    vec2 gp;
    if (uGeo == 1) {
      // halftone on the sphere: rows of constant latitude, dots spaced by true distance (round on the globe)
      float row = floor(vGeo.y / uGeoPer + .5);
      float fy = vGeo.y / uGeoPer - row;
      float fx = vGeo.x * cos(row * uGeoPer) / uGeoPer + fi * .33 + mod(row, 2.) * .5;
      // round dots: spot falls with distance from the dot centre; area of the dot = density
      float dist = length(vec2(fract(fx) - .5, fy));
      spot = 1. - dist * 1.1284;            // = 1 - dist/sqrt(1/pi): spot > 1-d  <=>  pi*dist^2 < d
      gp = vec2(fx, fy) * 9.;
    } else {
      vec2 r = R(uAng[i]) * px / uPer;
      spot = .5 + .25 * (cos(6.28318 * r.x) + cos(6.28318 * r.y));
      gp = px;
    }
    float g = (h(gp * 1.37 + vec2(fi * 17.1, uSeed)) - .5) * .14 + (n(gp * .35 + fi * 40.) - .5) * .10;
    float w = fwidth(spot) * .9 + .015 + blur * .16;
    float th = 1. - d;
    float cov = smoothstep(th - w, th + w, spot + g * .6) * smoothstep(.01, .05, d);
    cov = mix(cov, 1., smoothstep(.84, .95, d));
    float ph = n(gp * .55 + vec2(fi * 91., uSheet * 13.));
    cov *= 1. - .5 * smoothstep(.91, .97, ph) * smoothstep(.85, 1., d) * step(blur, 1.5);
    float blot = n(px * .004 + vec2(fi * 3.3, uSheet * 5.1)) * .6 + n(px * .011 + fi) * .4;
    float k = .84 + .12 * blot + (h(gp + uSeed * 3.1 + fi) - .5) * .08;
    col *= mix(vec3(1.), uInk[i], clamp(cov * k, 0., 1.));
  }
  if (uMode == 1) { o = vec4(mix(vec3(1.), col, alpha), 1.); return; }
  col *= 1. + (n(px * vec2(.22, .6) + 3.) - .5) * .04 + (h(px * .71 + 11.) - .5) * .02;
  // one soft pool of light over the table
  float pool = 1. - uPool.z * pow(clamp(length(vW.xy - uPool.xy) / 70., 0., 1.4), 2.);
  col *= vShade * pool;
  o = vec4(col * alpha, alpha);
}`;
let gl, prog, U = {}, buf = {};
const INKS = ['#0078BF', '#FFE800', '#FF48B0'];
const hex = (s) => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16) / 255);
function init(canvas) {
  gl = canvas.getContext('webgl2', { preserveDrawingBuffer: true, antialias: true, premultipliedAlpha: false, alpha: false });
  const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; };
  prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
  gl.useProgram(prog);
  for (const k of ['aPos', 'aUV', 'aGeo', 'aShade']) { buf[k] = gl.createBuffer(); U[k] = gl.getAttribLocation(prog, k); }
  buf.idx = gl.createBuffer();
  const n = gl.getProgramParameter(prog, gl.ACTIVE_UNIFORMS);
  for (let i = 0; i < n; i++) { const nm = gl.getActiveUniform(prog, i).name.replace('[0]', ''); U[nm] = gl.getUniformLocation(prog, nm); }
  gl.uniform1i(U.uTex, 0); gl.uniform1i(U.uTexB, 1);
  gl.uniform3fv(U.uInk, INKS.map(hex).flat());
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
  gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL);
  gl.enable(gl.BLEND);
}
// ---- textures from canvases ----
function tex(canvas, t) {
  t = t || gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, canvas);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  t.w = canvas.width; t.h = canvas.height;
  return t;
}
// ---- maths ----
const V = {
  sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  norm: (a) => { const l = Math.hypot(...a) || 1; return a.map(x => x / l); }, dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
};
function lookAt(e, t, up) {
  const z = V.norm(V.sub(e, t)), x = V.norm(V.cross(up, z)), y = V.cross(z, x);
  return [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -V.dot(x, e), -V.dot(y, e), -V.dot(z, e), 1];
}
function persp(fovy, asp, n, f) {
  const t = 1 / Math.tan(fovy / 2);
  return [t / asp, 0, 0, 0, 0, t, 0, 0, 0, 0, (f + n) / (n - f), -1, 0, 0, 2 * f * n / (n - f), 0];
}
function mul(a, b) { const o = new Array(16).fill(0); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) for (let k = 0; k < 4; k++) o[j * 4 + i] += a[k * 4 + i] * b[j * 4 + k]; return o; }
// ---- meshes ----
// grid(nx, ny, f) where f(u, v) -> {p:[x,y,z], uv:[u,v], geo:[lon,lat]} ; shade from normals vs light
function grid(nx, ny, f, light = [-0.35, 0.45, 1]) {
  const N = nx * ny, pos = new Float32Array(N * 3), uv = new Float32Array(N * 2), geo = new Float32Array(N * 2), sh = new Float32Array(N);
  const L = V.norm(light);
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const k = j * nx + i, r = f(i / (nx - 1), j / (ny - 1));
    pos.set(r.p, k * 3); uv.set(r.uv, k * 2); geo.set(r.geo || [0, 0], k * 2);
  }
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const k = j * nx + i, P = (a) => [pos[a * 3], pos[a * 3 + 1], pos[a * 3 + 2]];
    const a = P(j * nx + Math.max(0, i - 1)), b = P(j * nx + Math.min(nx - 1, i + 1));
    const c = P(Math.max(0, j - 1) * nx + i), d = P(Math.min(ny - 1, j + 1) * nx + i);
    let nn = V.norm(V.cross(V.sub(b, a), V.sub(d, c)));
    if (nn[2] < 0) nn = nn.map(x => -x);
    sh[k] = 0.80 + 0.20 * Math.max(0, Math.abs(V.dot(nn, L)));
  }
  let idx = grid.cache[nx + 'x' + ny];
  if (!idx) {
    idx = new Uint32Array((nx - 1) * (ny - 1) * 6); let m = 0;
    for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) { const a = j * nx + i, b = a + 1, c = a + nx, d = c + 1; idx.set([a, b, d, a, d, c], m); m += 6; }
    grid.cache[nx + 'x' + ny] = idx;
  }
  return { pos, uv, geo, sh, idx };
}
grid.cache = {};
// flat rectangle sheet: centre (x,y), size (w,h) cm, rotation rad, height z, optional uv rect
function quad(x, y, w, h, rot = 0, z = 0, flatShade = 1) {
  const c = Math.cos(rot), s = Math.sin(rot);
  return grid(2, 2, (u, v) => { const dx = (u - .5) * w, dy = (.5 - v) * h; return { p: [x + dx * c - dy * s, y + dx * s + dy * c, z], uv: [u, v] }; });
}
// ---- frame state ----
let VP, VIEW, CAM;
function camera(eye, target, up, fovDeg, focus, dof) {
  VIEW = lookAt(eye, target, up); VP = mul(persp(fovDeg * Math.PI / 180, 1920 / 1080, 2, 600), VIEW);
  CAM = { eye, target, focus: focus ?? Math.hypot(...V.sub(eye, target)), dof: dof ?? 0 };
  gl.uniformMatrix4fv(U.uVP, false, VP); gl.uniformMatrix4fv(U.uV, false, VIEW);
  gl.uniform1f(U.uFocus, CAM.focus); gl.uniform1f(U.uDof, CAM.dof);
}
function project(p) { // world -> screen px (for checks)
  const v = [0, 1, 2, 3].map(i => VP[i] * p[0] + VP[4 + i] * p[1] + VP[8 + i] * p[2] + VP[12 + i]);
  return [(v[0] / v[3] * .5 + .5) * 1920, (1 - (v[1] / v[3] * .5 + .5)) * 1080];
}
function begin(seed, pool = [5, 0, 0.16]) {
  gl.viewport(0, 0, 1920, 1080); gl.disable(gl.SCISSOR_TEST);
  gl.clearColor(0.11, 0.22, 0.24, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  gl.uniform1f(U.uSeed, seed); gl.uniform3fv(U.uPool, pool);
}
function bindMesh(m) {
  const up = (k, data, size) => { gl.bindBuffer(gl.ARRAY_BUFFER, buf[k]); gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(U[k]); gl.vertexAttribPointer(U[k], size, gl.FLOAT, false, 0, 0); };
  up('aPos', m.pos, 3); up('aUV', m.uv, 2); up('aGeo', m.geo, 2); up('aShade', m.sh, 1);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, buf.idx); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, m.idx, gl.DYNAMIC_DRAW);
}
// draw a printed sheet. o: {tex, texB, paper, per, ang, off, mode:'normal'|'multiply', geo:false|period, alpha, shadow:{zs, a}, blurAdd, sheet}
const L = [0.28, -0.42, -1];
function draw(m, o) {
  bindMesh(m);
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, o.tex);
  gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, o.texB || o.tex);
  gl.uniform1i(U.uTwo, o.texB ? 1 : 0);
  gl.uniform2f(U.uSize, o.tex.w, o.tex.h);
  gl.uniform1f(U.uPer, o.per || 7); gl.uniform1fv(U.uAng, (o.ang || [15, 0, 75]).map(a => a * Math.PI / 180));
  gl.uniform2fv(U.uOff, (o.off || [[0, 0], [1.6, -1.1], [-1.2, 1.5]]).flat());
  gl.uniform3fv(U.uPaper, hex(o.paper || '#F3EDE1'));
  gl.uniform1i(U.uGeo, o.geo ? 1 : 0); gl.uniform1i(U.uGrat, o.grat ? 1 : 0); gl.uniform1f(U.uGeoPer, o.geo || 0.03);
  gl.uniform1f(U.uAlpha, o.alpha ?? 1); gl.uniform1f(U.uBlurAdd, o.blurAdd || 0); gl.uniform1f(U.uSheet, o.sheet || 0.37);
  gl.uniform3fv(U.uL, L);
  if (o.shadow) {
    gl.uniform1i(U.uShadow, 1); gl.uniform1f(U.uZs, o.shadow.zs); gl.uniform1f(U.uShadowA, o.shadow.a ?? 0.3);
    gl.depthMask(false); gl.disable(gl.CULL_FACE);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.drawElements(gl.TRIANGLES, m.idx.length, gl.UNSIGNED_INT, 0);
    gl.depthMask(true); gl.uniform1i(U.uShadow, 0);
  }
  gl.uniform1i(U.uMode, o.mode === 'multiply' ? 1 : 0);
  if (o.mode === 'multiply') { gl.blendFunc(gl.DST_COLOR, gl.ZERO); gl.depthMask(false); }
  else gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.drawElements(gl.TRIANGLES, m.idx.length, gl.UNSIGNED_INT, 0);
  gl.depthMask(true);
}
function scissor(x0, x1) { gl.enable(gl.SCISSOR_TEST); gl.scissor(Math.round(x0), 0, Math.max(0, Math.round(x1 - x0)), 1080); }
function clearDepth() { gl.clear(gl.DEPTH_BUFFER_BIT); }
function setPool(p) { gl.uniform3fv(U.uPool, p); }
return { setPool, init, tex, grid, quad, camera, project, begin, draw, scissor, clearDepth, V, get gl() { return gl; } };
})();
