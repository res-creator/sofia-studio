// «Почему Гренландия кажется размером с Африку?» — a riso-printed magazine on a print-shop table.
(() => {
const E = window.ENG, G = window.GEO;
E.init(document.getElementById('out'));
const gl = E.gl; gl.frontFace(gl.CW);
const DUR = 32.5, D2R = Math.PI / 180;
// ---------- small maths ----------
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const L3 = (a, b, t) => a.map((x, i) => lerp(x, b[i], t));
const seg = (t, a, b) => clamp((t - a) / (b - a));
const ioC = (x) => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const ioQ = (x) => x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
const ioS = (x) => -(Math.cos(Math.PI * x) - 1) / 2;
const oC = (x) => 1 - Math.pow(1 - x, 3);
const oB = (x, s = 1.6) => 1 + (s + 1) * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2);
const mercY = (p) => Math.log(Math.tan(Math.PI / 4 + p / 2));   // radians
const fmt = (x) => x < 9.95 ? x.toFixed(1).replace('.', ',') : String(Math.round(x));

// ---------- canvases ----------
function cv(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
const ink = (b, y, p) => `rgb(${Math.round(b * 255)},${Math.round(y * 255)},${Math.round(p * 255)})`;
const PAPER = 'rgb(0,0,0)';
function X(c) { return c.getContext('2d'); }
function mode(x, m) { x.globalCompositeOperation = m === 'add' ? 'lighter' : m === 'mul' ? 'multiply' : m || 'source-over'; }
function text(x, s, px, py, font, col, o = {}) {
  x.font = font; x.textAlign = o.align || 'left'; x.textBaseline = o.base || 'alphabetic'; x.letterSpacing = (o.ls || 0) + 'px';
  mode(x, o.mode); x.fillStyle = col; x.fillText(s, px, py); x.letterSpacing = '0px'; mode(x);
}
function measure(x, s, font, ls = 0) { x.font = font; x.letterSpacing = ls + 'px'; const w = x.measureText(s).width; x.letterSpacing = '0px'; return w; }
function regMark(x, px, py, r) {
  x.strokeStyle = ink(1, 1, 1); x.lineWidth = 2; mode(x);
  x.beginPath(); x.arc(px, py, r, 0, 7); x.moveTo(px - r * 1.6, py); x.lineTo(px + r * 1.6, py); x.moveTo(px, py - r * 1.6); x.lineTo(px, py + r * 1.6); x.stroke();
}

// ---------- projections on canvases ----------
const sinuRaw = (l, p) => [l * Math.cos(p), p];
const MW = 3000, PMAX = 84 * D2R, MS = MW / (2 * Math.PI), MH = Math.round(2 * PMAX * MS);
const sinuProj = d3.geoProjection(sinuRaw).scale(MS).translate([MW / 2, MH / 2]).precision(0.3);
const sinuUV = (l, p) => [(MW / 2 + MS * l * Math.cos(p)) / MW, (MH / 2 - MS * p) / MH];
const GRAT = d3.geoGraticule().step([15, 15]).extent([[-180, -84], [180.0001, 84.0001]])();

// rigid rotation carrying Greenland's centroid to (lonT, latT), north kept up — degrees in, degrees out
function rotPt(lo, la, lonT, latT) {
  const [lon0, lat0] = G.gc, a = (lat0 - latT) * D2R, ca = Math.cos(a), sa = Math.sin(a);
  const l = (lo - lon0) * D2R, p = la * D2R;
  const x = Math.cos(p) * Math.cos(l), y = Math.cos(p) * Math.sin(l), z = Math.sin(p);
  const x2 = x * ca + z * sa, z2 = -x * sa + z * ca;
  return [Math.atan2(y, x2) / D2R + lonT, Math.asin(clamp(z2, -1, 1)) / D2R];
}

// ---------- the rubber membrane: world placement ----------
const K = 28 / (2 * Math.PI), MC = [15, -1], ZM = 0.53;
function memXY(lam, phi, u1, u2) { // radians -> world cm
  return [MC[0] + K * lerp(lam * Math.cos(phi), lam, u1), MC[1] + K * lerp(phi, mercY(phi), u2)];
}
const memW = (lo, la, z = ZM, u1 = 1, u2 = 1) => [...memXY(lo * D2R, la * D2R, u1, u2), z];

// ---------- static sheets ----------
const FONTS = { U9: (s) => `900 ${s}px U`, U7: (s) => `700 ${s}px U`, M5: (s) => `500 ${s}px M`, M7: (s) => `700 ${s}px M` };

function drawMat() {
  const PX = 12, W = 200 * PX, H = 140 * PX, c = cv(W, H), x = X(c);
  x.fillStyle = PAPER; x.fillRect(0, 0, W, H);
  x.fillStyle = ink(.34, .92, 0); x.beginPath(); x.roundRect(2, 2, W - 4, H - 4, 40); x.fill();
  // grid knocked out of the blue plate (prints as lighter lines)
  mode(x, 'mul');
  for (let i = 1; i < 200; i++) { x.fillStyle = i % 5 ? 'rgb(140,255,255)' : 'rgb(0,255,255)'; x.fillRect(i * PX - (i % 5 ? .5 : 1), 8, i % 5 ? 1 : 2, H - 16); }
  for (let j = 1; j < 140; j++) { x.fillStyle = j % 5 ? 'rgb(140,255,255)' : 'rgb(0,255,255)'; x.fillRect(8, j * PX - (j % 5 ? .5 : 1), W - 16, j % 5 ? 1 : 2); }
  x.strokeStyle = 'rgb(0,255,255)'; x.lineWidth = 2; x.beginPath(); x.moveTo(50 * PX, 10); x.lineTo(150 * PX, H - 10); x.moveTo(150 * PX, 10); x.lineTo(50 * PX, H - 10); x.stroke();
  mode(x);
  for (let i = 5; i < 200; i += 5) text(x, String(i), i * PX, 26, FONTS.M5(13), 'rgb(0,0,0)', { align: 'center', mode: 'mul' });
  return c;
}
function mercCanvas(x, ox, oy, w, h, lon0, latTop, latBot, opt = {}) {
  const yT = mercY(latTop * D2R), yB = mercY(latBot * D2R), s = h / (yT - yB);
  const proj = d3.geoMercator().scale(s).translate([ox + w / 2 - s * lon0 * D2R, oy + s * yT]).precision(.3);
  const path = d3.geoPath(proj, x);
  x.save(); x.beginPath(); x.rect(ox, oy, w, h); x.clip();
  x.fillStyle = ink(opt.ocean ?? .14, 0, 0); x.fillRect(ox, oy, w, h);
  x.fillStyle = ink(opt.land ?? 1, 0, 0); x.beginPath(); path(G.land); x.fill();
  x.fillStyle = ink(0, opt.africa ?? 1, 0); x.beginPath(); path(G.africa); x.fill();
  if (opt.greenland !== false) { x.fillStyle = ink(0, 0, opt.greenland ?? 1); x.beginPath(); path(G.greenland); x.fill(); }
  if (opt.ghost) { x.fillStyle = ink(0, 0, .22); x.beginPath(); path(G.greenland); x.fill(); x.setLineDash([10, 8]); x.lineWidth = 3; x.strokeStyle = ink(0, 0, 1); x.beginPath(); path(G.greenland); x.stroke(); x.setLineDash([]); }
  mode(x, 'add'); x.strokeStyle = ink(1, 0, 0); x.lineWidth = opt.gw || 1.6; x.beginPath(); path(d3.geoGraticule().step([15, 15])()); x.stroke(); mode(x);
  x.restore();
  return { proj, path, s };
}
function drawCover() {
  const W = 1200, H = 1600, c = cv(W, H), x = X(c);
  x.fillStyle = PAPER; x.fillRect(0, 0, W, H);
  text(x, 'МЫСЛЕННЫЙ', 58, 150, FONTS.U9(100), ink(1, 0, 0));
  text(x, 'ЭКСПЕРИМЕНТ', 58, 258, FONTS.U9(100), ink(1, 0, 0));
  x.fillStyle = ink(1, 0, 0); x.fillRect(60, 292, W - 120, 5);
  text(x, '№ 07 · ГЕОГРАФИЯ', 60, 336, FONTS.M7(26), ink(1, 0, 0), { ls: 3 });
  text(x, 'НОЯБРЬ 2026', W - 60, 336, FONTS.M5(26), ink(1, 0, 0), { ls: 3, align: 'right' });
  mercCanvas(x, 60, 370, W - 120, 820, 5, 84, -38, { gw: 2 });
  // headline on a paper strip
  x.fillStyle = PAPER; x.fillRect(40, 1150, 900, 300);
  text(x, 'ГРЕНЛАНДИЯ', 70, 1268, FONTS.U9(102), ink(1, 0, 0));
  text(x, '= АФРИКА', 70, 1392, FONTS.U9(102), ink(1, 0, 0));
  const wq = measure(x, '= АФРИКА', FONTS.U9(102));
  text(x, '?', 80 + wq, 1392, FONTS.U9(102), ink(0, 0, 1));
  text(x, '?', 92 + wq, 1402, FONTS.U9(102), ink(1, 0, 0), { mode: 'add' });
  text(x, 'Меркатор, 1569:', 60, 1500, FONTS.M7(30), ink(1, 0, 0));
  text(x, 'карта, по которой мы учились', 60, 1542, FONTS.M5(30), ink(1, 0, 0));
  regMark(x, W - 80, 1500, 16);
  return c;
}
function drawCoverBack() {
  const W = 1200, H = 1600, c = cv(W, H), x = X(c);
  x.fillStyle = PAPER; x.fillRect(0, 0, W, H);
  text(x, '1569', W - 70, 330, FONTS.U9(230), ink(1, 0, 0), { align: 'right' });
  text(x, '1569', W - 58, 342, FONTS.U9(230), ink(0, 0, 1), { align: 'right', mode: 'add' });
  const L = ['ГЕРАРД МЕРКАТОР', 'строит карту для моряков:', 'курс по компасу на ней —', 'прямая линия.', '', 'Цена удобства —', 'растяжение к полюсам.'];
  L.forEach((s, i) => text(x, s, W - 70, 440 + i * 46, i === 0 ? FONTS.M7(30) : FONTS.M5(30), ink(1, 0, 0), { align: 'right', ls: i === 0 ? 3 : 0 }));
  // compass rose + a rhumb line
  x.save(); x.translate(W - 230, 1050); x.strokeStyle = ink(1, 0, 0); x.lineWidth = 4;
  x.beginPath(); x.arc(0, 0, 120, 0, 7); x.stroke();
  x.fillStyle = ink(0, 0, 1); for (let k = 0; k < 4; k++) { x.beginPath(); x.moveTo(0, -150); x.lineTo(22, 0); x.lineTo(-22, 0); x.fill(); x.rotate(Math.PI / 2); }
  x.restore();
  x.setLineDash([14, 10]); x.strokeStyle = ink(1, 0, 0); x.lineWidth = 4; x.beginPath(); x.moveTo(W - 560, 1420); x.lineTo(W - 120, 860); x.stroke(); x.setLineDash([]);
  text(x, '03', W - 70, H - 60, FONTS.M7(26), ink(1, 0, 0), { align: 'right' });
  return c;
}
function drawPage() {
  const W = 1200, H = 1600, c = cv(W, H), x = X(c);
  x.fillStyle = PAPER; x.fillRect(0, 0, W, H);
  text(x, 'КАК СФЕРА СТАНОВИТСЯ ЛИСТОМ', 60, 80, FONTS.M7(24), ink(1, 0, 0), { ls: 3 });
  x.fillStyle = ink(1, 0, 0); x.fillRect(60, 96, W - 120, 3);
  text(x, '04', W - 60, H - 46, FONTS.M7(24), ink(1, 0, 0), { align: 'right' });
  regMark(x, 60, H - 56, 12);
  return c;
}
function drawStack() { const c = cv(64, 64), x = X(c); x.fillStyle = PAPER; x.fillRect(0, 0, 64, 64); return c; }
function drawLoose() {
  const W = 1440, H = 960, c = cv(W, H), x = X(c);
  x.fillStyle = PAPER; x.fillRect(0, 0, W, H);
  mercCanvas(x, 60, 60, W - 120, H - 150, 0, 82, -60, { gw: 1.6 });
  text(x, 'ПРОБНЫЙ ОТТИСК · ЛИСТ 01', 60, H - 40, FONTS.M7(22), ink(1, 0, 0), { ls: 3 });
  return c;
}
// membrane: the globe's skin, printed in sinusoidal space (dots are computed on the sphere in the shader)
const GL_RING = (() => { const P = G.greenland.coordinates; let best = P[0][0]; for (const p of P) if (p[0].length > best.length) best = p[0]; return best; })();
function drawMembrane(opt = {}) {
  const c = opt.canvas || cv(MW, MH), x = X(c), path = d3.geoPath(sinuProj, x);
  x.clearRect(0, 0, MW, MH); mode(x);
  x.fillStyle = PAPER; x.beginPath(); path({ type: 'Sphere' }); x.fill();
  x.save(); x.beginPath(); path({ type: 'Sphere' }); x.clip();
  x.fillStyle = ink(.10, 0, 0); x.fillRect(0, 0, MW, MH);
  x.fillStyle = ink(.56, 0, 0); x.beginPath(); path(G.land); x.fill();
  x.fillStyle = ink(0, .6, 0); x.beginPath(); path(G.africa); x.fill();
  x.fillStyle = ink(0, 0, .6); x.beginPath(); path(G.greenland); x.fill();
  mode(x, 'add'); x.strokeStyle = ink(1, 0, 0); x.lineWidth = 2.4; x.beginPath(); path(GRAT); x.stroke(); mode(x);
  // the route along the globe (revealed in shot 4)
  if (opt.arc > 0) {
    const pts = ARC.slice(0, Math.max(2, Math.round(ARC.length * opt.arc)));
    x.setLineDash([16, 12]); x.lineWidth = 5; x.strokeStyle = ink(0, 0, 1); x.beginPath();
    pts.forEach((q, i) => { const p = sinuProj(q); i ? x.lineTo(...p) : x.moveTo(...p); }); x.stroke(); x.setLineDash([]);
    for (let la = 70; la >= 0; la -= 10) {
      const q = ARC.find(a => a[1] <= la); if (!q || ARC.indexOf(q) > pts.length) continue;
      const p = sinuProj(q); x.fillStyle = ink(0, 0, 1); x.beginPath(); x.arc(p[0], p[1], 9, 0, 7); x.fill();
    }
  }
  // scalpel cut along the coast (paper-white line), then the hole
  if (opt.cut > 0) {
    const n = Math.round(GL_RING.length * opt.cut);
    x.strokeStyle = PAPER; x.lineWidth = 4; x.lineJoin = 'round'; x.beginPath();
    for (let i = 0; i < n; i++) { const p = sinuProj(GL_RING[i]); i ? x.lineTo(...p) : x.moveTo(...p); } x.stroke();
  }
  x.restore();
  if (opt.hole) { x.globalCompositeOperation = 'destination-out'; x.fillStyle = '#000'; x.beginPath(); path(G.greenland); x.fill(); x.lineWidth = 3; x.stroke(); mode(x); }
  return c;
}
function drawPiece() {
  const c = cv(MW, MH), x = X(c), path = d3.geoPath(sinuProj, x);
  x.fillStyle = ink(0, 0, .6); x.beginPath(); path(G.greenland); x.fill();
  x.lineWidth = 2; x.strokeStyle = ink(0, 0, .6); x.stroke();
  return c;
}
function drawPoster() {
  const W = 1920, H = 1080, c = cv(W, H), x = X(c);
  x.fillStyle = PAPER; x.fillRect(0, 0, W, H);
  // map: Africa with the 14 Greenlands (true size, Mercator), ghost of the map-Greenland above
  const box = [900, 70, 960, 930];
  const m = mercCanvas(x, ...box, 15, 64, -38, { greenland: false, ghost: true, gw: 2 });
  const path = m.path;
  x.save(); x.beginPath(); x.rect(...box); x.clip(); mode(x, 'add'); x.fillStyle = ink(0, 0, 1);
  G.cells.forEach(([lo, la]) => { x.beginPath(); path(moveGeom(lo, la)); x.fill(); }); mode(x); x.restore();
  text(x, 'МЫСЛЕННЫЙ ЭКСПЕРИМЕНТ', 70, 110, FONTS.M7(26), ink(1, 0, 0), { ls: 5 });
  x.fillStyle = ink(1, 0, 0); x.fillRect(70, 132, 760, 4);
  text(x, 'В АФРИКУ ПОМЕЩАЕТСЯ', 70, 220, FONTS.M7(34), ink(1, 0, 0), { ls: 2 });
  text(x, '×14', 62 + 14, 560 + 12, FONTS.U9(370), ink(0, 0, 1), { mode: 'add' });
  text(x, '×14', 62, 560, FONTS.U9(370), ink(1, 0, 0), { mode: 'add' });
  text(x, 'ГРЕНЛАНДИЙ', 70, 700, FONTS.U9(92), ink(1, 0, 0));
  const row = (y, col, a, b) => { x.fillStyle = col; x.fillRect(70, y - 34, 40, 40); text(x, a, 132, y, FONTS.U7(36), ink(1, 0, 0)); text(x, b, 520, y, FONTS.M5(34), ink(1, 0, 0)); };
  row(820, ink(0, 1, 0), 'АФРИКА', '30,4 млн км²');
  row(884, ink(0, 0, 1), 'ГРЕНЛАНДИЯ', '2,17 млн км²');
  text(x, 'Карта Меркатора растягивает мир к полюсам', 70, 990, FONTS.M5(26), ink(1, 0, 0));
  regMark(x, 1880, 40, 14); regMark(x, 1880, 1040, 14);
  return c;
}
function moveGeom(lonT, latT) {
  const f = ([lo, la]) => rotPt(lo, la, lonT, latT);
  return { type: 'MultiPolygon', coordinates: G.greenland.coordinates.map(P => P.map(r => r.map(f))) };
}
// props (sprites with a paper mask in alpha); 40 px per cm
const PXC = 40;
function sprite(wcm, hcm, fn) { const c = cv(Math.round(wcm * PXC), Math.round(hcm * PXC)), x = X(c); fn(x, c.width, c.height); c.wcm = wcm; c.hcm = hcm; return c; }
const drawClip = () => sprite(2.0, 2.6, (x, W, H) => {
  x.fillStyle = ink(1, 0, .85); x.beginPath(); x.moveTo(8, H * .42); x.lineTo(W - 8, H * .42); x.lineTo(W - 2, H - 4); x.lineTo(2, H - 4); x.closePath(); x.fill();
  x.fillStyle = ink(.25, 0, 0); x.fillRect(10, H * .42 - 6, W - 20, 10);
  x.strokeStyle = ink(1, 0, 0); x.lineWidth = 5; x.lineJoin = 'round';
  x.beginPath(); x.moveTo(18, H * .45); x.lineTo(24, 8); x.lineTo(W - 24, 8); x.lineTo(W - 18, H * .45); x.stroke();
  x.beginPath(); x.moveTo(30, H * .45); x.lineTo(34, 26); x.lineTo(W - 34, 26); x.lineTo(W - 30, H * .45); x.stroke();
});
const drawJaw = () => sprite(31, 1.6, (x, W, H) => {
  x.fillStyle = ink(1, 0, .85); x.beginPath(); x.roundRect(2, 2, W - 4, H - 4, 10); x.fill();
  x.fillStyle = ink(.35, 0, .3); x.fillRect(10, H * .55, W - 20, 6);
  for (let i = 0; i < 9; i++) { const px = 40 + i * (W - 80) / 8; x.fillStyle = PAPER; x.beginPath(); x.arc(px, H * .35, 9, 0, 7); x.fill(); x.fillStyle = ink(.6, 0, 0); x.beginPath(); x.arc(px, H * .35, 4, 0, 7); x.fill(); }
});
const drawScalpel = () => sprite(15, 1.2, (x, W, H) => {
  // handle (left) + blade (right, tip at the right edge)
  x.fillStyle = ink(.62, 0, 0); x.beginPath(); x.roundRect(4, H * .22, W * .64, H * .56, 14); x.fill();
  x.strokeStyle = ink(1, 0, 0); x.lineWidth = 2; for (let i = 0; i < 14; i++) { x.beginPath(); x.moveTo(60 + i * 18, H * .26); x.lineTo(50 + i * 18, H * .74); x.stroke(); }
  x.fillStyle = ink(1, 0, .6); x.fillRect(W * .62, H * .28, 30, H * .44);
  x.fillStyle = PAPER; x.beginPath(); x.moveTo(W * .64 + 26, H * .3); x.lineTo(W - 70, H * .18); x.quadraticCurveTo(W - 10, H * .45, W - 2, H * .52); x.lineTo(W * .64 + 26, H * .7); x.closePath(); x.fill();
  x.strokeStyle = ink(1, 0, 0); x.lineWidth = 3; x.stroke();
  x.fillStyle = ink(.25, 0, 0); x.beginPath(); x.moveTo(W * .64 + 40, H * .45); x.lineTo(W - 120, H * .4); x.lineTo(W - 120, H * .5); x.closePath(); x.fill();
});
const drawStamp = () => sprite(4.2, 4.2, (x, W, H) => {
  const r = W / 2 - 3;
  x.fillStyle = ink(0, 1, .42); x.beginPath(); x.arc(W / 2, H / 2, r, 0, 7); x.fill();
  x.fillStyle = ink(0, .5, .2); x.beginPath(); x.arc(W / 2 + 6, H / 2 + 8, r * .66, 0, 7); x.fill();
  x.fillStyle = ink(0, .9, .7); x.beginPath(); x.arc(W / 2, H / 2, r * .5, 0, 7); x.fill();
  x.fillStyle = PAPER; x.beginPath(); x.ellipse(W / 2 - r * .2, H / 2 - r * .22, r * .16, r * .09, -.6, 0, 7); x.fill();
  x.strokeStyle = ink(.3, .6, .5); x.lineWidth = 3; for (let k = 0; k < 3; k++) { x.beginPath(); x.arc(W / 2, H / 2, r * (.72 + k * .08), 0, 7); x.stroke(); }
});
const drawPin = () => sprite(1.0, 1.0, (x, W, H) => {
  x.fillStyle = ink(0, 0, 1); x.beginPath(); x.arc(W / 2, H / 2, W / 2 - 2, 0, 7); x.fill();
  x.fillStyle = ink(.5, 0, 1); x.beginPath(); x.arc(W / 2 + 4, H / 2 + 5, W / 3, 0, 7); x.fill();
  x.fillStyle = PAPER; x.beginPath(); x.arc(W / 2 - 6, H / 2 - 6, 4, 0, 7); x.fill();
});
const drawRoller = () => { const c = cv(300, 1080), x = X(c); // screen-space ink roller
  x.fillStyle = ink(.55, 0, 0); x.fillRect(40, 0, 220, 1080);
  x.fillStyle = ink(1, 0, .15); x.fillRect(150, 0, 110, 1080);
  x.fillStyle = PAPER; x.fillRect(78, 0, 14, 1080);
  x.fillStyle = ink(1, 0, 1); x.fillRect(254, 0, 46, 1080);
  x.fillStyle = ink(0, 0, 0); x.fillRect(0, 0, 40, 1080);
  return c; };
// paper tags with text (dynamic). lines: [{s, f, col}] ; returns canvas sized in cm (40 px/cm)
function drawTag(lines, c) {
  const tmp = c || cv(10, 10), x = X(tmp);
  const pad = 22, ws = lines.map(l => measure(x, l.s, l.f, l.ls || 0)), hs = lines.map(l => l.h);
  const W = Math.ceil(Math.max(...ws) + pad * 2), H = Math.ceil(hs.reduce((a, b) => a + b, 0) + pad * 1.4);
  if (tmp.width !== W || tmp.height !== H) { tmp.width = W; tmp.height = H; }
  x.clearRect(0, 0, W, H); x.fillStyle = PAPER; x.fillRect(0, 0, W, H);
  let y = pad * .7; lines.forEach((l, i) => { y += hs[i]; text(x, l.s, pad, y - l.h * .22, l.f, l.col || ink(1, 0, 0), { ls: l.ls || 0 }); });
  tmp.wcm = W / PXC; tmp.hcm = H / PXC; return tmp;
}

// ---------- the route of Greenland's centroid ----------
const START = G.gc, LAND = G.cells[0];
function routeAt(u) { const us = ioC(u), ul = ioQ(clamp((u - .08) / .92)); return [lerp(START[0], LAND[0], ul), lerp(START[1], LAND[1], us)]; }
const ARC = Array.from({ length: 160 }, (_, i) => routeAt(i / 159));

// ---------- textures ----------
const T = {};
function build() {
  T.mat = E.tex(drawMat()); T.cover = E.tex(drawCover()); T.coverB = E.tex(drawCoverBack()); T.page = E.tex(drawPage());
  T.stack = E.tex(drawStack()); T.loose = E.tex(drawLoose()); T.poster = E.tex(drawPoster());
  T.memCanvas = drawMembrane(); T.mem = E.tex(T.memCanvas); T.memKey = 'base';
  T.piece = E.tex(drawPiece());
  for (const [k, f] of Object.entries({ clip: drawClip, jaw: drawJaw, scalpel: drawScalpel, stamp: drawStamp, pin: drawPin })) { const c = f(); T[k] = E.tex(c); T[k].wcm = c.wcm; T[k].hcm = c.hcm; }
  T.roller = E.tex(drawRoller());
  T.tagCanvas = {}; T.tags = {};
}
function tagTex(key, lines) {
  const sig = JSON.stringify(lines.map(l => l.s));
  if (T.tags[key] && T.tags[key].sig === sig) return T.tags[key];
  const c = drawTag(lines, T.tagCanvas[key]); T.tagCanvas[key] = c;
  const t = E.tex(c, T.tags[key]); t.wcm = c.wcm; t.hcm = c.hcm; t.sig = sig; T.tags[key] = t; return t;
}
function memTex(key, opt) {
  if (T.memKey === key) return T.mem;
  drawMembrane({ ...opt, canvas: T.memCanvas }); E.tex(T.memCanvas, T.mem); T.memKey = key; return T.mem;
}

// ---------- meshes ----------
function memMesh(u1, u2) {
  return E.grid(121, 85, (u, v) => {
    const lam = (u * 2 - 1) * Math.PI, phi = (1 - 2 * v) * PMAX;
    return { p: [...memXY(lam, phi, u1, u2), ZM], uv: sinuUV(lam, phi), geo: [lam, phi] };
  });
}
// Greenland piece (or a stamp): its own patch of the skin, carried by a rigid rotation of the sphere and printed in Mercator
const PB = { lo0: -74, lo1: -10, la0: 59, la1: 84 };
function pieceMesh(lonT, latT, z, tilt = 0) {
  const cen = memW(lonT, latT, z);
  return E.grid(49, 41, (u, v) => {
    const lo = lerp(PB.lo0, PB.lo1, u), la = lerp(PB.la1, PB.la0, v);
    const [l2, p2] = rotPt(lo, la, lonT, latT);
    const w = memW(l2, p2, z);
    w[2] += (w[0] - cen[0]) * tilt;
    return { p: w, uv: sinuUV(lo * D2R, la * D2R), geo: [lo * D2R, la * D2R] };
  });
}
function coverMesh(theta) {
  const nx = 48, ny = 7, Lc = 30, Hc = 40, Z0 = 0.62, bend = 0.75 * Math.sin(theta);
  return E.grid(nx, ny, (u, v) => {
    const yy = (0.5 - v) * Hc, lead = 1 + 0.6 * v;   // v=1 is the near (bottom) edge: it leads
    let x = 0, z = 0; const steps = Math.max(1, Math.round(u * 40));
    for (let k = 0; k < steps; k++) {
      const s = (k + .5) / steps * u, a = Math.min(Math.PI - 0.012, theta + bend * lead * s * s);
      x += Math.cos(a) * u * Lc / steps; z += Math.sin(a) * u * Lc / steps;
    }
    return { p: [x, yy, Z0 + Math.max(z, theta > 1.5 ? -0.55 : 0)], uv: [u, v] };
  });
}
function spriteMesh(t, x, y, z, rot = 0, scale = 1, anchor = [.5, .5]) {
  const w = t.wcm * scale, h = t.hcm * scale, c = Math.cos(rot), s = Math.sin(rot);
  return E.grid(2, 2, (u, v) => { const dx = (u - anchor[0]) * w, dy = (anchor[1] - v) * h; return { p: [x + dx * c - dy * s, y + dx * s + dy * c, z], uv: [u, v] }; });
}

// ---------- registration (shared plate offsets, kicks) ----------
const KICKS = [{ t: 0.9, a: 6 }, { t: 5.1, a: 4 }, { t: 23.0, a: 12 }, { t: 29.05, a: 14 }];
function reg(t, extra = []) {
  const base = [[0, 0], [1.6, -1.1], [-1.2, 1.5]], dir = [[-.8, .6], [.9, .3], [.2, -1]];
  for (const k of [...KICKS, ...extra]) { const u = t - k.t; if (u < 0 || u > 1.2) continue; const e = k.a * Math.exp(-u / .12) * Math.cos(u * 25); for (let i = 0; i < 3; i++) { base[i][0] += dir[i][0] * e; base[i][1] += dir[i][1] * e; } }
  return base;
}

// ---------- timeline ----------
const S = {
  turn: [3.3, 5.0], clipsIn: [5.6, 6.3], stepA: [6.4, 8.1], jawsIn: [8.0, 8.6], stepB: [8.7, 10.8],
  macro: 12.0, tags3: 15.5, cutGo: 17.1, cut: [17.6, 19.3], lift: [19.4, 19.9], arc: [19.5, 20.5], slide: [19.95, 22.6], press: [22.6, 23.0],
  stamps: [24.5, 25.0, 25.4, 25.75, 26.05, 26.24, 26.43, 26.62, 26.81, 27.0, 27.19, 27.38, 27.57], roll: [28.5, 29.3],
};
window.SCENE = { DUR };

// camera keys: [t, eye, target, up, fov, dof]
const G0 = memW(-42, 72), A0 = memW(20, 3);
const MID = [(G0[0] + A0[0]) / 2, (G0[1] + A0[1]) / 2 + .5, ZM];
const CAMK = [
  [0.0, [42, -54, 44], [13, 0, 0], [0, 0, 1], 30, .010],
  [3.3, [33, -44, 40], [14, 1, 0], [0, 0, 1], 30, .010],
  [5.4, [17, -6, 37], [17, -1, .5], [0, 1, 0], 30, .004],
  [8.4, [17, -7, 46], [17, -1, .5], [0, 1, 0], 30, .004],
  [11.0, [17.5, -8, 55], [17.5, -.5, .5], [0, 1, 0], 30, .004],
  [12.0, [17.5, -8.3, 54], [17.4, -.4, .5], [0, 1, 0], 30, .004],
  [13.4, [G0[0] + 1.3, G0[1] - 11.5, 10.5], G0, [0, 0, 1], 32, .05],
  [14.1, [G0[0] + 1.0, G0[1] - 11.0, 10.2], [G0[0], G0[1] + .4, ZM], [0, 0, 1], 32, .05],
  [15.2, [A0[0] + 1.3, A0[1] - 11.5, 10.5], A0, [0, 0, 1], 32, .05],
  [17.0, [MID[0] + 1, MID[1] - 19, 25], MID, [0, 0, 1], 32, .02],
];
function camAt(t) {
  if (t >= 17.0) return null;
  let i = 0; while (i < CAMK.length - 2 && t >= CAMK[i + 1][0]) i++;
  const a = CAMK[i], b = CAMK[i + 1], u = ioC(seg(t, a[0], b[0]));
  return { eye: L3(a[1], b[1], u), target: L3(a[2], b[2], u), up: E.V.norm(L3(a[3], b[3], u)), fov: lerp(a[4], b[4], u), dof: lerp(a[5], b[5], u) };
}

// ---------- frame ----------
const MATM = E.quad(5, -10, 200, 140, 0, 0);
const PAGEM = E.quad(15, 0, 30, 40, 0, 0.5);
const STACKM = [0.12, 0.24, 0.36].map((z, i) => E.quad(15 + .12 * (3 - i), -.15 * (3 - i), 30, 40, 0, z));
const LOOSEM = E.quad(26, 6, 36, 24, -0.14, 0.03);
const PROPS0 = { scalpel: [41, -9, -2.6], stamp: [36, 15], roller: null };
const CLIPS = [[-1, -60], [-1, -30], [-1, 0], [-1, 30], [-1, 60], [1, -60], [1, -30], [1, 0], [1, 30], [1, 60]];
function frame(t, fps = 30) {
  const f = Math.round(t * fps), seed = Math.floor(f / 2) * .731 % 97;
  const R = reg(t);
  const rollU = seg(t, S.roll[0], S.roll[1]), rollX = lerp(-320, 1920 + 40, ioQ(rollU));
  E.begin(seed);
  if (rollU < 1) {
    if (rollU > 0) E.scissor(rollX + 150, 1920);
    table(t, R);
  }
  if (rollU > 0) { E.scissor(0, rollX + 150); E.clearDepth(); poster(t, R); }
  if (rollU > 0 && rollU < 1) {
    gl.disable(gl.SCISSOR_TEST); E.clearDepth();
    // screen-space roller: an ortho-like camera looking straight at a plane
    E.camera([960, 540, 500], [960, 540, 0], [0, 1, 0], 2 * Math.atan(540 / 500) * 180 / Math.PI, 500, 0);
    const m = E.grid(2, 2, (u, v) => ({ p: [rollX + u * 300, 1080 - v * 1080, 0], uv: [u, v] }));
    E.draw(m, { tex: T.roller, per: 7, off: R });
  }
}

function table(t, R) {
  // ----- camera -----
  let cam = camAt(t);
  const slideU = seg(t, S.slide[0], S.slide[1]);
  if (!cam) {
    // shots 4–5: the camera follows the cut-out, then settles on Africa
    const P = pieceCentre(t);
    const k4 = { eye: [G0[0] + 3, G0[1] - 17, 21], target: [G0[0], G0[1] + .3, ZM] };
    const fol = { eye: [P[0] + 3, P[1] - 17, 21], target: [P[0], P[1] + .3, ZM] };
    const k5 = { eye: [A0[0] + 3.5, A0[1] - 12.5, 16.5], target: [A0[0] + 2.4, A0[1] - .3, ZM] };
    const kEnd = { eye: [A0[0] + 3.6, A0[1] - 13.5, 18.5], target: [A0[0] + 2.4, A0[1] - .2, ZM] };
    const med = CAMK[CAMK.length - 1];
    let e, g;
    if (t < S.lift[1]) { const u = ioC(seg(t, 17.0, 18.0)); e = L3(med[1], k4.eye, u); g = L3(med[2], k4.target, u); }
    else if (t < 23.2) { const u = ioS(seg(t, S.slide[0] - .2, S.slide[1] + .4)); const w = Math.min(1, u * 3) * (1 - Math.max(0, (u - .85) / .15)); e = L3(L3(k4.eye, k5.eye, u), fol.eye, w * .55); g = L3(L3(k4.target, k5.target, u), fol.target, w * .55); }
    else { const u = ioS(seg(t, 23.2, 28.5)); e = L3(k5.eye, kEnd.eye, u); g = L3(k5.target, kEnd.target, u); }
    cam = { eye: e, target: g, up: [0, 0, 1], fov: 32, dof: .03 };
  }
  E.camera(cam.eye, cam.target, cam.up, cam.fov, undefined, cam.dof);

  // ----- table and the things on it -----
  E.draw(MATM, { tex: T.mat, per: 3.2, ang: [15, 0, 75], off: R });
  E.draw(LOOSEM, { tex: T.loose, per: 6, off: R, shadow: { zs: 0, a: .22 } });
  STACKM.forEach((m, i) => E.draw(m, { tex: T.stack, alpha: 1, shadow: i === 0 ? { zs: 0.03, a: .3 } : null }));
  E.draw(PAGEM, { tex: T.page, per: 6, off: R });
  // props lying around
  const st = stampState(t);
  if (st) E.draw(spriteMesh(T.stamp, st.x, st.y, st.z, .3, st.k), { tex: T.stamp, per: 5, off: R, shadow: { zs: st.zs, a: .32 } });
  const sc = scalpelState(t);
  E.draw(spriteMesh(T.scalpel, sc.x, sc.y, sc.z, sc.r, 1, [1, .52]), { tex: T.scalpel, per: 5, off: R, shadow: { zs: sc.zs, a: .3 } });
  // the rubber skin and its grips
  const u1 = ioC(seg(t, ...S.stepA)), u2 = ioC(seg(t, ...S.stepB));
  const cutU = ioS(seg(t, ...S.cut)), hole = t >= S.lift[0];
  const arcU = ioS(seg(t, ...S.arc));
  const key = `${Math.round(cutU * 120)}|${hole}|${Math.round(arcU * 40)}`;
  const mt = memTex(key === '0|false|0' ? 'base' : key, { cut: cutU, hole, arc: arcU });
  if (t > S.turn[0] + .2) {
    const mm = memMesh(u1, u2);
    E.draw(mm, { tex: mt, geo: 0.03, off: R.map(o => o.map(v => v * .5)), shadow: { zs: 0.5, a: .25 } });
    grips(t, u1, u2, R);
  }
  // page 3 (cover) turning onto the table
  const th = ioC(seg(t, ...S.turn)) * Math.PI;
  E.draw(coverMesh(th), { tex: T.cover, texB: T.coverB, per: 6, off: R, shadow: { zs: th > 1.6 ? 0.03 : 0.5, a: .28 } });
  // readout tags (area scale per latitude, shot 2)
  if (t > S.stepA[0] + .3 && t < 12.6) readouts(t, u1, u2, R);
  // shot 3 tags
  if (t > S.tags3 && t < 24.0) labels3(t, R);
  // the Greenland cut-out
  piece(t, R);
  stamps(t, R);
  if (t >= 23.2) counter(t, R);
}

function grips(t, u1, u2, R) {
  const inU = oB(seg(t, ...S.clipsIn), 1.2), jawU = oC(seg(t, ...S.jawsIn));
  if (t < S.clipsIn[0]) return;
  CLIPS.forEach(([side, la], i) => {
    const lam = side * Math.PI, phi = la * D2R;
    const p = memXY(lam * .995, phi, u1, u2), drop = (1 - clamp(inU * 1.15 - i * .015)) * 9;
    E.draw(spriteMesh(T.clip, p[0] + side * 1.05, p[1], ZM + .25 + drop, -side * Math.PI / 2, 1), { tex: T.clip, per: 5, off: R, shadow: { zs: 0.5, a: .3 } });
  });
  if (t < S.jawsIn[0]) return;
  for (const s of [1, -1]) {
    const y = memXY(0, s * PMAX, u1, u2)[1] + s * .55, drop = (1 - jawU) * 10;
    E.draw(spriteMesh(T.jaw, MC[0], y, ZM + .3 + drop, 0), { tex: T.jaw, per: 5, off: R, shadow: { zs: 0.5, a: .32 } });
  }
}
function readouts(t, u1, u2, R) {
  const lats = [0, 30, 50, 65, 80];
  lats.forEach((la, i) => {
    const t0 = S.stepA[0] + .3 + i * .08; if (t < t0) return;
    const phi = la * D2R, hx = lerp(Math.cos(phi), 1, u1) / Math.cos(phi), hy = lerp(1, 1 / Math.cos(phi), u2);
    const tg = tagTex('ro' + i, [{ s: '×' + fmt(hx * hy), f: FONTS.U7(40), h: 46, col: ink(1, 0, la >= 65 ? 1 : 0) }, { s: la + '° широты', f: FONTS.M5(22), h: 28 }]);
    const y = memXY(0, phi, u1, u2)[1], pop = oB(seg(t, t0, t0 + .35), 2);
    E.draw(spriteMesh(tg, 30.8 + (1 - pop) * 3, y, ZM + .02, .015 * (i % 2 ? 1 : -1), 0.62, [0, .5]), { tex: tg, per: 5, off: R, shadow: { zs: 0.0, a: .28 } });
  });
}
function pinnedTag(key, lines, x, y, t0, t, R, scale = 1, rot = 0) {
  if (t < t0) return;
  const tg = tagTex(key, lines), u = oB(seg(t, t0, t0 + .4), 1.8), drop = (1 - u) * 4;
  E.draw(spriteMesh(tg, x, y, ZM + .03 + drop, rot, scale), { tex: tg, per: 5, off: R, shadow: { zs: ZM, a: .3 } });
  E.draw(spriteMesh(T.pin, x, y + tg.hcm * scale * .5 - .25, ZM + .25 + drop * 1.3, 0, .7), { tex: T.pin, per: 5, off: R, shadow: { zs: ZM, a: .35 } });
}
function labels3(t, R) {
  pinnedTag('g3', [{ s: 'ГРЕНЛАНДИЯ', f: FONTS.U7(44), h: 52 }], G0[0] - 6.2, G0[1] - .2, S.tags3, t, R, .55, .03);
  pinnedTag('a3', [{ s: 'АФРИКА', f: FONTS.U7(44), h: 52 }], A0[0] + 5.6, A0[1] + 1.2, S.tags3 + .15, t, R, .55, -.03);
  if (t < S.cutGo) pinnedTag('c3', [{ s: 'на карте —', f: FONTS.M5(30), h: 36 }, { s: 'одного размера', f: FONTS.M5(30), h: 36 }], MID[0] + 6.5, MID[1] + 3.2, S.tags3 + .45, t, R, .55, .02);
}
function scalpelState(t) {
  const rest = { x: PROPS0.scalpel[0], y: PROPS0.scalpel[1], z: 0.06, r: PROPS0.scalpel[2], zs: 0 };
  if (t < S.cutGo) return rest;
  // follow the coast during the cut (tip = sprite anchor)
  const pts = GL_RING, n = pts.length;
  const at = (u) => { const q = pts[Math.min(n - 1, Math.floor(u * (n - 1)))]; return memW(q[0], q[1], ZM + .08); };
  const cu = ioS(seg(t, ...S.cut)), tip = at(cu);
  const r0 = 2.35;
  if (t < S.cut[0]) { const u = ioC(seg(t, S.cutGo, S.cut[0])), s0 = at(0); return { x: lerp(rest.x, s0[0], u), y: lerp(rest.y, s0[1], u), z: lerp(.06, ZM + .08, u) + Math.sin(u * Math.PI) * 3, r: lerp(rest.r, r0, u), zs: u > .5 ? ZM : 0 }; }
  if (t < S.cut[1]) return { x: tip[0], y: tip[1], z: ZM + .08, r: r0 + .25 * Math.sin(cu * 6.28), zs: ZM };
  const u = ioC(seg(t, S.cut[1], S.cut[1] + .7)), e = at(1);
  return { x: lerp(e[0], e[0] + 14, u), y: lerp(e[1], e[1] - 6, u), z: ZM + .08 + Math.sin(u * Math.PI) * 3 + u * 2, r: r0, zs: ZM };
}
function pieceCentre(t) {
  const u = seg(t, ...S.slide); const [lo, la] = routeAt(u); return memW(lo, la);
}
function piece(t, R) {
  if (t < S.lift[0]) return;
  const u = seg(t, ...S.slide), [lo, la] = routeAt(u);
  const lift = t < S.press[0] ? oB(seg(t, ...S.lift), 1.4) * 2.2 : 2.2 * (1 - ioQ(seg(t, ...S.press)));
  const tilt = 0.05 * Math.sin(seg(t, S.lift[0], S.press[0]) * Math.PI);
  const m = pieceMesh(lo, la, ZM + .02 + lift, tilt);
  if (t < S.press[1]) E.draw(m, { tex: T.piece, geo: .03, off: R, shadow: { zs: ZM, a: .34 } });
  else E.draw(pieceMesh(LAND[0], LAND[1], ZM + .01), { tex: T.piece, geo: .03, mode: 'multiply', off: reg(t, [{ t: S.press[1], a: 10 }]) });
  // its tag: latitude and how much the map inflates it
  if (t < 24.2) {
    const sc = 1 / Math.pow(Math.cos(la * D2R), 2);
    const lines = [{ s: 'ГРЕНЛАНДИЯ', f: FONTS.U7(44), h: 52 }, { s: `${Math.round(la)}° с.ш. · на карте ×${fmt(sc)}`.replace('-', '−').replace('с.ш.', la < 0 ? 'ю.ш.' : 'с.ш.').replace('−', ''), f: FONTS.M5(28), h: 36 }];
    const tg = tagTex('piece', lines), c = memW(lo, la);
    const bw = 8.5 * Math.cos(la * D2R) / Math.cos(73 * D2R) * 0 + 4.2;
    E.draw(spriteMesh(tg, c[0] - bw, c[1] - 1.2, ZM + .03 + lift * .7, .02, .55, [1, .5]), { tex: tg, per: 5, off: R, shadow: { zs: ZM, a: .3 } });
  }
}
function stampState(t) {
  const rest = { x: PROPS0.stamp[0], y: PROPS0.stamp[1], z: .05, zs: 0, k: 1 };
  if (t < 23.6) return rest;
  const ST = S.stamps, cells = G.cells.slice(1);
  if (t < ST[0] - .25) { const u = ioC(seg(t, 23.6, ST[0] - .25)), c = memW(...cells[0]); return { x: lerp(rest.x, c[0], u), y: lerp(rest.y, c[1], u), z: lerp(.05, 3.2, u), zs: ZM, k: 1 }; }
  for (let i = 0; i < ST.length; i++) {
    const t0 = ST[i], t1 = ST[i + 1] ?? (t0 + .5), c = memW(...cells[i]);
    if (t < t0 + (t1 - t0)) {
      if (t < t0) { const p = i ? memW(...cells[i - 1]) : c, u = seg(t, t0 - Math.min(.25, (t0 - (ST[i - 1] ?? t0 - .25)) * .7), t0); return { x: lerp(p[0], c[0], ioQ(u)), y: lerp(p[1], c[1], ioQ(u)), z: ZM + .2 + 3 * (1 - ioQ(u)), zs: ZM, k: 1 }; }
      const u = seg(t, t0, t0 + Math.min(.25, (t1 - t0) * .6)); return { x: c[0], y: c[1], z: ZM + .2 + 3 * oC(u), zs: ZM, k: 1 };
    }
  }
  const last = memW(...cells[cells.length - 1]), u = ioC(seg(t, ST[ST.length - 1] + .3, ST[ST.length - 1] + 1.1));
  return { x: lerp(last[0], last[0] + 12, u), y: lerp(last[1], last[1] - 10, u), z: ZM + 3.2 + u * 6, zs: ZM, k: 1 };
}
function stamps(t, R) {
  G.cells.slice(1).forEach(([lo, la], i) => {
    const t0 = S.stamps[i]; if (t < t0) return;
    E.draw(pieceMesh(lo, la, ZM + .01), { tex: T.piece, geo: .03, mode: 'multiply', off: reg(t, [{ t: t0, a: 5 }]) });
  });
}
function counter(t, R) {
  let n = 1; S.stamps.forEach((s, i) => { if (t >= s) n = i + 2; });
  const tg = tagTex('count', [{ s: 'В АФРИКУ ПОМЕЩАЕТСЯ', f: FONTS.M7(26), h: 34, ls: 2 }, { s: '×' + n, f: FONTS.U9(190), h: 190 }, { s: 'ГРЕНЛАНДИЙ', f: FONTS.U9(54), h: 64 }]);
  const u = oB(seg(t, 23.2, 23.8), 1.4);
  const fin = n === 14 ? oB(seg(t, S.stamps[12], S.stamps[12] + .4), 3) : 1;
  E.draw(spriteMesh(tg, A0[0] + 8.8 + (1 - u) * 6, A0[1] + .6, ZM + .04 + (1 - u) * 3, -.03, .62 * (0.94 + 0.06 * fin)), { tex: tg, per: 5, off: reg(t, n === 14 ? [{ t: S.stamps[12], a: 9 }] : []), shadow: { zs: ZM, a: .32 } });
  E.draw(spriteMesh(T.pin, A0[0] + 8.8 + (1 - u) * 6, A0[1] + .6 + tg.hcm * .62 * .5 - .3, ZM + .3 + (1 - u) * 4, 0, .75), { tex: T.pin, per: 5, off: R, shadow: { zs: ZM, a: .35 } });
}
// the closing poster lies on another part of the table
const PC = [0, -160];
const POSTM = E.quad(PC[0], PC[1], 48, 27, 0, 0.05);
const MAT2 = E.quad(PC[0], PC[1], 200, 140, 0, 0);
function poster(t, R) {
  const u = ioS(seg(t, S.roll[0] + .4, DUR));
  const d = lerp(46.4, 53, u);
  E.camera([PC[0] + .3 * u, PC[1] - .6 * u, d], [PC[0], PC[1] + .1 * u, 0], [0, 1, 0], 32, d, 0);
  E.draw(MAT2, { tex: T.mat, per: 3.2, off: R });
  E.draw(POSTM, { tex: T.poster, per: 6.5, off: R, shadow: { zs: 0, a: .3 } });
  for (const [sx, sy] of [[-1, 1], [1, 1]]) E.draw(spriteMesh(T.pin, PC[0] + sx * 22.8, PC[1] + sy * 12.4, .3, 0, .8), { tex: T.pin, per: 5, off: R, shadow: { zs: .05, a: .35 } });
}

window.renderAt = (t, fps) => frame(t, fps);
window.READY = Promise.all(['900 20px U', '700 20px U', '500 20px M', '700 20px M'].map(f => document.fonts.load(f, 'АБВ×²№'))).then(() => { build(); frame(0); return true; });
})();
