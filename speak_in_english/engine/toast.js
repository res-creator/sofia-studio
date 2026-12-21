// "Office party toast" episode renderer: node toast.js start end out.mp4 | --png=f1,f2
const fs = require('fs');
const Hq = require('./hq'); const { CAST: BASE } = require('./cast_v2'); const makeUI = require('./ui_v2'); const E = require('./engine_v2');
const { geom, reach } = require('./pose');
const { clamp, lerp, P, eOut, eIn, eIO, eBack, hash, paint, rr, createCanvas } = Hq;
const TL = JSON.parse(fs.readFileSync('eps/toast/timeline.json', 'utf8'));
const UI = makeUI(TL); const { SC, SP, sceneAt, C } = UI; const K = require('./ep_kit')(TL, UI); K.stripTags();
const { talk, speaking, endOf, EV, put } = K;
const W = 1080, HH = 1920, FPS = 30, NF = Math.ceil(TL.dur * FPS), TAU = Math.PI * 2, ev = k => EV(k);
const HER = { ...BASE.her_london, necklace: true, top: { type: 'sweater', col: '#9E2A45' }, bottom: { type: 'skirt', col: '#2B2F3A' }, shoes: { col: '#9E2A45', acc: null } };
const BOSS = { ...BASE.greg, glasses: { col: '#2B2F3A' }, top: { type: 'blazer', col: '#5A6272', shirt: '#F7F9FC', tie: '#E0474C' }, bottom: { type: 'trousers', col: '#4A505E' } };
const G = { her: geom(HER), boss: geom(BOSS) };
const FY = 60, HERX = -340, BX = 340;
function txt(c, s, x, y, size, col, font = 'Unb9', align = 'center') { c.font = `${size}px ${font}`; c.fillStyle = col; c.textAlign = align; c.textBaseline = 'middle'; c.fillText(s, x, y); }

// ---------------- office party (prerendered, with a few static colleagues far behind)
const BX0 = -1700, BY0 = -3000, BW = 3400, BH = 3700, BS = 0.5;
const BULB = ['#F2C14E', '#E0474C', '#4CAF6A', '#3C8FE0', '#EE5E9A'];
function drawParty(c) {
  c.fillStyle = '#2E3A5C'; c.fillRect(BX0, BY0, BW, BH);
  // night windows with a city
  for (const wx of [-1500, -700, 100, 900]) { c.fillStyle = '#1A2240'; c.fillRect(wx, -2500, 700, 1500); c.fillStyle = '#26315A';
    for (let i = 0; i < 6; i++) { const bx = wx + 20 + i * 115, bh = 400 + hash(wx + i) * 800; c.fillRect(bx, -1000 - bh, 100, bh);
      c.fillStyle = 'rgba(242,193,78,.75)'; for (let y = -1000 - bh + 30; y < -1040; y += 60) for (let x = bx + 14; x < bx + 90; x += 30) if (hash(x * 3 + y) > 0.45) c.fillRect(x, y, 14, 22); c.fillStyle = '#26315A'; }
    c.fillStyle = '#3E4A70'; c.fillRect(wx - 20, -2520, 740, 24); c.fillRect(wx - 20, -1010, 740, 30); c.fillRect(wx + 340, -2500, 20, 1500); }
  // bunting "HAPPY NEW YEAR"
  const word = 'HAPPY NEW YEAR'; c.strokeStyle = '#F3EDDF'; c.lineWidth = 6; c.beginPath(); c.moveTo(-1650, -2650); c.quadraticCurveTo(0, -2450, 1650, -2650); c.stroke();
  for (let i = 0; i < word.length; i++) { const u = (i + 0.5) / word.length, x = lerp(-1500, 1500, u), y = -2650 + 4 * u * (1 - u) * 200 * 0.98; if (word[i] === ' ') continue;
    c.fillStyle = BULB[i % 5]; c.beginPath(); c.moveTo(x - 80, y); c.lineTo(x + 80, y); c.lineTo(x, y + 170); c.closePath(); c.fill(); txt(c, word[i], x, y + 60, 64, '#FFFDF8'); }
  // christmas tree on the right
  c.fillStyle = '#5A3A2A'; c.fillRect(1290, -400, 80, 460);
  for (let k = 0; k < 4; k++) { const y = -500 - k * 380, w = 520 - k * 100; c.fillStyle = k % 2 ? '#2F7A4A' : '#3C8A4A'; c.beginPath(); c.moveTo(1330 - w, y + 200); c.lineTo(1330 + w, y + 200); c.lineTo(1330, y - 380); c.closePath(); c.fill(); }
  for (let i = 0; i < 18; i++) { c.fillStyle = BULB[i % 5]; c.beginPath(); c.arc(1330 + (hash(i) - 0.5) * 700 * (1 - (i / 18) * 0.7), -400 - i * 85, 26, 0, TAU); c.fill(); }
  c.fillStyle = '#F2C14E'; c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 50 : 110; c.lineTo(1330 + Math.cos(a) * r, -2010 + Math.sin(a) * r); } c.fill();
  // buffet table on the left
  c.fillStyle = '#FFFDF8'; c.fillRect(-1650, -560, 800, 70); c.fillStyle = '#EE5E9A'; c.fillRect(-1650, -490, 800, 520);
  for (let i = 0; i < 5; i++) { c.fillStyle = '#F3EDDF'; c.beginPath(); c.ellipse(-1580 + i * 160, -580, 60, 20, 0, 0, TAU); c.fill(); c.fillStyle = BULB[i % 5]; c.beginPath(); c.arc(-1580 + i * 160, -610, 24, 0, TAU); c.fill(); }
  // floor
  const fg = c.createLinearGradient(0, FY, 0, 700); fg.addColorStop(0, '#6A4E3A'); fg.addColorStop(1, '#4A3628'); c.fillStyle = fg; c.fillRect(BX0, FY - 40, BW, BY0 + BH - FY + 40);
  c.fillStyle = 'rgba(0,0,0,.08)'; for (let x = BX0; x < BX0 + BW; x += 220) c.fillRect(x, FY - 40, 6, 800);
  // colleagues in the back (smaller, static)
  const crowd = [[BASE.tom, -1150, 0.62, 0.3, 'happy'], [BASE.linda, -820, 0.6, 0.2, 'happy'], [BASE.priya, 760, 0.6, -0.3, 'happy'], [BASE.mark, 1040, 0.62, -0.25, 'smug']];
  for (const [cfg, x, s, turn, mood] of crowd) { const g = geom(cfg); c.save(); c.translate(x, FY - 90); c.scale(s, s);
    Hq.human(c, cfg, { t: 0, talk: 0, mood, turn, look: turn * 2, armL: reach(g, -1, -g.sw * 0.6, g.ySh + 330), armR: reach(g, 1, g.sw * 1.2, g.ySh + 160), items: { R: flute } }); c.restore(); }
}
// string lights (drawn live, they twinkle)
function bulbs(c, t) { for (let row = 0; row < 2; row++) { const y0 = -2300 + row * 120; c.strokeStyle = '#1E2540'; c.lineWidth = 4; c.beginPath(); for (let x = -1700; x <= 1700; x += 40) c.lineTo(x, y0 + Math.sin(x / 260 + row) * 60); c.stroke();
  for (let i = 0; i < 26; i++) { const x = -1650 + i * 132, y = y0 + Math.sin(x / 260 + row) * 60 + 18, on = 0.55 + 0.45 * Math.sin(t * 3 + i * 1.7 + row); c.fillStyle = BULB[(i + row) % 5]; c.globalAlpha = 0.25 * on; c.beginPath(); c.arc(x, y, 40, 0, TAU); c.fill(); c.globalAlpha = 0.6 + 0.4 * on; c.beginPath(); c.arc(x, y, 14, 0, TAU); c.fill(); } } c.globalAlpha = 1; }
const BGB = createCanvas(Math.round(BW * BS), Math.round(BH * BS));

// ---------------- props (drawn in hand coordinates, up = negative y)
function flute(c, fill = 0.7, s = 1) { c.save(); c.scale(s, s); c.fillStyle = 'rgba(230,240,250,.55)'; c.fillRect(-4, -70, 8, 70); c.beginPath(); c.ellipse(0, 0, 24, 7, 0, 0, TAU); c.fill();
  c.beginPath(); c.moveTo(-20, -70); c.quadraticCurveTo(-24, -190, -18, -200); c.lineTo(18, -200); c.quadraticCurveTo(24, -190, 20, -70); c.closePath(); c.fill(); c.strokeStyle = '#FFFFFF'; c.lineWidth = 3; c.stroke();
  if (fill > 0) { const top = lerp(-74, -196, fill); c.fillStyle = '#F2C14E'; c.beginPath(); c.moveTo(-19, -74); c.lineTo(-21, top); c.lineTo(21, top); c.lineTo(19, -74); c.closePath(); c.fill(); c.fillStyle = '#FFF3C2'; for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(-8 + i * 6, top + 20 + i * 18, 3, 0, TAU); c.fill(); } }
  c.restore(); }
function goblet(c, k) { c.save(); c.scale(1 + 1.6 * k, 1 + 1.6 * k); c.fillStyle = 'rgba(230,240,250,.6)'; c.fillRect(-5, -60, 10, 60); c.beginPath(); c.ellipse(0, 0, 34, 9, 0, 0, TAU); c.fill();
  c.beginPath(); c.moveTo(-60, -150); c.quadraticCurveTo(-60, -60, 0, -60); c.quadraticCurveTo(60, -60, 60, -150); c.closePath(); c.fill(); c.strokeStyle = '#FFFFFF'; c.lineWidth = 3; c.stroke();
  c.fillStyle = '#F2C14E'; c.beginPath(); c.moveTo(-56, -140); c.quadraticCurveTo(-56, -64, 0, -64); c.quadraticCurveTo(56, -64, 56, -140); c.closePath(); c.fill(); c.restore(); }
function mic(c) { c.save(); c.rotate(-0.25); paint(c, q => { q.m(-12, 40); q.l(12, 40); q.l(16, -90); q.l(-16, -90); q.z(); }, '#2B2F3A', { sd: 2, hd: 1, lw: 3 }); paint(c, q => q.e(0, -120, 34, 38), '#9AA3B2', { sd: 3, hd: 2, lw: 3, inner: k => { k.strokeStyle = 'rgba(43,47,58,.45)'; k.lineWidth = 2; for (let i = -3; i <= 3; i++) { k.beginPath(); k.moveTo(i * 9, -156); k.lineTo(i * 9, -84); k.stroke(); } } }); c.restore(); }
function calendarCard(c, t, k) { if (k <= 0) return; c.save(); c.translate(540, 1150); c.rotate(-0.04); c.scale(k * 0.92, k * 0.92); c.fillStyle = 'rgba(0,0,0,.25)'; rr(c, -360 + 10, -230 + 14, 720, 460, 30); c.fill(); c.fillStyle = '#FFFDF8'; rr(c, -360, -230, 720, 460, 30); c.fill(); c.strokeStyle = '#2B2F3A'; c.lineWidth = 6; rr(c, -360, -230, 720, 460, 30); c.stroke();
  c.fillStyle = '#E0474C'; rr(c, -360, -230, 720, 100, 30); c.fill(); c.fillRect(-360, -170, 720, 40); txt(c, 'TOAST DUTY', 0, -178, 48, '#FFFDF8');
  const yrs = ['2027', '2028', '2029', '2030', '2031', 'FOREVER']; const u = clamp((t - ev('cal')) / 1.6); yrs.forEach((y, i) => { const kk = eBack(P(u, i * 0.13, i * 0.13 + 0.15), 2); if (kk <= 0) return; const x = -240 + (i % 3) * 240, yy = -40 + Math.floor(i / 3) * 140; c.save(); c.translate(x, yy); c.scale(kk, kk); c.fillStyle = i === 5 ? '#EE5E9A' : '#E6EEF4'; rr(c, -100, -55, 200, 110, 18); c.fill(); txt(c, y, 0, 4, i === 5 ? 34 : 50, i === 5 ? '#FFFFFF' : '#2B2F3A'); c.restore(); });
  c.restore(); }

// ---------------- characters
function gest(st, g, who, t, side, base) { const sp = TL.speech.find(s => s.who === who && t >= s.t && t < s.t + s.d); if (sp) { const u = (t - sp.t) * 4.5; st[side < 0 ? 'armL' : 'armR'] = reach(g, side, side * (g.sw * 1.5 + Math.sin(u) * 20), g.ySh + base + Math.cos(u) * 20); } }
const hasMic = (t, L) => !(L === 'C2' && t > ev('spot') - 0.35) && L !== 'outro';
function herState(t, L) { const g = G.her, st = { t, talk: talk('her', t), mood: 'neutral', turn: 0.35, look: 0.8, armL: reach(g, -1, -g.sw * 1.0, g.ySh + 230), armR: reach(g, 1, g.sw * 1.2, g.ySh + 60) };
  // left hand: glass, right hand: microphone near the mouth
  let glass = ctx => flute(ctx, 0.7);
  if (L === 'A2' && t > ev('giant')) glass = ctx => goblet(ctx, eBack(P(t, ev('giant'), ev('giant') + 0.35), 2));
  if (L === 'B1' && t > ev('splash') - 0.05) glass = ctx => flute(ctx, 0.08);
  st.items = { L: glass }; if (hasMic(t, L)) st.items.R = mic; else st.armR = reach(g, 1, g.sw * 0.6, g.ySh + 330);
  if (L === 'hook') { st.mood = t < 1.2 ? 'shock' : 'worried'; st.turn = 0; st.look = 0; }
  if (L === 'A1') st.mood = t > ev('crickets') ? 'worried' : 'happy';
  if (L === 'A2') { st.mood = t > ev('giant') ? 'shock' : 'happy'; if (t > ev('giant')) st.armL = reach(g, -1, -g.sw * 1.3, g.ySh + 140); }
  if (L === 'B1') { const raise = P(t, ev('splash') - 0.6, ev('splash') - 0.15) * (1 - P(t, ev('splash') + 0.2, ev('splash') + 0.6)); st.armL = reach(g, -1, lerp(-g.sw * 1.0, g.sw * 0.9, raise), lerp(g.ySh + 230, g.ySh - 170, raise)); st.mood = t > ev('splash') ? 'shock' : 'happy'; }
  if (L === 'B2') st.mood = t > ev('pats') ? 'surprised' : 'happy';
  if (L === 'C1') st.mood = t > ev('cal') ? 'shock' : 'happy';
  if (L === 'C2') { st.mood = speaking('c2_her', t, 0.1) ? 'smug' : 'happy'; if (t > ev('spot') - 0.35) { st.armR = reach(g, 1, lerp(g.sw * 2.6, g.sw * 0.6, P(t, ev('spot'), ev('spot') + 0.5)), lerp(g.ySh + 60, g.ySh + 330, P(t, ev('spot'), ev('spot') + 0.5))); }
    if (t > ev('wink') - 0.6) { st.mood = 'smug'; st.squint = Math.sin(t * 9) > 0 && t < ev('wink') + 1.2; st.turn = 0.15; st.look = 0.3; } }
  return st; }
function bossState(t, L) { const g = G.boss, st = { t, talk: talk('bennett', t), mood: 'happy', turn: -0.35, look: -0.8, armL: reach(g, -1, -g.sw * 0.7, g.ySh + 330), armR: reach(g, 1, g.sw * 1.0, g.ySh + 200), items: { R: ctx => flute(ctx, 0.6) } };
  gest(st, g, 'bennett', t, -1, 200);
  if (L === 'hook') { st.mood = 'happy'; st.look = -0.3; }
  if (L === 'A1' && t > ev('crickets')) st.mood = 'skeptical';
  if (L === 'A2') st.mood = t > SP.a2_x.t ? 'surprised' : 'happy';
  if (L === 'B1' && t > ev('splash')) { st.mood = t < ev('splash') + 0.7 ? 'shock' : 'annoyed'; st.squint = t < ev('splash') + 0.7; st.armR = reach(g, 1, g.sw * 0.6, g.ySh + 330); st.items = {}; }
  if (L === 'B1' || L === 'B2' || L === 'C1' || L === 'C2') { if (L !== 'B1') st.mood = 'happy'; }
  if (L === 'B2' && t > SP.b2_x.t) { st.mood = 'smug'; const k = t - ev('pats'); if (k > -0.2 && k < 1.2) { const hit = Math.abs(Math.sin(k * Math.PI / 0.35)); st.armR = reach(g, 1, -g.sw * 0.7, g.ySh + 20 + hit * 60); st.items = {}; st.squint = true; } }
  if (L === 'C1') { st.mood = t > SP.c1_x.t ? 'happy' : 'surprised'; if (t > ev('tear') && t < SP.c1_x.t) st.mood = 'sad'; }
  if (L === 'C2') { st.mood = 'happy'; if (t > ev('spot')) { st.mood = 'shock'; st.turn = 0; st.look = 0; st.armL = reach(g, -1, -g.sw * 1.1, g.ySh + 80); st.items = { L: mic, R: ctx => flute(ctx, 0.6) }; } if (t > SP.c2_x.t) st.mood = 'worried'; }
  return st; }
function wetDrops(c, x, y, t, t0) { const u = t - t0; if (u < 0) return; c.fillStyle = 'rgba(160,210,250,.85)'; for (let i = 0; i < 10; i++) { const k = ((u * 0.9 + hash(i)) % 1), dx = (hash(i * 7) - 0.5) * 260; c.beginPath(); c.ellipse(x + dx, y + k * 520, 7, 12, 0, 0, TAU); c.fill(); } }
function splashArc(c, t, from, to) { const u = P(t, ev('splash') - 0.25, ev('splash') + 0.25); if (u <= 0 || u >= 1) return; c.fillStyle = '#F2C14E'; for (let i = 0; i < 18; i++) { const k = clamp(u * 1.3 - i * 0.02), x = lerp(from.x, to.x, k), y = lerp(from.y, to.y, k) - Math.sin(k * Math.PI) * 160 + (hash(i) - 0.5) * 60; c.globalAlpha = 0.9; c.beginPath(); c.arc(x, y, 10 + hash(i * 3) * 12, 0, TAU); c.fill(); } c.globalAlpha = 1; }
function world(c, t, L) {
  c.drawImage(BGB, BX0, BY0, BW, BH); bulbs(c, t);
  const heads = {};
  heads.bennett = put(c, BOSS, bossState(t, L), BX, FY);
  if (L === 'B1' && t < SP.b1_nar.t + 4) wetDrops(c, BX, heads.bennett.y - 40, t, ev('splash') + 0.15);
  if (L === 'C1' && t > ev('tear')) { c.fillStyle = 'rgba(160,210,250,.95)'; for (let i = 0; i < 3; i++) { const k = ((t - ev('tear')) * 1.2 + i / 3) % 1; c.beginPath(); c.ellipse(heads.bennett.x - 40, heads.bennett.y + 20 + k * 140, 8, 13, 0, 0, TAU); c.fill(); } }
  heads.her = put(c, HER, herState(t, L), HERX, FY);
  if (L === 'B1') splashArc(c, t, { x: HERX + 130, y: heads.her.y + 60 }, { x: heads.bennett.x, y: heads.bennett.y });
  if (L === 'A1' && t > ev('crickets') && t < SP.a1_nar.t + 2) for (let i = 0; i < 3; i++) { const x = -60 + i * 90, hop = Math.abs(Math.sin(t * 6 + i * 2)) * 50; c.fillStyle = '#3A5A2A'; c.beginPath(); c.ellipse(x, FY - 20 - hop, 26, 14, 0, 0, TAU); c.fill(); c.strokeStyle = '#3A5A2A'; c.lineWidth = 4; c.beginPath(); c.moveTo(x + 20, FY - 26 - hop); c.lineTo(x + 50, FY - 60 - hop); c.stroke(); }
  K.mark(c, 'boss_face', heads.bennett.x, heads.bennett.y, 180);
  return heads;
}
function shotFor(t) { const sc = sceneAt(t), L = sc.id, two = { x: 0, y: -1000, z: 0.8, r: 0 }; if (L === 'hook' || L === 'outro') return two; const u = t - sc.s; if (u < 1.15) return { ...two, z: 0.76, cut: u < 0.85 };
  if (L === 'B1' && t > endOf('b1_her') - 0.3 && t < SP.b1_x.t - 0.1) return { x: 0, y: -880, z: 0.72, r: 0 };
  if (L === 'A2' && t > ev('giant') - 0.2 && t < SP.a2_nar.t + 2.5) return { x: -60, y: -1050, z: 0.8, r: 0 };
  if (L === 'B2' && t > ev('pats') - 0.3 && t < ev('pats') + 1.6) return { x: BX - 120, y: -1200, z: 0.95, r: -0.4 };
  if (L === 'C2' && t > ev('spot') && t < SP.c2_her2.t - 0.2) return { x: BX - 60, y: -1280, z: 1.05, r: 0 };
  if (L === 'C2' && t >= SP.c2_her2.t - 0.2 && t < SP.c2_nar.t + 0.5) return { x: HERX + 80, y: -1250, z: 1.05, r: 0.4 };
  if (L === 'C2' && speaking('c2_her', t, 0.2, 0.3)) return { x: HERX + 200, y: -1250, z: 0.85, r: 0 };
  const l = L.toLowerCase(), cur = TL.speech.find(s => s.id.startsWith(l + '_') && s.who !== 'nar' && s.who !== 'tip' && t >= s.t - 0.3 && t < s.t + s.d + 0.2);
  if (cur) return cur.who === 'her' ? { x: HERX + 230, y: -1180, z: 0.95, r: 0.3 } : { x: BX - 230, y: -1260, z: 0.92, r: -0.3 };
  return two; }
const CAM = E.simulateCamera(TL, shotFor, { k: 150, c: 20 });
const shake = E.makeShake(TL, ['impact', 'stamp', 'impact_soft', 'thud']);
function drawWorld(c, t, L, cam, sh = { x: 0, y: 0, r: 0 }) { c.save(); c.translate(540 + sh.x, 960 + sh.y); c.rotate(cam.r * Math.PI / 180 + sh.r); c.scale(cam.z, cam.z); c.translate(-cam.x, -cam.y); const heads = world(c, t, L); const M = c.getTransform(); c.restore(); return { heads, M }; }
function spotlight(c, x, y, k, rad = 340) { if (k <= 0) return; c.save(); c.globalAlpha = k; const g = c.createRadialGradient(x, y, rad * 0.55, x, y, rad * 1.35); g.addColorStop(0, 'rgba(10,12,30,0)'); g.addColorStop(1, 'rgba(10,12,30,.82)'); c.fillStyle = g; c.fillRect(0, 0, W, HH);
  c.fillStyle = 'rgba(255,246,210,.10)'; c.beginPath(); c.moveTo(x - 60, -40); c.lineTo(x + 60, -40); c.lineTo(x + rad * 0.9, y + rad); c.lineTo(x - rad * 0.9, y + rad); c.closePath(); c.fill(); c.restore(); }
function drawHook(c, t) { const { heads, M } = drawWorld(c, t, 'hook', { x: -120, y: -1060, z: 0.86, r: 0 }); Hq.vignette(c, W, HH, 0.3);
  const hx = M.a * heads.her.x + M.c * heads.her.y + M.e, hy = M.b * heads.her.x + M.d * heads.her.y + M.f; spotlight(c, hx, hy + 250, 1, 380);
  // tap-tap on the mic: the caption is there from frame 0
  const tap = 1 + 0.12 * Math.max(0, Math.sin(t * 9)) * (t < 1.4 ? 1 : 0); c.save(); c.translate(hx + 250, hy - 40); c.rotate(0.12); c.scale(tap, tap); UI.font(c, 'Unb9', 58); c.textAlign = 'center'; c.textBaseline = 'middle'; UI.strokeText(c, '*ТУК-ТУК*', 0, 0, C.white, C.oliveD, 14); c.restore();
  const kk = 1; c.save(); c.translate(540, 1560); c.rotate(-0.05); c.scale(kk, kk); c.fillStyle = 'rgba(0,0,0,.25)'; rr(c, -420 + 8, -60 + 10, 840, 120, 20); c.fill(); c.fillStyle = '#FFFDF8'; rr(c, -420, -60, 840, 120, 20); c.fill(); UI.textFit(c, 'Unb9', 56, 'КОРПОРАТИВ. ВСЕ СМОТРЯТ', 780); c.fillStyle = C.oliveD; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('КОРПОРАТИВ. ВСЕ СМОТРЯТ', 0, 4); c.restore();
  K.titleRibbon(c, t, 540, 400); UI.levelBar(c, t, { id: 'hook' }); K.stamp(c, t); }
function renderFrame(c, t) {
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; const sc = sceneAt(t);
  if (sc.id === 'hook') { drawHook(c, t); Hq.grain(c, W, HH, t, 0.045); UI.sparkles(c, t); UI.levelIntroNext(c, t); return; }
  if (sc.id === 'outro') { K.outro(c, t, { q: ['А КАКОЙ ТОСТ', 'СКАЖЕШЬ ТЫ?'], rows: [['A2', "Let's drink to you!"], ['B1', "I'd like to raise a glass to..."], ['B2', "Let's give ourselves a pat on the back!"], ['C1', "I couldn't have asked for a better team."]], cta: ['ОТПРАВЬ КОЛЛЕГЕ', 'ДО КОРПОРАТИВА'], hero: (cc, tt) => put(cc, HER, { t: tt, mood: 'smug', turn: 0, look: 0, armL: reach(G.her, -1, -G.her.sw * 1.0, G.her.ySh + 60), armR: reach(G.her, 1, G.her.sw * 0.6, G.her.ySh + 300), items: { L: ctx => flute(ctx, 0.7) } }, 0, 0) }); Hq.grain(c, W, HH, t, 0.05); UI.outroIntro(c, t); return; }
  const f = Math.min(CAM.length - 1, Math.round(t * FPS)), cam = CAM[f], sh = shake(t), L = sc.id;
  const { heads, M } = drawWorld(c, t, L, cam, sh);
  const proj = p => ({ x: M.a * p.x + M.c * p.y + M.e, y: M.b * p.x + M.d * p.y + M.f });
  if (L === 'C2' && t > ev('spot')) { const p = proj({ x: heads.bennett.x, y: heads.bennett.y + 300 }); spotlight(c, p.x, p.y, eOut(P(t, ev('spot'), ev('spot') + 0.25)) * (1 - P(t, SP.c2_her2.t - 0.3, SP.c2_her2.t)), 420 * cam.z); }
  Hq.vignette(c, W, HH, 0.26);
  if (L === 'C1') calendarCard(c, t, eBack(P(t, ev('cal'), ev('cal') + 0.3), 1.8) * (1 - P(t, SP.c1_nar.t - 0.15, SP.c1_nar.t + 0.1)));
  K.bubbles(c, t, sc, heads, proj, { names: { bennett: ['MR BENNETT', '#2B2F3A'] }, hold: { c2_her: 0.25, b1_her: 0.1 } });
  if (L === 'A1') K.pop(c, t, '*СВЕРЧКИ*', ev('crickets') + 0.1, SP.a1_nar.t, 540, 1300, C.white);
  if (L === 'B1') K.pop(c, t, 'ПЛЮХ!', ev('splash') + 0.05, ev('splash') + 1.1, 700, 1250, C.gold, 0.1, 110);
  if (L === 'B2') { K.pop(c, t, 'ХЛОП! ХЛОП! ХЛОП!', ev('pats') + 0.05, ev('pats') + 1.2, 540, 1300, C.gold, -0.06, 70); K.pop(c, t, 'БА-ДУМ-ТСС!', ev('pats') + 1.2, ev('pats') + 2.2, 540, 1300, C.pink, 0.05); }
  if (L === 'C2') { K.pop(c, t, 'НАШ БОСС!', ev('spot') + 0.05, ev('spot') + 1.4, 540, 1350, C.gold, -0.06, 100); K.dots(c, t, ev('spot') + 1.5, SP.c2_x.t - 0.1); K.pop(c, t, '*ПОДМИГНУЛА*', ev('wink') + 0.1, ev('wink') + 1.3, 540, 1350, C.white, 0.06, 64); }
  K.hud(c, t, sc);
}
{ const c = BGB.getContext('2d'); c.scale(BS, BS); c.translate(-BX0, -BY0); drawParty(c); const b = createCanvas(BGB.width, BGB.height), bc = b.getContext('2d'); bc.filter = 'blur(1.6px)'; bc.drawImage(BGB, 0, 0); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, BGB.width, BGB.height); c.drawImage(b, 0, 0); }
E.run('toast', NF, renderFrame);
