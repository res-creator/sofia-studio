// Extra data for round 2 → data/geo2.json (from data/geo.json, tools/prep.mjs):
//  inflate[i]  for every polygon of geo.rest (+ africa, greenland): Mercator area ÷ true area (how much the map inflates it)
//  cells       Africa (mainland + Madagascar) cut into 14 pieces of EQUAL TRUE AREA: 7 bands of equal area along latitude,
//              each band cut in two along a meridian. Areas computed in the cylindrical equal-area plane (λ, sin φ).
// usage: node tools/prep2.mjs   (from the s3_3d_v2 folder)
import fs from 'fs';
const G = JSON.parse(fs.readFileSync('data/geo.json'));
const D = Math.PI / 180, RE = 6371.0088, K = 36 / (2 * Math.PI), U = 2 * Math.PI * RE / 36;   // km per map unit at the equator
const mercY = lat => Math.log(Math.tan(Math.PI / 4 + Math.max(-85, Math.min(85, lat)) * D / 2));
const shoe = P => { let s = 0; for (let i = 0; i < P.length - 1; i++) s += P[i][0] * P[i + 1][1] - P[i + 1][0] * P[i][1]; return s / 2; };
const areaEA = R => Math.abs(shoe(R.map(p => [p[0] * D, Math.sin(p[1] * D)]))) * RE * RE;            // true area, km²
const areaM = R => Math.abs(shoe(R.map(p => [p[0] * D * K, mercY(p[1]) * K]))) * U * U;              // Mercator area, "equator km²"
const polyA = (poly, f) => f(poly[0]) - poly.slice(1).reduce((s, h) => s + f(h), 0);
const inflate = polys => polys.map(p => polyA(p, areaM) / polyA(p, areaEA));
const infl = { rest: inflate(G.rest), africa: inflate(G.africa), greenland: inflate(G.greenland) };
const tot = (polys, f) => polys.reduce((s, p) => s + polyA(p, f), 0);
console.log('inflation: Africa', (tot(G.africa, areaM) / tot(G.africa, areaEA)).toFixed(2), ' Greenland', (tot(G.greenland, areaM) / tot(G.greenland, areaEA)).toFixed(2),
  ' rest max', Math.max(...infl.rest).toFixed(1));
// ---- equal-area partition of Africa, in (lon°, sinφ)
const ea = G.africa.map(p => p[0].map(q => [q[0], Math.sin(q[1] * D)]));
function clip(R, axis, v, keepLess) {
  const ins = p => keepLess ? p[axis] <= v : p[axis] >= v, out = [];
  for (let i = 0; i < R.length - 1; i++) {
    const a = R[i], b = R[i + 1], ia = ins(a), ib = ins(b);
    if (ia) out.push(a);
    if (ia !== ib) { const t = (v - a[axis]) / (b[axis] - a[axis]); const q = [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]; q[axis] = v; out.push(q); }
  }
  if (out.length) out.push(out[0]);
  return out.length > 3 ? out : null;
}
const A = R => Math.abs(shoe(R.map(p => [p[0] * D, p[1]]))) * RE * RE;
const sumA = rings => rings.reduce((s, r) => s + A(r), 0);
const box = (rings, axis, lo, hi) => rings.map(r => { const a = clip(r, axis, lo, false); return a && clip(a, axis, hi, true); }).filter(Boolean);
const total = sumA(ea);
function cutAt(rings, axis, lo, hi, target) {   // value c in [lo,hi] with area(axis ≤ c) = target
  let a = lo, b = hi;
  for (let k = 0; k < 60; k++) { const m = (a + b) / 2; if (sumA(box(rings, axis, lo - 1, m)) < target) a = m; else b = m; }
  return (a + b) / 2;
}
const NB = 7, cells = [];
let y0 = -1;
const yTop = 1;
for (let bI = 0; bI < NB; bI++) {
  const y1 = bI === NB - 1 ? yTop : cutAt(ea, 1, -1, 1, total * (bI + 1) / NB);
  const band = box(ea, 1, y0, y1), bA = sumA(band);
  const x = cutAt(band, 0, -40, 70, bA / 2);
  for (const [lo, hi] of [[-40, x], [x, 70]]) {
    const rings = box(band, 0, lo, hi).filter(r => A(r) > 50);
    cells.push({ area: sumA(rings), band: bI, polys: rings.map(r => [r.map(p => [+p[0].toFixed(4), +(Math.asin(Math.max(-1, Math.min(1, p[1]))) / D).toFixed(4)])]) });
  }
  y0 = y1;
}
// count order: north → south, alternating west/east (a snake)
cells.reverse();
const order = []; for (let i = 0; i < NB; i++) { const p = [cells[2 * i + 1], cells[2 * i]]; if (i % 2) p.reverse(); order.push(...p); }
console.log('Africa', (total / 1e6).toFixed(2), 'M km²; cells', order.map(c => (c.area / 1e6).toFixed(3)).join(' '));
fs.writeFileSync('data/geo2.json', JSON.stringify({ inflate: infl, cells: order.map(c => c.polys) }));
