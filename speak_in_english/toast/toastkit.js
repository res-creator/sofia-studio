// @speak_in_english — "Office toast" kit: cast, props, the office-party set and the channel UI
// (level bar, level cards, speech bubbles with translation, lesson cards, yellow captions, end screen).
// Look: hirkit rig + motivated warm party light, depth of field on the background, camera moves.
const { createCanvas, GlobalFonts } = require('@napi-rs/canvas');
const path = require('path');
const K = require('../../tests/mcd_collage/kit');
const R = require('../../hirkit/rig');
const LT = require('../../hirkit/light');
const PP = require('../../howitsrun_style/people');
const { clamp, lerp, seg, E, rr, hash } = K;
const { INK, shade, fillStroke, ell, tube } = R;

const FD = path.join(__dirname, '../../node_modules/@fontsource/');
for (const w of [500, 700, 800, 900]) {
  GlobalFonts.registerFromPath(FD + `rubik/files/rubik-latin-${w}-normal.woff2`, 'RubL' + w);
  GlobalFonts.registerFromPath(FD + `rubik/files/rubik-cyrillic-${w}-normal.woff2`, 'RubC' + w);
}
const FONT = w => `RubL${w}, RubC${w}`;
const W = 1080, H = 1920;

// ---------- palette ----------
const UI = { cream: '#FFF8EC', ink: '#2B2A27', pink: '#E6457A', yellow: '#FFD23F', green: '#4E6B2E', shadow: 'rgba(40,25,20,0.28)' };
const LEVELS = [
  { id: 'A1', name: 'BEGINNER', col: '#8CC152' }, { id: 'A2', name: 'ELEMENTARY', col: '#5DAE5B' },
  { id: 'B1', name: 'INTERMEDIATE', col: '#F5A623' }, { id: 'B2', name: 'UPPER-INTERMEDIATE', col: '#EE7E2D' },
  { id: 'C1', name: 'ADVANCED', col: '#EC4E8B' }, { id: 'C2', name: 'PROFICIENT', col: '#8E5BD6' },
];

// ---------- cast ----------
const LOOK = {
  her: { skin: '#F2C9AC', hair: '#3B2418', hairStyle: 'bob', top: '#8E1F35', cuff: '#7A1A2D', skirt: '#8E1F35', pants: '#3A2A30', shoes: '#1E1A1C', sole: '#111', stripe: '#D9A441', iris: '#4A2A18', brow: '#2E1A10', lips: '#B23A48' },
  boss: { skin: '#EDC0A0', hair: '#8C7B6E', hairStyle: 'bald', top: '#7D8794', cuff: '#6C7682', shirt: '#FFFDF8', pants: '#5E6672', shoes: '#1C1C1C', iris: '#3D5A7A', brow: '#6E5E52', glasses: true },
  tom: { skin: '#C98E66', hair: '#2A1C14', hairStyle: 'curly', top: '#3F7F8C', cuff: '#356C78', pants: '#3A3F4F', shoes: '#F4F1E8', sole: '#C9C1B1', iris: '#2A1A10', brow: '#1E120C' },
  linda: { skin: '#F4D2B8', hair: '#C9713C', hairStyle: 'bun', top: '#F2D25C', cuff: '#E0BE44', skirt: '#4B5D9B', pants: '#5B4A44', shoes: '#6A3A2A', iris: '#3D6B4A', brow: '#9A5228' },
  big: { skin: '#D9A27E', hair: '#4A3426', hairStyle: 'short', top: '#B5463C', cuff: '#9C3B33', pants: '#3E4F78', shoes: '#2A2A2A', iris: '#3A2414', brow: '#3A2414', beard: true },
};
const CROWD = [
  { skin: '#E8B48F', hair: '#5A3A22', hairStyle: 'short', top: '#5B8DD6', pants: '#3E4F78', shoes: '#222' },
  { skin: '#F0C3A2', hair: '#C9A24A', hairStyle: 'long', top: '#3FA58E', skirt: '#2F5E55', pants: '#333', shoes: '#222' },
  { skin: '#8D5A3C', hair: '#1A120C', hairStyle: 'short', top: '#E8E2D4', shirt: '#FFFFFF', pants: '#4A4F57', shoes: '#222' },
  { skin: '#F2C9AC', hair: '#7A4A2A', hairStyle: 'bun', top: '#B66BC4', skirt: '#5A3A6A', pants: '#333', shoes: '#222' },
  { skin: '#D9A27E', hair: '#2A1E16', hairStyle: 'curly', top: '#E0A13C', pants: '#5A4A3A', shoes: '#222' },
  { skin: '#E3B08C', hair: '#9A9A9A', hairStyle: 'short', top: '#7A5C8E', pants: '#3A3A44', shoes: '#222', glasses: true },
];
const RIM = { dir: [-1, -0.5], color: '#FFE2B0', w: 8, a: 0.85 };
const RIM_R = { dir: [1, -0.5], color: '#FFD7A0', w: 7, a: 0.7 };

// ---------- props (drawn at the hand, upright) ----------
function canape(ctx, s = 1) { ctx.save(); ctx.scale(s, s); rr(ctx, -20, -12, 40, 12, 4); fillStroke(ctx, '#E9C27A', 3.5);
  ell(ctx, -4, -18, 14, 8); fillStroke(ctx, '#F4F1E8', 3); ell(ctx, 6, -24, 7, 6); fillStroke(ctx, '#E6457A', 3); ctx.beginPath(); ctx.moveTo(-10, -22); ctx.lineTo(-2, -30); ctx.lineWidth = 3; ctx.strokeStyle = '#3E9B4F'; ctx.stroke(); ctx.restore(); }
function flute(ctx, s = 1, fill = 0.8, tilt = 0) { // champagne glass, base at 0
  ctx.save(); ctx.scale(s, s); ctx.rotate(tilt);
  ctx.beginPath(); ctx.moveTo(-15, -112); ctx.lineTo(15, -112); ctx.quadraticCurveTo(14, -58, 3, -46); ctx.lineTo(-3, -46); ctx.quadraticCurveTo(-14, -58, -15, -112); ctx.closePath();
  ctx.fillStyle = 'rgba(235,245,255,0.55)'; ctx.fill();
  if (fill > 0) { ctx.save(); ctx.clip(); const y = -50 - 60 * fill; ctx.fillStyle = '#F7D774'; ctx.fillRect(-20, y, 40, 70); ctx.fillStyle = '#FFF4C8'; ctx.fillRect(-20, y, 40, 4); ctx.restore(); }
  ctx.lineWidth = 3.5; ctx.strokeStyle = INK; ctx.stroke();
  tube(ctx, [[0, -46], [0, -6]], 6, '#EEF4FA', 3); ell(ctx, 0, -3, 18, 5); fillStroke(ctx, '#EEF4FA', 3);
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-8, -104); ctx.lineTo(-7, -70); ctx.stroke(); ctx.restore(); }
function glasses4(n, fill = 0.8) { return ctx => { for (let i = n - 1; i >= 0; i--) { ctx.save(); ctx.translate(-26 + i * 17, -i * 4); ctx.rotate(-0.12 + i * 0.09); flute(ctx, 0.95, fill); ctx.restore(); } }; }
function mic(ctx, s = 1) { ctx.save(); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-9, -70); ctx.lineTo(9, -70); ctx.lineTo(6, 10); ctx.lineTo(-6, 10); ctx.closePath(); fillStroke(ctx, '#2C2C34', 3.5);
  ell(ctx, 0, -88, 21, 23); fillStroke(ctx, '#B9BDC6', 3.5); ctx.strokeStyle = '#7C818C'; ctx.lineWidth = 2; for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * 7, -108); ctx.lineTo(i * 7, -68); ctx.stroke(); } ctx.restore(); }
function bottle(ctx, s = 1, tilt = 0) { ctx.save(); ctx.scale(s, s); ctx.rotate(tilt); rr(ctx, -16, -90, 32, 100, 9); fillStroke(ctx, '#2F5D3A', 3.5); rr(ctx, -7, -130, 14, 44, 4); fillStroke(ctx, '#2F5D3A', 3.5);
  rr(ctx, -8, -136, 16, 14, 3); fillStroke(ctx, '#D9A441', 3); rr(ctx, -14, -60, 28, 34, 3); fillStroke(ctx, '#F4E6C0', 2.5); ctx.restore(); }
function phone(ctx, s = 1) { ctx.save(); ctx.scale(s, s); rr(ctx, -16, -58, 32, 58, 6); fillStroke(ctx, '#222', 3.5); ctx.fillStyle = '#9FD3FF'; ctx.fillRect(-11, -52, 22, 44); ctx.fillStyle = '#E63946'; ell(ctx, 0, -14, 4, 4); ctx.fill(); ctx.restore(); }
function ideaCard(ctx, s = 1) { ctx.save(); ctx.scale(s, s); ctx.rotate(-0.08); rr(ctx, -60, -84, 120, 84, 6); fillStroke(ctx, '#FFFDF5', 3.5);
  ctx.font = `17px ${FONT(900)}`; ctx.fillStyle = INK; ctx.textAlign = 'center'; { const m = ctx.getTransform(); ctx.save(); if (m.a * m.d - m.b * m.c < 0) ctx.scale(-1, 1); ctx.fillText('TOAST IDEAS', 0, -62); ctx.restore(); } ctx.strokeStyle = '#9FB8D6'; ctx.lineWidth = 2;
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-48, -44 + i * 14); ctx.lineTo(48, -44 + i * 14); ctx.stroke(); } ctx.restore(); }

// ---------- the set ----------
// world space = 1080 x 1920; floor line at y 1500, main cast feet at y 1660
const FLOOR = 1500, FEET = 1660;
function bulbs(t) { const out = []; for (let k = 0; k < 2; k++) for (let i = 0; i <= 18; i++) { const u = i / 18, x = -60 + u * 1200, y = 470 + k * 170 + Math.sin(u * Math.PI * 3) * 60 + Math.sin(u * Math.PI) * 40;
  out.push([x, y, ['#FFD86B', '#FF7B7B', '#7BD8FF', '#9CFF8A', '#FFB86B'][(i + k * 2) % 5], 0.65 + 0.35 * Math.sin(t * 3 + i * 1.7 + k)]); } return out; }
function drawWall(ctx) {
  let g = ctx.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#24324A'); g.addColorStop(1, '#3E4C63'); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, FLOOR + 400);
  // windows: night city with snow
  for (const wx of [-120, 330, 780]) { const ww = 380, wy = 640, wh = 640;
    g = ctx.createLinearGradient(0, wy, 0, wy + wh); g.addColorStop(0, '#0F1B33'); g.addColorStop(1, '#2A3D66'); ctx.fillStyle = g; ctx.fillRect(wx, wy, ww, wh);
    for (let i = 0; i < 9; i++) { const bx = wx + 10 + i * 42 + (hash(i + wx) - 0.5) * 10, bh = 200 + hash(i * 7 + wx) * 360; ctx.fillStyle = i % 2 ? '#1B2847' : '#22325A'; ctx.fillRect(bx, wy + wh - bh, 40, bh);
      for (let r = 0; r < bh / 34 - 1; r++) for (let c = 0; c < 2; c++) if (hash(i * 31 + r * 7 + c + wx) > 0.5) { ctx.fillStyle = 'rgba(255,214,120,0.85)'; ctx.fillRect(bx + 7 + c * 16, wy + wh - bh + 14 + r * 34, 9, 14); } }
    ctx.lineWidth = 16; ctx.strokeStyle = '#1A2233'; ctx.strokeRect(wx, wy, ww, wh); ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(wx + ww / 2, wy); ctx.lineTo(wx + ww / 2, wy + wh); ctx.moveTo(wx, wy + wh * 0.45); ctx.lineTo(wx + ww, wy + wh * 0.45); ctx.stroke(); }
  // banner HAPPY NEW YEAR! as paper bunting flags
  const word = 'HAPPY NEW YEAR!'; ctx.strokeStyle = '#E8D9B5'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(40, 520); ctx.quadraticCurveTo(W / 2, 620, W - 40, 520); ctx.stroke();
  [...word].forEach((ch, i) => { const u = (i + 0.5) / word.length, x = 40 + u * (W - 80), y = 520 + 4 * u * (1 - u) * 100 * 0.98; if (ch === ' ') return;
    ctx.save(); ctx.translate(x, y); ctx.beginPath(); ctx.moveTo(-30, 0); ctx.lineTo(30, 0); ctx.lineTo(0, 84); ctx.closePath(); fillStroke(ctx, ['#E6457A', '#FFD23F', '#3FA58E', '#F5A623'][i % 4], 4);
    ctx.font = `40px ${FONT(900)}`; ctx.fillStyle = '#FFFDF5'; ctx.textAlign = 'center'; ctx.fillText(ch, 0, 44); ctx.restore(); });
  // floor
  g = ctx.createLinearGradient(0, FLOOR, 0, H + 300); g.addColorStop(0, '#5A3E33'); g.addColorStop(1, '#3A271F'); ctx.fillStyle = g; ctx.fillRect(-400, FLOOR, W + 800, H + 400 - FLOOR);
  ctx.strokeStyle = 'rgba(0,0,0,0.18)'; ctx.lineWidth = 4; for (let i = -6; i < 14; i++) { ctx.beginPath(); ctx.moveTo(W / 2 + i * 70, FLOOR); ctx.lineTo(W / 2 + (i - 6.5) * 260, H + 300); ctx.stroke(); }
  ctx.fillStyle = '#2A1E1A'; ctx.fillRect(-400, FLOOR - 14, W + 800, 18);
  // christmas tree (right)
  ctx.save(); ctx.translate(1010, FLOOR + 10);
  for (let i = 0; i < 4; i++) { const w0 = 260 - i * 50, y0 = -i * 170; ctx.beginPath(); ctx.moveTo(-w0, y0); ctx.lineTo(w0, y0); ctx.lineTo(0, y0 - 300); ctx.closePath(); fillStroke(ctx, i % 2 ? '#2E7D4F' : '#276B44', 6); }
  for (let i = 0; i < 16; i++) { ell(ctx, (hash(i) - 0.5) * (360 - hash(i + 3) * 200), -60 - hash(i + 9) * 620, 14, 14); fillStroke(ctx, ['#E63946', '#FFD23F', '#7BD8FF'][i % 3], 4); }
  ctx.save(); ctx.translate(0, -905); ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 22 : 50; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.closePath(); fillStroke(ctx, '#FFD23F', 5); ctx.restore();
  rr(ctx, -40, 0, 80, 60, 6); fillStroke(ctx, '#7A4A2A', 5); ctx.restore();
  // snack table (left) with punch bowl and trays
  ctx.save(); ctx.translate(40, FLOOR - 40); rr(ctx, -200, 0, 420, 30, 8); fillStroke(ctx, '#F4EEDF', 5); ctx.fillStyle = '#E6457A'; ctx.fillRect(-196, 26, 412, 120); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.strokeRect(-196, 26, 412, 120);
  ell(ctx, 120, -30, 80, 40); fillStroke(ctx, '#E8F2FA', 5); ell(ctx, 120, -48, 70, 16); fillStroke(ctx, '#D7354F', 4);
  for (let i = 0; i < 2; i++) { ell(ctx, -120 + i * 110, -6, 60, 14); fillStroke(ctx, '#C9CDD6', 4); for (let j = 0; j < 4; j++) { ctx.save(); ctx.translate(-150 + i * 110 + j * 20, -12); canape(ctx, 0.7); ctx.restore(); } }
  ctx.restore();
}
function drawBulbs(ctx, t, glowOnly = false) {
  const B = bulbs(t);
  if (!glowOnly) { ctx.strokeStyle = '#1A1A1A'; ctx.lineWidth = 3; for (let k = 0; k < 2; k++) { ctx.beginPath(); B.slice(k * 19, k * 19 + 19).forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); }
    for (const [x, y, c] of B) { ell(ctx, x, y + 12, 9, 13); fillStroke(ctx, c, 3); } }
  for (const [x, y, c, a] of B) LT.glow(ctx, x, y + 12, 60, c, 0.35 * a);
}
// crowd figures in the back row (they react: idle / point at the heroine / look at the boss / cheer)
const CROWD_POS = [[90, 0.78, 1], [250, 0.74, 1], [520, 0.7, 1], [700, 0.72, -1], [860, 0.76, -1], [980, 0.8, -1]];
function crowdPose(i, mode, t, tx) {
  const sw = Math.sin(t * 1.6 + i * 1.3) * 6, face = mode === 'cheer' ? R.expr('grin') : mode === 'point' ? R.expr('surprised') : mode === 'gasp' ? R.expr('shocked') : R.expr('smile');
  const base = { face: { ...face, look: [0.6, 0] }, hip: [0, -256 + sw * 0.2], lean: 0.02 };
  if (mode === 'point') return { ...base, armN: { hand: [170, -400 + (i % 2) * 30], grip: 'point' }, armF: { hand: [20, -260], grip: 'hold', item: c => flute(c, 0.9, 0.7) } };
  if (mode === 'cheer') return { ...base, armN: { hand: [60, -620 - sw * 3], grip: 'hold', elbowUp: true, item: c => flute(c, 0.9, 0.7) }, armF: { hand: [-10, -560], grip: 'open', elbowUp: true } };
  return { ...base, armN: { hand: [70, -300 + sw], grip: 'hold', item: c => flute(c, 0.9, 0.7) }, armF: { hand: [-10, -250], grip: 'relax' } };
}
function drawCrowd(ctx, t, mode, faceTo) {
  CROWD_POS.forEach(([x, s, f], i) => { let facing = f; if (faceTo != null) facing = faceTo > x ? 1 : -1;
    R.figure(ctx, x, FLOOR + 40, s, facing, CROWD[i], crowdPose(i, mode, t)); });
}

// ---------- camera ----------
function applyCam(ctx, c) { ctx.translate(W / 2, H / 2); ctx.scale(c.z, c.z); ctx.rotate(c.r || 0); ctx.translate(-c.x, -c.y); }
function camLerp(a, b, u) { return { x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u), z: Math.exp(lerp(Math.log(a.z), Math.log(b.z), u)), r: lerp(a.r || 0, b.r || 0, u) }; }

// ---------- text helpers ----------
function wrap(ctx, text, maxW) { const words = text.split(' '), lines = []; let cur = '';
  for (const w of words) { const t = cur ? cur + ' ' + w : w; if (ctx.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t; } if (cur) lines.push(cur); return lines; }
function outlined(ctx, text, x, y, fill, stroke = UI.ink, lw = 10) { ctx.lineJoin = 'round'; ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.strokeText(text, x, y); ctx.fillStyle = fill; ctx.fillText(text, x, y); }
function card(ctx, x, y, w, h, r = 28, fill = UI.cream, lw = 5) { ctx.save(); ctx.fillStyle = UI.shadow; rr(ctx, x + 8, y + 10, w, h, r); ctx.fill(); rr(ctx, x, y, w, h, r); ctx.fillStyle = fill; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = UI.ink; ctx.stroke(); ctx.restore(); }

// ---------- UI: level bar ----------
function levelBar(ctx, active, a = 1, done = active) { // active: index or -1
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; const pw = 140, ph = 58, gap = 12, x0 = (W - (6 * pw + 5 * gap)) / 2, y = 96;
  ctx.fillStyle = 'rgba(255,248,236,0.75)'; rr(ctx, x0 - 14, y - 12, 6 * pw + 5 * gap + 28, ph + 24, 41); ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = UI.ink; ctx.stroke();
  LEVELS.forEach((L, i) => { const x = x0 + i * (pw + gap), isA = i === active, isD = i < done;
    rr(ctx, x, y, pw, ph, 29); ctx.fillStyle = isA ? L.col : isD ? UI.green : UI.cream; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = UI.ink; ctx.stroke();
    ctx.font = `34px ${FONT(900)}`; ctx.textAlign = 'center'; ctx.fillStyle = isA || isD ? '#FFFFFF' : UI.ink; ctx.fillText(L.id, x + pw / 2, y + 42);
    if (isD && !isA) { ell(ctx, x + pw - 14, y + 8, 10, 10); ctx.fillStyle = UI.yellow; ctx.fill(); ctx.lineWidth = 3; ctx.stroke(); } });
  ctx.restore();
}
// full-screen level title card ("уровень / A1 / BEGINNER") on a coloured burst
function levelCard(ctx, i, u, t) {
  const L = LEVELS[i], k = E.back(clamp(u / 0.35)), out = clamp((u - 0.82) / 0.18);
  ctx.save(); ctx.globalAlpha = 1 - out; ctx.fillStyle = L.col; ctx.fillRect(0, 0, W, H);
  ctx.translate(W / 2, H / 2); ctx.save(); ctx.rotate(t * 0.15); ctx.fillStyle = 'rgba(255,255,255,0.16)';
  for (let r = 0; r < 18; r++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 1600, r * Math.PI / 9, r * Math.PI / 9 + Math.PI / 18); ctx.closePath(); ctx.fill(); } ctx.restore();
  ctx.scale(0.4 + 0.6 * k, 0.4 + 0.6 * k); ctx.textAlign = 'center';
  ctx.font = `46px ${FONT(800)}`; ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.fillText('уровень', 0, -190);
  ctx.font = `300px ${FONT(900)}`; ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillText(L.id, 10, 110); outlined(ctx, L.id, 0, 96, '#FFFFFF', UI.ink, 16);
  ctx.font = `50px ${FONT(800)}`; ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.fillText(L.name, 0, 190); ctx.restore();
}
// speech bubble: English typed in sync with the voice, translation below, name tag, tail toward the speaker
function bubble(ctx, o) { // { en, ru, shown (0..1 words), tag, tagCol, tailX, a, y }
  if (o.a <= 0) return; const x = 50, w = W - 100, pad = 36;
  ctx.save(); ctx.font = `50px ${FONT(700)}`; const enL = wrap(ctx, o.en, w - pad * 2); ctx.font = `34px ${FONT(500)}`; const ruL = o.ru ? wrap(ctx, o.ru, w - pad * 2) : [];
  const h = pad * 2 + enL.length * 62 + (ruL.length ? 30 + ruL.length * 44 : 0), y = o.y ?? 232, sc = 0.85 + 0.15 * E.back(clamp(o.a));
  ctx.globalAlpha = clamp(o.a * 1.5); ctx.translate(W / 2, y + h / 2); ctx.scale(sc, sc); ctx.translate(-W / 2, -(y + h / 2));
  card(ctx, x, y, w, h, 34);
  if (o.tailX != null) { const tx = clamp(o.tailX, x + 80, x + w - 80); ctx.beginPath(); ctx.moveTo(tx - 30, y + h - 3); ctx.lineTo(tx + (o.tailDir || 0) * 30, y + h + 52); ctx.lineTo(tx + 30, y + h - 3); ctx.fillStyle = UI.cream; ctx.fill();
    ctx.lineWidth = 5; ctx.strokeStyle = UI.ink; ctx.beginPath(); ctx.moveTo(tx - 30, y + h - 1); ctx.lineTo(tx + (o.tailDir || 0) * 30, y + h + 52); ctx.lineTo(tx + 30, y + h - 1); ctx.stroke(); }
  // typed English: words revealed by count
  const all = o.en.split(' '), nShow = Math.ceil(all.length * clamp(o.shown)); let k = 0;
  ctx.font = `50px ${FONT(700)}`; ctx.textAlign = 'left'; ctx.fillStyle = UI.ink;
  enL.forEach((ln, li) => { const ws = ln.split(' '); let xx = x + pad; ws.forEach(wd => { if (k < nShow) ctx.fillText(wd, xx, y + pad + 46 + li * 62); xx += ctx.measureText(wd + ' ').width; k++; }); });
  if (ruL.length) { const yy = y + pad + enL.length * 62 + 4; ctx.strokeStyle = 'rgba(43,42,39,0.18)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x + pad, yy); ctx.lineTo(x + w - pad, yy); ctx.stroke();
    ctx.globalAlpha *= clamp((o.shown - 0.15) * 2); ctx.font = `34px ${FONT(500)}`; ctx.fillStyle = UI.pink; ruL.forEach((ln, i) => ctx.fillText(ln, x + pad, yy + 44 + i * 44)); }
  ctx.restore();
  if (o.tag) { ctx.save(); ctx.globalAlpha = clamp(o.a * 1.5); ctx.font = `28px ${FONT(900)}`; const tw = ctx.measureText(o.tag).width + 36; rr(ctx, x + w - tw - 30, (o.y ?? 232) - 22, tw, 44, 22); ctx.fillStyle = o.tagCol || UI.green; ctx.fill();
    ctx.lineWidth = 4; ctx.strokeStyle = UI.ink; ctx.stroke(); ctx.fillStyle = '#FFF'; ctx.textAlign = 'center'; ctx.fillText(o.tag, x + w - tw / 2 - 30, (o.y ?? 232) + 10); ctx.restore(); }
}
// lesson card: tab "A2 · УРОК", then rows [{ type: 'wrong'|'right'|'pill'|'text'|'small', text, ru }]
function lessonCard(ctx, lvl, rows, a, extra) {
  if (a <= 0) return; const L = LEVELS[lvl], x = 50, w = W - 100, y = 232;
  let h = 50; for (const r of rows) h += r.type === 'small' ? 50 : r.type === 'text' ? 64 : (r.ru && r.type !== 'pill') ? 122 : 92; h += 10;
  ctx.save(); ctx.globalAlpha = clamp(a * 1.5); const sc = 0.88 + 0.12 * E.back(clamp(a)); ctx.translate(W / 2, y); ctx.scale(sc, sc); ctx.translate(-W / 2, -y);
  card(ctx, x, y, w, h, 30);
  ctx.font = `28px ${FONT(900)}`; const tag = `${L.id} · УРОК`, tw = ctx.measureText(tag).width + 40; rr(ctx, x + 24, y - 24, tw, 48, 24); ctx.fillStyle = L.col; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = UI.ink; ctx.stroke();
  ctx.fillStyle = '#FFF'; ctx.textAlign = 'center'; ctx.fillText(tag, x + 24 + tw / 2, y + 10); ctx.textAlign = 'left';
  let yy = y + 50;
  rows.forEach((r, i) => { const ra = clamp((a * rows.length * 1.2) - i * 0.9); ctx.save(); ctx.globalAlpha *= ra;
    if (r.type === 'wrong' || r.type === 'right') { const ok = r.type === 'right'; ell(ctx, x + 56, yy + 34, 24, 24); ctx.fillStyle = ok ? '#43A047' : '#E53935'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#FFF'; ctx.lineCap = 'round'; ctx.beginPath();
      if (ok) { ctx.moveTo(x + 44, yy + 35); ctx.lineTo(x + 53, yy + 45); ctx.lineTo(x + 69, yy + 24); } else { ctx.moveTo(x + 46, yy + 24); ctx.lineTo(x + 66, yy + 44); ctx.moveTo(x + 66, yy + 24); ctx.lineTo(x + 46, yy + 44); } ctx.stroke();
      ctx.font = `46px ${FONT(800)}`; ctx.fillStyle = ok ? UI.ink : '#9A9590'; ctx.fillText(r.text, x + 100, yy + 50);
      if (!ok) { const tw2 = ctx.measureText(r.text).width; ctx.strokeStyle = '#E53935'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x + 96, yy + 34); ctx.lineTo(x + 104 + tw2, yy + 34); ctx.stroke(); }
      if (r.ru) { ctx.font = `30px ${FONT(500)}`; ctx.fillStyle = UI.pink; ctx.fillText(r.ru, x + 100 + (ok ? 0 : 0), yy + 86); yy += 30; }
      yy += 92; }
    else if (r.type === 'pill') { ctx.font = `44px ${FONT(800)}`; const tw2 = ctx.measureText(r.text).width + 40; rr(ctx, x + 36, yy + 6, tw2, 66, 18); ctx.fillStyle = UI.pink; ctx.fill(); ctx.fillStyle = '#FFF'; ctx.fillText(r.text, x + 56, yy + 54);
      if (r.ru) { ctx.font = `40px ${FONT(800)}`; ctx.fillStyle = UI.ink; ctx.fillText('= ' + r.ru, x + 56 + tw2, yy + 54); } yy += 92; }
    else if (r.type === 'text') { ctx.font = `40px ${FONT(800)}`; ctx.fillStyle = r.col || UI.ink; ctx.fillText(r.text, x + 40, yy + 46); yy += 64; }
    else { ctx.font = `32px ${FONT(500)}`; ctx.fillStyle = r.col || '#6A6560'; ctx.fillText(r.text, x + 40, yy + 36); yy += 50; }
    ctx.restore(); });
  if (extra) extra(ctx, x, y, w, h);
  ctx.restore();
}
// yellow kinetic caption (narrator chunk), one short phrase at a time
function caption(ctx, text, u, y = 1300, col = UI.yellow) {
  if (!text) return; ctx.save(); const k = E.back(clamp(u / 0.18)); ctx.translate(W / 2, y); ctx.rotate(-0.035); ctx.scale(0.7 + 0.3 * k, 0.7 + 0.3 * k);
  let fs = 74; ctx.font = `${fs}px ${FONT(900)}`; while (ctx.measureText(text).width > W - 120 && fs > 40) { fs -= 4; ctx.font = `${fs}px ${FONT(900)}`; }
  ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillText(text, 5, 8); outlined(ctx, text, 0, 0, col, UI.ink, 14); ctx.restore();
}
function watermark(ctx) { ctx.save(); ctx.font = `26px ${FONT(700)}`; const t = '@speak_in_english', tw = ctx.measureText(t).width + 34; ctx.globalAlpha = 0.9;
  rr(ctx, (W - tw) / 2, 1560, tw, 44, 22); ctx.fillStyle = 'rgba(43,42,39,0.55)'; ctx.fill(); ctx.fillStyle = '#FFF'; ctx.textAlign = 'center'; ctx.fillText(t, W / 2, 1591); ctx.restore(); }

module.exports = { W, H, UI, LEVELS, LOOK, CROWD, RIM, RIM_R, FONT, FLOOR, FEET, canape, flute, glasses4, mic, bottle, phone, ideaCard, drawWall, drawBulbs, drawCrowd, crowdPose,
  applyCam, camLerp, wrap, outlined, card, levelBar, levelCard, bubble, lessonCard, caption, watermark, K, R, LT, PP };
