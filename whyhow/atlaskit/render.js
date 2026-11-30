// atlaskit renderer. Episode dir must contain shots.js exporting { assets: {name: path}, build(T) -> [{t, scene, p, trans}] } and timeline.json + words.json.
// node render.js EPDIR stills t1,t2,... OUT_PREFIX   — PNG stills
// node render.js EPDIR sheet STEP OUT.jpg           — contact sheet every STEP seconds
// node render.js EPDIR video OUT.mp4 [JOBS] [FROM TO] — silent video, parallel chunks
// node render.js EPDIR chunk F0 F1 OUT.mp4          — (internal) one chunk
const path = require('path'), fs = require('fs'), { spawn, execFileSync } = require('child_process');
const K = require('./core'); const S = require('./scenes'); const X = require('./xsec');
const V = require('./video');
const S2 = require('./scenes2'); const S3 = require('./scenes3'); const S4 = require('./scenes4');
const S5 = require('./scenes5');
const S6 = require('./scenes6');
const HOUSE = process.env.HOUSE === '1';
const SC = { ...S, ...S2, ...S3, ...S4, flatmap: S6.flatmap, wcard: S6.wcard, papermap: S6.papermap, cutouts: S6.cutouts, mgzoom: S5.mgzoom, blurcard: S5.blurcard, mapline: S5.mapline, xsec: X.xsec, siphon: X.siphonCloseup, examples: X.examples, sunvalley: require('./scenes7').sunvalley };
// scenes that do not draw overlays themselves get them drawn on top when p.over is set
for (const n of ['stats', 'split', 'bars', 'ratio', 'calendar', 'thermo', 'countdown', 'mythq', 'compare', 'ring', 'river', 'district', 'shaft', 'frost', 'vapour', 'ladder', 'yearbar', 'stove', 'firemap']) if (SC[n]) { const f = SC[n]; SC[n] = (ctx, t, d, p) => { f(ctx, t, d, p); if (p.over) S.overlays(ctx, t, d, p); }; }
const ACC = process.env.ACCENT || '#FFD60A';  // house accent: owner chose yellow like the thumbnails (Nov 26 2026); was coral #E4572E
const RECOL = { '#FFC857': ACC, '#E63946': '#8A9099', '#9CC3FF': '#8FA3B3', '#4D8DFF': '#5B7A8C', '#FF8A3D': ACC, '#E4572E': ACC };
const recolor = o => Array.isArray(o) ? o.map(recolor) : (o && typeof o === 'object') ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === 'string' && RECOL[v] ? RECOL[v] : recolor(v)])) : o;
if (HOUSE) { K.HOUSE.on = true; K.C.yellow = ACC;
  const S5 = require('./scenes5');
  for (const n of ['stats', 'bars', 'chapter', 'ratio', 'versus', 'ladder', 'yearbar', 'calendar', 'split', 'thermo', 'myth', 'countdown', 'mythq', 'compare', 'endq']) if (SC[n]) { const f = SC[n];
    SC[n] = (ctx, t, d, p) => { if (p && p.img) return f(ctx, t, d, p); p = recolor(p); const bg = p._bg && K.IMG[p._bg];
      if (bg) { S5.blurBg(ctx, bg, t, d, { dark: 0.58, blur: 20 }); K.HOUSE.nobg = true; }
      const save = { ice: K.C.ice, iceL: K.C.iceL }; K.C.ice = ACC; K.C.iceL = '#D5DAE0';
      try { f(ctx, t, d, p); } finally { K.HOUSE.nobg = false; Object.assign(K.C, save); } }; }
  // globe -> flat house map
  const sc = v => Array.isArray(v) ? v.map(([tt, x]) => [tt, x * Math.PI / 180]) : v * Math.PI / 180;
  SC.globe = (ctx, t, d, p) => { const pins = [...(p.pins || []), ...(p.labels || []).map(l => ({ ...l, label: l.text }))].map(q => ({ lon: q.lon, lat: q.lat, label: q.label, at: q.at, size: q.small ? 32 : 38, align: q.align, dx: q.dx, dy: q.dy }));
    S6.flatmap(ctx, t, d, { lon: p.lon, lat: p.lat, s: sc(p.R), land: '#2C3540', water: '#141A21', dark: true, islets: p.islets, pins, routes: (p.routes || []).map(r => ({ pts: r.pts, at: r.at, dur: r.dur, color: ACC, label: r.label })) });
    if (p.over) S.overlays(ctx, t, d, { ...p, over: p.over }); }; }
const [, , EPD, MODE, ...ARGS] = process.argv; const EP = path.resolve(EPD);
const TL = JSON.parse(fs.readFileSync(path.join(EP, 'timeline.json'))); const WORDS = JSON.parse(fs.readFileSync(fs.existsSync(path.join(EP, 'words_script.json')) ? path.join(EP, 'words_script.json') : path.join(EP, 'words.json')));
const norm = s => s.toLowerCase().replace(/[^a-z0-9']/g, '');
// T: timing helpers for the episode
const P = Object.fromEntries(TL.paras.map(p => [p.id, p]));
const T = {
  tl: TL, P,
  s: id => P[id].start, e: id => P[id].start + P[id].dur,
  // time of the n-th occurrence (n>=1) of a word in paragraph id; number = fraction of the paragraph
  at(id, w, n = 1) { const p = P[id]; if (typeof w === 'number') return p.start + p.dur * w;
    const ws = WORDS[id] || []; let k = 0; for (const x of ws) if (norm(x.w) === norm(w) && ++k === n) return p.start + x.s;
    console.error('word not found', id, w); return p.start; },
  end: TL.voiceEnd + TL.qcard + TL.endscreen,
  words: id => (WORDS[id] || []).map(x => ({ w: x.w, s: P[id].start + x.s, e: P[id].start + x.e })),
};
const ep = require(path.join(EP, 'shots.js'));
const shots = ep.build(T).sort((a, b) => a.t - b.t);
if (HOUSE) { const CARDS = new Set(['stats', 'bars', 'chapter', 'ratio', 'versus', 'ladder', 'yearbar', 'calendar', 'split', 'thermo', 'myth', 'countdown', 'mythq', 'compare', 'endq']);
  const cdir = path.join(EP, '.cardbg'); fs.mkdirSync(cdir, { recursive: true }); const { execFileSync } = require('child_process');
  const pick = sh => { if (!sh || !sh.p) return null; if (sh.scene === 'photo' && sh.p.img) return sh.p.img;
    if (sh.scene === 'video' && sh.p.file) { const key = 'cardbg_' + path.basename(sh.p.file, '.mp4'); const out = path.join(cdir, key + '.jpg');
      if (!fs.existsSync(out)) try { execFileSync('ffmpeg', ['-v', 'error', '-y', '-ss', String((sh.p.in || 0) + 1), '-i', path.join(EP, sh.p.file), '-frames:v', '1', '-vf', 'scale=960:-2', out]); } catch (e) { return null; }
      if (!fs.existsSync(out)) return null; ep.assets[key] = path.relative(EP, out); return key; } return null; };
  shots.forEach((s, i) => { if (!CARDS.has(s.scene) || (s.p && s.p.img)) return; let k = null;
    for (let j = i - 1; j >= 0 && !k; j--) k = pick(shots[j]); for (let j = i + 1; j < shots.length && !k; j++) k = pick(shots[j]); if (k) s.p._bg = k; }); }
shots.forEach((s, i) => { s.end = i + 1 < shots.length ? shots[i + 1].t : T.end; s.d = s.end - s.t; if (!SC[s.scene]) throw new Error('no scene ' + s.scene); });
// auto-split long shots of photo/video/diagram into parts with a hard cut and a different framing (punch-in), time continues
// usage check: each photo/clip at most 2 times, never back to back
{ const cnt = {}; let last = null; for (const s of shots) { const k = s.p && (s.p.img || s.p.file); if (!k) { last = null; continue; } cnt[k] = (cnt[k] || 0) + 1; if (k === last) console.error('WARN back-to-back', k, s.t.toFixed(1)); last = k; }
  for (const [k, n] of Object.entries(cnt)) if (n > 2) console.error('WARN used', n, 'times:', k); }
const SMOOTH = process.env.SMOOTH === '1' || ep.smooth;
if (ep.splitOver && !SMOOTH) { const SPL = ['photo', 'video', 'xsec', 'sat', 'siphon']; const res = [];
  for (const s of shots) { if (!SPL.includes(s.scene) || s.d <= ep.splitOver) { res.push(s); continue; }
    const n = Math.ceil(s.d / (ep.splitTo || 6)); const part = s.d / n;
    for (let k = 0; k < n; k++) { const pk = k % 2 ? { ...s.p, _punch: 1.22, _fx: 0.35 + 0.3 * (k % 4 === 1 ? 1 : 0), _fy: 0.45 } : { ...s.p, _punch: 1, _fx: 0.5, _fy: 0.5 };
      res.push({ ...s, t: s.t + k * part, end: s.t + (k + 1) * part, d: part, p: pk, off: k * part, dd: s.d, trans: k ? 'cut' : s.trans, _parent: s }); } }
  shots.length = 0; shots.push(...res); }
const DUR = T.end, NF = Math.ceil(DUR * K.FPS);
const XF = SMOOTH ? 0.6 : 0.5; // crossfade seconds
const TT = HOUSE ? (shots.find(s => s.scene === 'title') || { t: 0 }).t : 0;
shots.forEach((s, i) => { if (!s.trans) s.trans = ep.defaultTrans || 'fade'; if (HOUSE && s.t < TT && i > 0) s.trans = 'hardcut'; if (SMOOTH && i > 0 && s.scene !== 'chapter' && shots[i - 1].scene !== 'chapter' && s.trans !== 'hardcut') s.trans = 'fade'; if (s.trans === 'hardcut') s.trans = 'cut'; });
let cvA, cvB;
function drawShot(ctx, s, time) { ctx.save(); SC[s.scene](ctx, time - s.t + (s.off || 0), s.dd || s.d, s.p || {}); ctx.restore(); }
async function frame(ctx, time) {
  let i = shots.findIndex(s => time >= s.t && time < s.end); if (i < 0) i = shots.length - 1; const s = shots[i];
  const lt0 = time - s.t, need = [s]; if (i > 0 && lt0 < XF && s.trans !== 'cut') need.push(shots[i - 1]);
  for (const x of need) await V.prepare(x, time, EP); V.release(need);
  drawShot(ctx, s, time);
  const lt = time - s.t; if (i > 0 && lt < XF && s.trans !== 'cut') { // dissolve from previous shot
    const pv = shots[i - 1]; if (!cvB) cvB = K.createCanvas(K.W, K.H); const b = cvB.getContext('2d'); drawShot(b, pv, time);
    ctx.save(); ctx.globalAlpha = 1 - K.E.sine(lt / XF); ctx.drawImage(cvB, 0, 0); ctx.restore(); }
  // global fade from black at start, to black at end
  const fin = K.clamp(time / 0.6), fout = K.clamp((DUR - time) / 1.0); if (fin < 1 || fout < 1) { ctx.fillStyle = `rgba(0,0,0,${1 - Math.min(fin, fout)})`; ctx.fillRect(0, 0, K.W, K.H); }
}
async function main() {
  if (MODE === 'cues') { fs.writeFileSync(ARGS[0], JSON.stringify({ dur: DUR, shots: shots.filter(s => !s.off).map(s => ({ t: +s.t.toFixed(3), scene: s.scene, sfx: s.p && s.p.sfx, amb: s.p && s.p.amb })), cuts: shots.map(s => +s.t.toFixed(3)) })); return; }
  await K.preload(Object.fromEntries(Object.entries(ep.assets).map(([k, f]) => [k, path.resolve(EP, f)])));
  const cv = K.createCanvas(K.W, K.H), ctx = cv.getContext('2d');
  if (MODE === 'shots') { fs.writeFileSync(ARGS[0], JSON.stringify(shots.filter(s => !s.off).map(s => ({ t: +s.t.toFixed(3), scene: s.scene, p: s.p })))); return; } // full shot list (for credits)
  if (MODE === 'stills') { for (const ts of ARGS[0].split(',')) { await frame(ctx, +ts); fs.writeFileSync(`${ARGS[1]}_${(+ts).toFixed(1)}.png`, cv.toBuffer('image/png')); } return; }
  if (MODE === 'sheet') { const step = +ARGS[0], out = ARGS[1], cols = 6, tw = 320, th = 180; const n = Math.floor(DUR / step); const sh = K.createCanvas(cols * tw, Math.ceil(n / cols) * (th + 22)); const sc = sh.getContext('2d');
    sc.fillStyle = '#000'; sc.fillRect(0, 0, sh.width, sh.height);
    for (let i = 0; i < n; i++) { const ts = i * step + 0.01; await frame(ctx, ts); sc.drawImage(cv, (i % cols) * tw, Math.floor(i / cols) * (th + 22), tw, th);
      sc.fillStyle = '#fff'; sc.font = '16px JBMono'; sc.fillText(`${Math.floor(ts / 60)}:${String(Math.floor(ts % 60)).padStart(2, '0')}`, (i % cols) * tw + 4, Math.floor(i / cols) * (th + 22) + th + 17); }
    fs.writeFileSync(out, sh.toBuffer('image/jpeg', 82)); return; }
  if (MODE === 'chunk') { const [f0, f1, out] = [+ARGS[0], +ARGS[1], ARGS[2]];
    const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${K.W}x${K.H}`, '-r', String(K.FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', process.env.CHUNK_CRF || '18', ...(process.env.CHUNK_MAXRATE ? ['-maxrate', process.env.CHUNK_MAXRATE, '-bufsize', '8000k'] : []), '-pix_fmt', 'yuv420p', out], { stdio: ['pipe', 'inherit', 'inherit'] });
    process.on('unhandledRejection', e => { console.error(e); process.exit(2); });
    for (let f = f0; f < f1; f++) { await frame(ctx, f / K.FPS); const buf = Buffer.from(ctx.getImageData(0, 0, K.W, K.H).data.buffer); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); }
    ff.stdin.end(); await new Promise(r => ff.on('close', r)); return; }
  if (MODE === 'video') { const out = ARGS[0], jobs = +(ARGS[1] || 4); const from = ARGS[2] ? Math.floor(+ARGS[2] * K.FPS) : 0, to = ARGS[3] ? Math.ceil(+ARGS[3] * K.FPS) : NF;
    const tmp = out + '_parts'; fs.mkdirSync(tmp, { recursive: true }); const per = Math.ceil((to - from) / jobs); const parts = [];
    await Promise.all(Array.from({ length: jobs }, (_, j) => { const a = from + j * per, b = Math.min(to, a + per); const o = path.join(tmp, `p${j}.mp4`); parts.push(o);
      return new Promise((r, rej) => spawn('node', [__filename, EPD, 'chunk', a, b, o], { stdio: 'inherit' }).on('close', (c, sig) => (c || sig) ? rej(new Error('chunk ' + j + ' failed (' + (c || sig) + ')')) : r())); }));
    // a chunk killed mid-way (e.g. out of memory) can leave a short file: check every part's length before joining
    parts.forEach((pp, j) => { const a = from + j * per, b = Math.min(to, a + per); const d = +execFileSync('ffprobe', ['-v', '0', '-show_entries', 'format=duration', '-of', 'csv=p=0', pp]).toString().trim(); if (!(d >= (b - a) / K.FPS - 0.5)) throw new Error('part ' + j + ' too short: ' + d + ' s of ' + ((b - a) / K.FPS).toFixed(1)); });
    fs.writeFileSync(path.join(tmp, 'list.txt'), parts.map(p => `file '${path.resolve(p)}'`).join('\n'));
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', path.join(tmp, 'list.txt'), '-c', 'copy', out]); fs.rmSync(tmp, { recursive: true });
    console.log('video', out, (to - from) / K.FPS, 's'); return; }
}
main().then(() => { V.release([]); process.exit(0); }).catch(e => { console.error(e); process.exit(1); });
module.exports = { T };
