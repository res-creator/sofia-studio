// @speak_in_english — "Office toast" (Тост на корпоративе). Code-drawn episode on the hirkit rig.
// node episode.js still t1,t2,... out.png | node episode.js frames f0 f1 out.mp4 | node episode.js info
const { createCanvas } = require('@napi-rs/canvas');
const { spawn } = require('child_process');
const fs = require('fs');
const T = require('./toastkit');
const { W, H, R, LT, PP, LOOK, K, UI, FEET } = T;
const { clamp, lerp, seg, E, hash, rr } = K;
const { ell } = R;
const WD = require('./audio/words.json'), ENV = require('./audio/env.json'), LINES = require('./lines.json');
const FPS = 30;

// ---------------- translations shown under the English line ----------------
const RU = {
  hook_boss: 'Кхм! Кто хочет сказать пару слов?', a1_her: 'Будем! С Новым годом!', a1_boss: 'И это всё?',
  a2_her: 'Хочу пить для тебя! (хотела: «выпить за вас»)', a2_tom: 'Для меня? Сейчас налью!',
  b1_her: 'Хочу поднять бокал за нашу потрясающую команду!', b1_crowd: 'За команду!', b1_boss: '…Прелестно.',
  b2_her: 'Мы так много работали в этом году. Давайте похвалим себя!', b2_tom: 'Лучшая вечеринка в жизни.',
  c1_her: 'Год был непростой, но, честно, лучшей команды и пожелать нельзя.', c1_boss: 'Прекрасно! Сделаем традицию. Ты будешь говорить тост каждый год!',
  c2_her: 'Спасибо. Но было бы упущением не упомянуть человека, который вёл нас весь год… и он, уверена, подготовил пару слов. Дамы и господа… наш босс!',
  c2_boss: '…Будем?', c2_crowd: 'Будем!', c2_her2: 'Каждый год, да?',
};
const TAG = { her: null, boss: 'BOSS', tom: 'TOM', crowd: 'EVERYONE' };
const clean = s => s.replace(/\[[^\]]*\]\s*/g, '').trim();
const LINE = Object.fromEntries(LINES.lines.map(([id, who, text]) => [id, { who, text: clean(text) }]));

// ---------------- timeline ----------------
let t = 0; const EV = [], M = {}, LV = [];
const say = (id, gap = 0.15) => { const e = { id, who: LINE[id].who, t0: t, t1: t + WD[id].dur }; EV.push(e); M[id] = e; t = e.t1 + gap; return e; };
const mark = n => (M[n] = t), wait = d => (t += d), CARD = 1.0;
const level = (i, fn) => { LV[i] = { t0: t }; wait(CARD); fn(); LV[i].t1 = t; };
wait(0.25); say('hook_boss', 0.3); mark('hookB'); say('hook_nar', 0.25);
level(0, () => { say('a1_her', 0.2); mark('silence'); wait(1.2); say('a1_boss', 0.3); say('a1_nar', 0.3); });
level(1, () => { say('a2_her', 0.1); mark('pour'); wait(1.7); say('a2_tom', 0.3); say('a2_nar', 0.15); mark('quiz'); wait(2.6); say('a2_ans', 0.3); });
level(2, () => { say('b1_her', 0.1); say('b1_crowd', 0.05); mark('splash'); wait(1.1); say('b1_boss', 0.3); say('b1_nar', 0.3); });
level(3, () => { mark('b2'); say('b2_her', 0.1); mark('pats'); wait(1.7); say('b2_tom', 0.3); say('b2_nar', 0.3); });
level(4, () => { say('c1_her', 0.1); mark('hug'); wait(0.9); say('c1_boss', 0.1); mark('cal'); wait(1.6); say('c1_nar', 0.3); });
level(5, () => { say('c2_her', 0.15); mark('spot'); wait(1.0); say('c2_boss', 0.35); say('c2_crowd', 0.25); mark('wink'); say('c2_her2', 0.3); say('c2_nar', 0.3); });
mark('outro'); say('outro_nar', 0); wait(2.4);
const TOTAL = t;

// ---------------- helpers ----------------
const lineAt = (tt, pad = 0.35) => { let r = null; for (const e of EV) if (tt >= e.t0 - 0.12 && tt < e.t1 + pad) r = e; return r; };
const talk = (who, tt) => { for (const e of EV) if (e.who === who && tt >= e.t0 && tt < e.t1) { const env = ENV[e.id], i = Math.floor((tt - e.t0) * 30); return env[Math.min(env.length - 1, i)] || 0; } return 0; };
const speaking = (who, tt) => EV.some(e => e.who === who && tt >= e.t0 && tt < e.t1);
const lvlAt = tt => { let i = -1; LV.forEach((L, k) => { if (tt >= L.t0) i = k; }); return i; };
const blink = (tt, seed) => { const p = (tt + hash(seed) * 3) % 3.4; return p < 0.12 ? 1 - Math.abs(p - 0.06) / 0.06 : 0; };
const after = (tt, a, d = 0.35) => clamp((tt - a) / d);
const win = (tt, a, b) => tt >= a && tt < b;
const face = (name, tt, who, extra = {}) => ({ ...R.expr(name), ...extra, talk: talk(who, tt), blink: Math.max(blink(tt, who.length), extra.blink || 0), mouth: speaking(who, tt) ? (extra.mouth && extra.mouth !== 'smile0' ? extra.mouth : 'talk') : (extra.mouth || R.expr(name).mouth) });
// word time inside a line (first word starting with w)
const wordT = (id, w, n = 0) => { const ws = WD[id].words.filter(x => x[0].toLowerCase().replace(/[^a-zа-яё']/g, '').startsWith(w)); return M[id].t0 + (ws[n] || ws[0] || [0, 0])[1]; };

// ---------------- camera ----------------
const WIDE = { x: 540, y: 1250, z: 1.3 }, TWO = { x: 610, y: 1165, z: 1.45 };
const HER = { x: 445, y: 1115, z: 1.78 }, BOSS = { x: 790, y: 1110, z: 1.78 }, LEFT2 = { x: 320, y: 1150, z: 1.55 }, RIGHT2 = { x: 800, y: 1150, z: 1.5 };
const CK = [];
const key = (tt, cam, d = 0.55) => CK.push({ t: tt, cam, d });
key(0, WIDE); key(M.hookB, { ...WIDE, z: 1.18 }, 0.01); key(M.hookB + 0.05, { ...WIDE, z: 1.3 }, M.hook_nar.t1 - M.hookB);
key(LV[0].t0 + CARD, HER, 0.01); key(M.silence, TWO); key(M.a1_boss.t0 - 0.1, BOSS, 0.4); key(M.a1_nar.t0, WIDE, 0.6);
key(LV[1].t0 + CARD, HER, 0.01); key(M.pour, LEFT2, 0.5); key(M.a2_nar.t0, WIDE, 0.6);
key(LV[2].t0 + CARD, TWO, 0.01); key(M.b1_crowd.t0, { ...WIDE, z: 1.16 }, 0.3); key(M.splash, TWO, 0.25); key(M.b1_boss.t0, BOSS, 0.35); key(M.b1_nar.t0, WIDE, 0.6);
key(LV[3].t0 + CARD, WIDE, 0.01); key(M.pats - 0.1, RIGHT2, 0.4); key(M.pats + 0.85, LEFT2, 0.45); key(M.b2_nar.t0, WIDE, 0.6);
key(LV[4].t0 + CARD, { ...HER, z: 1.6 }, 0.01); key(LV[4].t0 + CARD + 0.05, { ...HER, z: 1.9 }, M.c1_her.t1 - LV[4].t0 - CARD); key(M.hug, { x: 380, y: 1150, z: 1.5 }, 0.4); key(M.cal, HER, 0.01); key(M.c1_nar.t0, WIDE, 0.6);
key(LV[5].t0 + CARD, { x: 520, y: 1180, z: 1.3 }, 0.01); key(LV[5].t0 + CARD + 0.05, { x: 470, y: 1130, z: 1.62 }, M.c2_her.t1 - LV[5].t0 - CARD - 1.6);
key(M.spot - 0.4, { x: 600, y: 1200, z: 1.25 }, 0.5); key(M.c2_crowd.t0, { ...WIDE, z: 1.15 }, 0.3); key(M.c2_nar.t0, WIDE, 0.6);
CK.sort((a, b) => a.t - b.t);
function camAt(tt) {
  let prev = CK[0].cam, c = CK[0].cam;
  for (let i = 0; i < CK.length; i++) { const k = CK[i]; if (tt < k.t) break; const u = E.inOut(clamp((tt - k.t) / k.d)); c = T.camLerp(prev, k.cam, u); prev = T.camLerp(prev, k.cam, 1); }
  return { x: c.x + Math.sin(tt * 0.8) * 5 / c.z, y: c.y + Math.cos(tt * 0.63) * 4 / c.z, z: c.z, r: Math.sin(tt * 0.5) * 0.003 };
}
// close-up scenes (front busts) by time
const CU = [
  { t0: 0, t1: M.hookB, who: 'boss', kind: 'hook' },
  { t0: M.c1_boss.t0 - 0.1, t1: M.c1_boss.t1 + 0.1, who: 'boss', kind: 'every' },
  { t0: M.spot + 0.45, t1: M.c2_boss.t1 + 0.3, who: 'boss', kind: 'spot' },
  { t0: M.wink - 0.1, t1: M.c2_her2.t1 + 0.25, who: 'her', kind: 'wink' },
];
const cuAt = tt => CU.find(c => tt >= c.t0 && tt < c.t1);

// ---------------- background (wall at full res once, crowd per frame at half res) ----------------
const WALL = createCanvas(W + 1200, H + 1200); { const wx = WALL.getContext('2d'); wx.translate(600, 600); T.drawWall(wx); }
const HALF = createCanvas(W / 2, H / 2), hx = HALF.getContext('2d');
function crowdMode(tt) {
  if (win(tt, M.hookB, M.hook_nar.t1 + 0.3)) return ['point', 445];
  if (win(tt, M.b1_crowd.t0, M.splash + 0.6)) return ['cheer', null];
  if (win(tt, M.pats, M.pats + 1.2)) return ['cheer', null];
  if (win(tt, M.hug, M.c1_boss.t0)) return ['idle', 330];
  if (win(tt, M.spot, M.c2_crowd.t0)) return ['gasp', 800];
  if (win(tt, M.c2_crowd.t0, M.c2_crowd.t1 + 1.0)) return ['cheer', null];
  return ['idle', null];
}
function background(ctx, tt, cam, dim = 0) {
  const bc = { ...cam, x: 540 + (cam.x - 540) * 0.82, y: 1215 + (cam.y - 1215) * 0.85, z: 1 + (cam.z - 1) * 0.75 };
  hx.setTransform(1, 0, 0, 1, 0, 0); hx.clearRect(0, 0, W / 2, H / 2); hx.setTransform(0.5, 0, 0, 0.5, 0, 0); T.applyCam(hx, bc);
  hx.drawImage(WALL, -600, -600); const [mode, to] = crowdMode(tt); R.LINE.dev = 0.5; T.drawCrowd(hx, tt, mode, to); R.LINE.dev = 1;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = `blur(${(2.2 + (cam.z - 1.2) * 3).toFixed(1)}px)`; ctx.drawImage(HALF, 0, 0, W, H); ctx.restore();
  ctx.save(); T.applyCam(ctx, bc); T.drawBulbs(ctx, tt, true); ctx.restore();
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(16,12,28,${0.12 + dim})`; ctx.fillRect(0, 0, W, H); ctx.restore();
}

// ---------------- the cast in the wide scene ----------------
const POS = { tom: 150, her: 430, boss: 800, big: 1000 };
function herGlasses(tt) {
  if (tt < M.pour + 0.2) return { n: 1, fill: 0.7 };
  if (tt < M.splash) return { n: 1 + Math.min(3, Math.floor((tt - M.pour - 0.2) / 0.42)), fill: 0.8 };
  if (tt < M.b2) return { n: 4, fill: 0.05 };
  return { n: 1, fill: 0.7 };
}
function drawHer(ctx, tt) {
  const g = herGlasses(tt), L = LOOK.her, preMic = tt < LV[0].t0 + CARD * 0.5;
  let ex = 'smile', fx = {};
  if (tt < M.hookB) { ex = 'neutral'; fx = { mouth: 'smile0', talk: 0 }; }
  else if (tt < LV[0].t0) { ex = 'shocked'; fx = { look: [0.7, -0.2] }; }
  else if (win(tt, M.silence, M.a1_boss.t1 + 0.3)) ex = 'worried';
  else if (win(tt, M.pour, M.a2_tom.t1)) ex = 'surprised';
  else if (win(tt, M.a2_tom.t1, LV[2].t0)) ex = 'worried';
  else if (win(tt, M.b1_her.t0, M.splash)) ex = 'grin';
  else if (win(tt, M.splash, M.b1_boss.t1 + 0.4)) ex = 'shocked';
  else if (win(tt, M.pats, M.pats + 1.6)) ex = 'grin';
  else if (win(tt, M.hug, M.c1_boss.t0)) ex = 'happy';
  else if (win(tt, M.cal, M.c1_nar.t0 + 0.6)) { ex = 'shocked'; }
  else if (win(tt, M.c1_nar.t0 + 0.6, LV[5].t0)) ex = 'worried';
  else if (tt >= LV[5].t0) ex = 'smug';
  // arms: near hand = canapé (hook) then microphone; far hand = glass(es)
  const raise = win(tt, M.splash - 0.15, M.splash + 0.7) ? E.out(after(tt, M.splash - 0.15, 0.25)) * (1 - after(tt, M.splash + 0.4, 0.3)) : 0;
  const toastUp = win(tt, wordT('b1_her', 'raise'), M.splash) ? E.out(after(tt, wordT('b1_her', 'raise'), 0.3)) : 0;
  const pourHold = win(tt, M.pour, M.a2_tom.t1 + 0.2) ? 1 : 0;
  const armF = { hand: [lerp(40, 120, pourHold) + 40 * toastUp + 40 * raise, lerp(-300, -380, pourHold) - 200 * toastUp - 120 * raise], grip: 'hold', elbowUp: toastUp > 0.5,
    item: c => { c.save(); c.rotate(raise * 0.9); (g.n > 1 ? T.glasses4(g.n, g.fill) : (cc => T.flute(cc, 1, g.fill)))(c); c.restore(); } };
  const armN = preMic ? { hand: [92, -430], grip: 'pinch', item: c => T.canape(c, 1.15) } : { hand: [150, -372 + Math.sin(tt * 2) * 3], grip: 'hold', item: c => T.mic(c, 0.9) };
  if (win(tt, M.pats - 0.2, M.pats + 1.4)) Object.assign(armN, { hand: [150, -360], grip: 'open', item: null });
  const lean = win(tt, M.splash, M.splash + 0.5) ? -0.06 : win(tt, M.hug, M.c1_boss.t0) ? -0.05 : 0.01;
  const chew = tt < M.hookB ? { talk: 0.25 + 0.25 * Math.sin(tt * 14), mouth: 'talk' } : {};
  PP.person(ctx, POS.her, FEET, 1.1, 1, L, { face: { ...face(ex, tt, 'her', fx), ...chew }, armN, armF, lean, headTilt: Math.sin(tt * 1.3) * 0.02 }, {});
}
function bossPos(tt) { let x = POS.boss, lean = 0.02, tilt = 0; if (win(tt, M.pats + 0.35, M.pats + 0.75)) { const u = (tt - M.pats - 0.35) / 0.4; lean = 0.28 * Math.sin(u * Math.PI); x -= 20 * Math.sin(u * Math.PI); } return { x, lean, tilt }; }
function drawBoss(ctx, tt) {
  const L = { ...LOOK.boss }, p = bossPos(tt); let ex = 'smile', fx = {};
  if (tt < LV[0].t0) ex = 'worried';
  else if (win(tt, M.silence, M.a1_boss.t1)) ex = 'skeptical';
  else if (win(tt, M.pour, LV[2].t0)) ex = 'smile';
  else if (win(tt, M.splash, M.b1_nar.t1)) { ex = 'tired'; }
  else if (win(tt, M.pats + 0.35, M.pats + 1.6)) ex = 'shocked';
  else if (win(tt, M.c1_her.t0, M.c1_nar.t1)) ex = 'happy';
  else if (win(tt, LV[5].t0, M.spot)) ex = 'smile';
  else if (win(tt, M.spot, M.c2_crowd.t1 + 0.5)) ex = 'shocked';
  const wet = tt >= M.splash + 0.25;
  if (wet) L.top = R.shade(L.top, -0.12);
  const eating = win(tt, M.b2 + 0.6, M.pats + 0.45);
  let armN = { hand: [60, -280 + Math.sin(tt * 1.7) * 4], grip: 'relax' };
  if (tt < LV[0].t0) armN = { hand: [150, -330], grip: 'hold', item: c => T.mic(c, 0.95) };
  if (win(tt, M.a1_boss.t0 - 0.1, M.a1_boss.t1 + 0.4)) armN = { hand: [120, -330], grip: 'open' };
  if (eating) armN = { hand: [lerp(80, 128, after(tt, M.b2 + 0.6, 0.6)), lerp(-300, -478, after(tt, M.b2 + 0.6, 0.6))], grip: 'pinch', item: after(tt, M.pats + 0.35, 0.01) >= 1 ? null : c => T.canape(c, 1.0) };
  if (win(tt, M.spot + 0.2, M.c2_crowd.t1)) armN = { hand: [110, -380], grip: 'hold', item: c => T.ideaCard(c, 1) };
  const cheersUp = win(tt, M.c2_crowd.t0, M.c2_crowd.t1 + 1) ? 1 : 0;
  const armF = { hand: [40 + 30 * cheersUp, -290 - 250 * cheersUp], grip: 'hold', elbowUp: cheersUp > 0, item: tt < LV[0].t0 ? c => T.ideaCard(c, 1) : c => T.flute(c, 1, 0.6) };
  PP.person(ctx, p.x, FEET, 1.12, -1, L, { face: face(ex, tt, 'boss', fx), armN, armF, lean: p.lean }, { tie: '#C62F3B' });
  if (wet) { // wet patches and drips
    ctx.save(); ctx.fillStyle = 'rgba(40,60,90,0.35)'; ell2(ctx, p.x - 30, FEET - 470, 46, 64); ell2(ctx, p.x - 10, FEET - 380, 30, 40);
    for (let i = 0; i < 4; i++) { const ph = ((tt * 1.3 + hash(i)) % 1), x = p.x - 50 + i * 22, y = FEET - 440 + ph * 260; ctx.globalAlpha = 1 - ph; ctx.fillStyle = '#9FD3FF'; ell2(ctx, x, y, 6, 9); }
    ctx.restore(); }
}
function ell2(ctx, x, y, rx, ry) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, 7); ctx.fill(); }
function tomX(tt) { if (win(tt, M.pour - 0.1, M.a2_tom.t1 + 0.4)) return lerp(POS.tom, 285, E.inOut(after(tt, M.pour - 0.1, 0.45))); if (win(tt, M.a2_tom.t1 + 0.4, M.a2_tom.t1 + 1.2)) return lerp(285, POS.tom, E.inOut(after(tt, M.a2_tom.t1 + 0.4, 0.6))); return POS.tom; }
function drawTom(ctx, tt) {
  const x = tomX(tt); let ex = 'grin';
  if (win(tt, M.pats + 0.9, M.b2_tom.t0)) ex = 'surprised';
  const pouring = win(tt, M.pour + 0.1, M.pour + 1.6), tiltB = pouring ? E.out(after(tt, M.pour + 0.1, 0.25)) * 1.9 : 0;
  const armF = pouring ? { hand: [40, -300], grip: 'hold', item: c => T.phone(c, 1) } : (tt >= M.b2 && tt < M.b2_nar.t1) ? { hand: [100, -470], grip: 'hold', elbowUp: true, item: c => T.flute(c, 1, 0.7) } : { hand: [50, -280], grip: 'hold', item: c => T.bottle(c, 0.85) };
  const armN = pouring ? { hand: [150, -480], grip: 'hold', item: c => T.bottle(c, 0.9, tiltB) } : { hand: [118, -420 + Math.sin(tt * 1.5) * 4], grip: 'hold', item: c => T.phone(c, 1) };
  PP.person(ctx, x, FEET, 1.03, 1, LOOK.tom, { face: face(ex, tt, 'tom'), armN, armF, lean: 0.03 }, {});
  if (pouring && tiltB > 1) { const top = R.toWorld(x, FEET, 1.03, 1, [150 + 95, -480 - 30]); const gx = POS.her + 1.1 * 120, gy = FEET - 1.1 * 490;
    ctx.save(); ctx.strokeStyle = 'rgba(247,215,116,0.9)'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.quadraticCurveTo(top[0] + 40, top[1] + 10, gx, gy); ctx.stroke(); ctx.restore(); }
}
function drawLinda(ctx, tt) {
  if (tt < M.hug) return; const x = lerp(-220, 300, E.out(after(tt, M.hug, 0.5)));
  const hugging = tt > M.hug + 0.4;
  PP.person(ctx, x, FEET, 1.0, 1, LOOK.linda, { face: { ...R.expr('worried'), mouth: 'wow', lid: [0.55, 0.55], blink: blink(tt, 5) }, lean: hugging ? 0.16 : 0.05,
    armN: { hand: hugging ? [150, -470] : [80, -300], grip: 'open' }, armF: { hand: hugging ? [130, -420] : [30, -280], grip: 'open' } }, {});
  if (tt < M.c1_nar.t1) for (let i = 0; i < 3; i++) { const ph = (tt * 1.6 + i / 3) % 1, hx2 = x + 1.0 * 60, hy = FEET - 1.0 * 600; ctx.save(); ctx.globalAlpha = 1 - ph; ctx.fillStyle = '#7BD8FF'; ell2(ctx, hx2 + 30 + ph * 30, hy + ph * 120, 7, 10); ctx.restore(); }
}
function drawBig(ctx, tt) {
  if (!win(tt, M.pats - 0.5, M.b2_nar.t1)) return; const x = lerp(1250, POS.big, E.out(after(tt, M.pats - 0.5, 0.5))), sw = win(tt, M.pats + 0.15, M.pats + 0.55) ? Math.sin((tt - M.pats - 0.15) / 0.4 * Math.PI) : 0;
  PP.person(ctx, x, FEET, 1.18, -1, LOOK.big, { face: face('grin', tt, 'big'), armN: { hand: [lerp(60, 150, sw), lerp(-480, -400, sw)], grip: 'open' }, armF: { hand: [20, -290], grip: 'hold', item: c => T.flute(c, 1, 0.6) } }, {});
}
function flyingCanape(ctx, tt) {
  const t0 = M.pats + 0.4, t1 = t0 + 0.9; if (!win(tt, t0, t1 + 0.6)) return;
  const a = [bossPos(tt).x - 1.12 * 120, FEET - 1.12 * 510], b = [tomX(tt) + 1.03 * 120, FEET - 1.03 * 590];
  if (tt < t1) { const u = (tt - t0) / (t1 - t0), x = lerp(a[0], b[0], u), y = lerp(a[1], b[1], u) - Math.sin(u * Math.PI) * 260; ctx.save(); ctx.translate(x, y); ctx.rotate(u * 9); T.canape(ctx, 1.3); ctx.restore(); }
  else { const u = (tt - t1) / 0.6; for (let i = 0; i < 7; i++) { const an = -Math.PI / 2 + (i - 3) * 0.35; ctx.save(); ctx.globalAlpha = 1 - u; ctx.fillStyle = '#F7D774'; ell2(ctx, b[0] + Math.cos(an) * u * 70, b[1] - 30 + Math.sin(an) * u * 70 + u * u * 80, 8, 8); ctx.restore(); } }
}
function splash(ctx, tt) {
  const t0 = M.splash, d = 0.55; if (!win(tt, t0 - 0.05, t0 + d + 0.3)) return; const a = [POS.her + 1.1 * 190, FEET - 1.1 * 660], b = [bossPos(tt).x - 40, FEET - 460];
  for (let i = 0; i < 26; i++) { const u = clamp((tt - t0 - hash(i) * 0.15) / d); if (u <= 0) continue; const sp = (hash(i + 7) - 0.5) * 120;
    const x = lerp(a[0], b[0] + sp * 0.5, u), y = lerp(a[1], b[1] + sp, u) - Math.sin(u * Math.PI) * (120 + hash(i + 3) * 120);
    ctx.save(); ctx.globalAlpha = u >= 1 ? clamp(1 - (tt - t0 - d) / 0.3) : 1; ctx.fillStyle = i % 3 ? '#F7D774' : '#FFF4C8'; ell2(ctx, x, y, 6 + hash(i) * 8, 6 + hash(i) * 8); ctx.restore(); }
}
function confetti(ctx, tt, t0) { if (tt < t0 || tt > t0 + 3) return; for (let i = 0; i < 70; i++) { const u = tt - t0, x = hash(i) * W, y = -40 + u * (300 + hash(i + 2) * 400) + Math.sin(u * 3 + i) * 20;
  ctx.save(); ctx.translate(x, y); ctx.rotate(u * 5 + i); ctx.fillStyle = ['#E6457A', '#FFD23F', '#3FA58E', '#7BD8FF', '#F5A623'][i % 5]; ctx.fillRect(-9, -5, 18, 10); ctx.restore(); } }
function spotlight(ctx, tt, cam) {
  if (!win(tt, M.spot, M.c2_crowd.t0)) return; const a = after(tt, M.spot, 0.15); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const sx = (bossPos(tt).x - cam.x) * cam.z + W / 2, sy = (FEET - 360 - cam.y) * cam.z + H / 2;
  const g = ctx.createRadialGradient(sx, sy, 120 * cam.z, sx, sy, 380 * cam.z); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(5,5,15,${0.78 * a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'lighter'; const g2 = ctx.createLinearGradient(sx, 0, sx, sy + 300); g2.addColorStop(0, `rgba(255,245,210,${0.35 * a})`); g2.addColorStop(1, 'rgba(255,245,210,0)');
  ctx.fillStyle = g2; ctx.beginPath(); ctx.moveTo(sx - 60, 0); ctx.lineTo(sx + 60, 0); ctx.lineTo(sx + 300, sy + 420); ctx.lineTo(sx - 300, sy + 420); ctx.closePath(); ctx.fill(); ctx.restore();
}
function partyScene(ctx, tt) {
  const cam = camAt(tt); background(ctx, tt, cam);
  ctx.save(); T.applyCam(ctx, cam);
  // floor glow under the cast
  LT.glow(ctx, 540, FEET - 300, 700, 'rgba(255,200,140,1)', 0.12);
  drawBig(ctx, tt); drawBoss(ctx, tt); const tomFront = win(tt, M.pour - 0.1, M.a2_tom.t1 + 1.2); if (!tomFront) drawTom(ctx, tt); drawHer(ctx, tt); if (tomFront) drawTom(ctx, tt); drawLinda(ctx, tt);
  splash(ctx, tt); flyingCanape(ctx, tt);
  ctx.restore();
  spotlight(ctx, tt, cam);
  confetti(ctx, tt, M.c2_crowd.t0);
  LT.grade(ctx, 'evening', { vignette: 0.28 });
  return cam;
}

// ---------------- close-ups (front busts) ----------------
function cuScene(ctx, tt, cu) {
  const isBoss = cu.who === 'boss', cx = isBoss ? 790 : 445;
  background(ctx, tt, { x: cx, y: 1150, z: 2.1 }, cu.kind === 'spot' ? 0.55 : 0.05);
  const L = isBoss ? { ...LOOK.boss } : LOOK.her; if (isBoss && tt > M.splash) L.top = R.shade(L.top, -0.12);
  const push = 1 + 0.04 * clamp((tt - cu.t0) / (cu.t1 - cu.t0));
  ctx.save(); ctx.translate(W / 2, 1300); ctx.scale(push, push); ctx.translate(-W / 2, -1300);
  let P;
  if (cu.kind === 'hook') { const tap = Math.max(0, Math.sin(tt * 18)) * (tt < 0.9 ? 1 : 0);
    P = { face: face('worried', tt, 'boss', { look: [0.2, 0.3] }), hands: [{ side: 1, hand: [120, 60], grip: 'hold', item: c => T.ideaCard(c, 1.3) }, { side: -1, hand: [-110, 20 - tap * 14], grip: 'hold', item: c => T.flute(c, 1.2, 0.6) }] }; }
  else if (cu.kind === 'every') P = { face: face('grin', tt, 'boss'), hands: [{ side: -1, hand: [-170, -40], grip: 'point', twist: -0.6 }, { side: 1, hand: [110, 80], grip: 'hold', item: c => T.flute(c, 1.2, 0.6) }] };
  else if (cu.kind === 'spot') P = { face: face('shocked', tt, 'boss', { look: [0, 0.1], mouth: speaking('boss', tt) ? 'talk' : 'frown' }), hands: [{ side: 1, hand: [100, 40], grip: 'hold', item: c => T.ideaCard(c, 1.3) }, { side: -1, hand: [-100, 10 - (speaking('boss', tt) ? 40 : 0)], grip: 'hold', item: c => T.flute(c, 1.2, 0.6) }] };
  else { const wk = after(tt, M.c2_her2.t1 - 0.6, 0.15) * (1 - after(tt, M.c2_her2.t1 - 0.2, 0.15));
    P = { face: { ...face('smug', tt, 'her'), lid: [0.42, Math.max(0.42, wk)], look: [0.2, 0] }, headTilt: 0.08, hands: [{ side: 1, hand: [110, -10], grip: 'pinch', item: c => T.canape(c, 1.5) }] }; }
  PP.personBust(ctx, W / 2 + (isBoss ? 0 : -10), 1200, 1.7, L, P, isBoss ? { tie: '#C62F3B' } : {});
  if (isBoss && cu.kind === 'spot') { for (let i = 0; i < 3; i++) { const ph = (tt * 1.1 + i / 3) % 1; ctx.save(); ctx.globalAlpha = 1 - ph; ctx.fillStyle = '#9FD3FF'; ell2(ctx, W / 2 - 150 + i * 150, 820 + ph * 140, 10, 15); ctx.restore(); } }
  if (isBoss && tt > M.splash && cu.kind !== 'hook') { ctx.fillStyle = 'rgba(40,60,90,0.3)'; ell2(ctx, W / 2 - 60, 1500, 80, 110); }
  ctx.restore();
  if (cu.kind === 'spot') { ctx.save(); const g = ctx.createRadialGradient(W / 2, 1100, 250, W / 2, 1100, 900); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(5,5,15,0.75)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  LT.grade(ctx, 'evening', { vignette: 0.3 });
}

// ---------------- UI ----------------
const LESSON = {
  0: [{ type: 'pill', text: 'Cheers!', ru: 'Будем!' }, { type: 'small', text: 'одно слово для любого тоста' }],
  1: [{ type: 'wrong', text: 'I want to drink for you', ru: '«пить для тебя» — звучит странно' }],
  '1q': [{ type: 'wrong', text: 'I want to drink for you' }, { type: 'text', text: 'А как правильно? Пиши в комменты!', col: UI.pink }],
  '1a': [{ type: 'wrong', text: 'I want to drink for you' }, { type: 'right', text: "Here's to you!", ru: 'За вас!' }, { type: 'right', text: "Let's drink to you!", ru: 'Выпьем за вас!' }, { type: 'small', text: 'за кого-то пьют с TO, а не с FOR' }],
  2: [{ type: 'pill', text: 'raise a glass to…', ru: 'поднять бокал за…' }, { type: 'small', text: "I'd like to raise a glass to our team!" }],
  3: [{ type: 'pill', text: 'a pat on the back', ru: 'похвала' }, { type: 'small', text: 'буквально: похлопать по спине' }],
  4: [{ type: 'text', text: "I couldn't have asked for a better team." }, { type: 'small', text: '= Лучшей команды и пожелать нельзя.', col: UI.pink }],
  5: [{ type: 'text', text: "I'd be remiss not to mention…" }, { type: 'small', text: '= Было бы упущением не упомянуть…', col: UI.pink }, { type: 'small', text: 'так элегантно передают слово' }],
};
function lessonFor(tt) {
  const lv = { a1_nar: 0, a2_nar: 1, b1_nar: 2, b2_nar: 3, c1_nar: 4, c2_nar: 5 };
  for (const [id, i] of Object.entries(lv)) if (win(tt, M[id].t0 + 0.3, M[id].t1 + 0.4)) return { i, rows: LESSON[i], a: Math.min(after(tt, M[id].t0 + 0.3, 0.4), 1 - after(tt, M[id].t1 + 0.1, 0.3)) };
  if (win(tt, M.quiz, M.a2_ans.t0)) return { i: 1, rows: LESSON['1q'], a: 1, quiz: true };
  if (win(tt, M.a2_ans.t0, M.a2_ans.t1 + 0.4)) return { i: 1, rows: LESSON['1a'], a: 1 };
  return null;
}
// narrator captions: chunks of up to 3 words, broken at punctuation
const CHUNKS = [];
for (const e of EV) if (e.who === 'nar') { let cur = [];
  const ws = WD[e.id].words; ws.forEach((w, i) => { cur.push(w); const end = /[.!?,…:—]$/.test(w[0]) || cur.length >= 3 || i === ws.length - 1;
    if (end) { CHUNKS.push({ t0: e.t0 + cur[0][1], text: cur.map(x => x[0]).join(' ').replace(/[«»"]/g, '').replace(/[,:—–-]+$/, '').trim().toUpperCase() }); cur = []; } });
  CHUNKS.push({ t0: e.t1 + 0.05, text: '' }); }
const chunkAt = tt => { let c = null; for (const k of CHUNKS) if (tt >= k.t0) c = k; return c; };
const speakerX = { her: POS.her + 40, boss: POS.boss - 40, tom: POS.tom + 40, crowd: 540 };
function ui(ctx, tt, cam, cu) {
  const lv = lvlAt(tt);
  // hook title stack
  if (win(tt, M.hookB, M.hookB + 3.3)) { const a = Math.min(after(tt, M.hookB, 0.3), 1 - after(tt, M.hookB + 3.0, 0.3)); ctx.save(); ctx.globalAlpha = a;
    const lines = [['КОРПОРАТИВ.', UI.ink], ['ТЕБЕ ДАЛИ', UI.ink], ['МИКРОФОН', UI.pink], ['ЧТО СКАЖЕШЬ?', UI.ink]]; T.card(ctx, 110, 200, W - 220, 400, 36);
    ctx.textAlign = 'center'; lines.forEach(([s, c], i) => { ctx.font = `${i === 2 ? 104 : 72}px ${T.FONT(900)}`; const k = E.back(after(tt, M.hookB + 0.15 * i, 0.3)); ctx.save(); ctx.translate(W / 2, 290 + i * 92 + (i > 2 ? 10 : 0)); ctx.scale(k, k); ctx.fillStyle = c; ctx.fillText(s, 0, 0); ctx.restore(); });
    ctx.restore(); }
  if (tt >= M.hookB && tt < M.outro) T.levelBar(ctx, lv, after(tt, M.hookB + 0.3, 0.3), lv < 0 ? 0 : lv);
  // speech bubble or lesson card
  const les = lessonFor(tt), e = lineAt(tt);
  if (les) { T.lessonCard(ctx, les.i, les.rows, les.a);
    if (les.quiz) { const n = 3 - Math.floor((tt - M.quiz) / 0.8); if (n >= 1) { ctx.save(); const u = ((tt - M.quiz) / 0.8) % 1, k = E.back(clamp(u / 0.3)); ctx.translate(W / 2, 1010); ctx.scale(k, k);
      ell(ctx, 0, 0, 150, 150); ctx.fillStyle = UI.pink; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = UI.ink; ctx.stroke(); ctx.font = `200px ${T.FONT(900)}`; ctx.textAlign = 'center'; T.outlined(ctx, String(n), 0, 72, '#FFF', UI.ink, 12); ctx.restore(); } } }
  else if (e && e.who !== 'nar' && !win(tt, M.hookB, M.hookB + 0.01)) {
    const en = LINE[e.id].text, ws = WD[e.id].words, el = tt - e.t0; let k = 0; ws.forEach(w => { if (el >= w[1] - 0.05) k++; });
    const shown = ws.length ? k / ws.length : 1, w0 = ws.length ? ws[0][1] : 0, a = Math.min(after(tt, e.t0 + w0 - 0.25, 0.2), 1 - after(tt, e.t1 + 0.2, 0.15));
    let tailX = null; if (!cu) tailX = (speakerX[e.who] - cam.x) * cam.z + W / 2; else tailX = W / 2;
    T.bubble(ctx, { en, ru: RU[e.id], shown: Math.max(shown, tt > e.t1 ? 1 : 0), tag: TAG[e.who], tagCol: e.who === 'boss' ? '#4A5A7A' : e.who === 'tom' ? '#2F7A6B' : UI.green, tailX, a, y: lv >= 0 ? 232 : 200 });
  }
  // captions: narrator chunks; special beats
  const ch = chunkAt(tt); if (ch && ch.text) T.caption(ctx, ch.text, tt - ch.t0, 1430);
  if (win(tt, M.silence + 0.1, M.a1_boss.t0)) T.caption(ctx, 'ТИШИНА…', tt - M.silence - 0.1, 1430, '#FFFFFF');
  if (win(tt, M.splash + 0.1, M.b1_boss.t0)) T.caption(ctx, 'ПЛЮХ!', tt - M.splash - 0.1, 1430);
  if (win(tt, M.pats + 0.35, M.pats + 1.5)) T.caption(ctx, 'ХЛОП!', tt - M.pats - 0.35, 1430);
  if (win(tt, M.spot, M.spot + 0.9)) T.caption(ctx, 'НАШ БОСС!', tt - M.spot, 1430);
  // calendar: "every year"
  if (win(tt, M.cal - 0.1, M.c1_nar.t0 + 1.2)) { const u = tt - M.cal, a = Math.min(after(tt, M.cal - 0.1, 0.2), 1 - after(tt, M.c1_nar.t0 + 0.9, 0.3)), yr = 2027 + Math.min(5, Math.floor(Math.max(0, u) / 0.25));
    ctx.save(); ctx.globalAlpha = a; ctx.translate(W - 240, 700); ctx.rotate(0.06); T.card(ctx, -150, -150, 300, 300, 26, '#FFFFFF'); rr(ctx, -150, -150, 300, 80, 26); ctx.fillStyle = '#E53935'; ctx.fill();
    ctx.font = `40px ${T.FONT(900)}`; ctx.textAlign = 'center'; ctx.fillStyle = '#FFF'; ctx.fillText('NEW YEAR', 0, -96); ctx.font = `92px ${T.FONT(900)}`; ctx.fillStyle = UI.ink; ctx.fillText(u > 1.6 ? '∞' : String(yr), 0, 60); ctx.restore();
    if (u > 0.2) T.caption(ctx, 'КАЖДЫЙ ГОД?!', u - 0.2, 1430); }
  if (tt < M.outro && !cu) T.watermark(ctx); else if (cu && tt < M.outro) T.watermark(ctx);
  // level title cards on top
  LV.forEach((L, i) => { if (win(tt, L.t0, L.t0 + CARD)) T.levelCard(ctx, i, (tt - L.t0) / CARD, tt); });
}

// ---------------- end screen ----------------
function endScreen(ctx, tt) {
  const u = tt - M.outro; ctx.fillStyle = '#F7B8CF'; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.translate(W / 2, H / 2); ctx.rotate(-0.5);
  ctx.fillStyle = 'rgba(255,255,255,0.28)'; for (let i = -30; i < 30; i++) ctx.fillRect(i * 90 + (u * 30) % 90, -2000, 40, 4000); ctx.restore();
  ctx.textAlign = 'center'; const k = E.back(clamp(u / 0.4)); ctx.save(); ctx.translate(W / 2, 260); ctx.scale(k, k); ctx.font = `86px ${T.FONT(900)}`; ctx.fillStyle = UI.ink; ctx.fillText('А КАКОЙ ТОСТ', 0, 0); ctx.fillStyle = UI.pink; T.outlined(ctx, 'СКАЖЕШЬ ТЫ?', 0, 100, UI.pink, '#FFF', 10); ctx.restore();
  const pills = [["I want to drink for you", true], ["Here's to you!"], ["I'd like to raise a glass to…"], ["I couldn't have asked for a better team"], ["I'd be remiss not to mention…"]];
  pills.forEach(([s, bad], i) => { const a = E.back(clamp((u - 0.3 - i * 0.18) / 0.3)); if (a <= 0) return; ctx.save(); ctx.translate(W / 2, 500 + i * 108); ctx.scale(a, a); ctx.font = `42px ${T.FONT(800)}`; const tw = ctx.measureText(s).width + 70;
    rr(ctx, -tw / 2, -40, tw, 80, 40); ctx.fillStyle = bad ? '#E8DCE0' : '#F5A623'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = UI.ink; ctx.stroke(); ctx.fillStyle = bad ? '#8A8288' : UI.ink; ctx.fillText(s, 0, 14);
    if (bad) { ctx.strokeStyle = '#E53935'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-tw / 2 + 30, 2); ctx.lineTo(tw / 2 - 30, 2); ctx.stroke(); } ctx.restore(); });
  const a2 = clamp((u - 1.4) / 0.3); ctx.save(); ctx.globalAlpha = a2; ctx.font = `60px ${T.FONT(900)}`; ctx.fillStyle = UI.ink; ctx.fillText('ПИШИ В КОММЕНТЫ', W / 2, 1110);
  ctx.beginPath(); ctx.moveTo(W / 2 - 22, 1140); ctx.lineTo(W / 2 + 22, 1140); ctx.lineTo(W / 2, 1172); ctx.closePath(); ctx.fill();
  const press = win(u, 2.6, 2.8) ? 0.92 : 1; ctx.translate(W / 2, 1250); ctx.scale(press, press); rr(ctx, -230, -55, 460, 110, 55); ctx.fillStyle = u > 2.7 ? '#9E9E9E' : UI.pink; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = UI.ink; ctx.stroke();
  ctx.font = `50px ${T.FONT(900)}`; ctx.fillStyle = '#FFF'; ctx.fillText(u > 2.7 ? 'ТЫ С НАМИ ✓' : 'ПОДПИСАТЬСЯ', 0, 18); ctx.restore();
  if (a2 > 0) { const cx = lerp(W / 2 + 320, W / 2 + 90, E.inOut(clamp((u - 1.7) / 0.8))), cy = lerp(1420, 1275, E.inOut(clamp((u - 1.7) / 0.8))); ctx.save(); ctx.translate(cx, cy); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 70); ctx.lineTo(18, 54); ctx.lineTo(32, 82); ctx.lineTo(44, 76); ctx.lineTo(30, 48); ctx.lineTo(52, 48); ctx.closePath(); ctx.fillStyle = '#FFF'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = UI.ink; ctx.stroke(); ctx.restore(); }
  // the cast cheering at the bottom
  const cast = [[200, LOOK.tom, 'grin', {}], [420, LOOK.her, 'happy', {}], [660, LOOK.boss, 'smile', { tie: '#C62F3B' }], [880, LOOK.linda, 'grin', {}]];
  cast.forEach(([x, L, ex, acc], i) => { const bob = Math.abs(Math.sin(u * 4 + i)) * 20; PP.personBust(ctx, x, 1760 - bob, 0.95, i === 2 && tt > M.splash ? { ...L, top: R.shade(L.top, -0.12) } : L,
    { face: { ...R.expr(ex), blink: blink(tt, i), talk: i === 1 ? talk('her', tt) : 0 }, hands: [{ side: 1, hand: [130, -170 - bob], grip: 'hold', item: c => T.flute(c, 1.1, 0.7) }] }, acc); });
}

// ---------------- frame ----------------
function frame(ctx, tt) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none';
  if (tt >= M.outro) { endScreen(ctx, tt); return; }
  const cu = cuAt(tt); let cam = { x: 540, y: 1215, z: 1.24 };
  if (cu) cuScene(ctx, tt, cu); else cam = partyScene(ctx, tt);
  ui(ctx, tt, cam, cu);
}

// ---------------- sound plan (for mix.py) ----------------
function soundPlan() {
  const S = [];
  for (const e of EV) S.push({ file: `audio/${e.id}.mp3`, t: e.t0, vol: e.who === 'nar' ? 1.0 : 0.95 });
  LV.forEach(L => S.push({ file: 'sfx/whoosh.mp3', t: L.t0, vol: 0.5 }));
  for (const e of EV) if (e.who !== 'nar') S.push({ file: 'sfx/pop.mp3', t: e.t0 - 0.12, vol: 0.25 });
  S.push({ file: 'sfx/clink.mp3', t: 0.3, vol: 0.5 }, { file: 'sfx/scratch.mp3', t: M.hookB - 0.05, vol: 0.35 },
    { file: 'sfx/crickets.mp3', t: M.silence, vol: 0.5 }, { file: 'sfx/pour.mp3', t: M.pour + 0.2, vol: 0.55 }, { file: 'sfx/tick.mp3', t: M.quiz, vol: 0.45 }, { file: 'sfx/ding.mp3', t: M.a2_ans.t0, vol: 0.4 },
    { file: 'sfx/cheer.mp3', t: M.b1_crowd.t0, vol: 0.45 }, { file: 'sfx/splash.mp3', t: M.splash + 0.4, vol: 0.6 }, { file: 'sfx/slap.mp3', t: M.pats + 0.35, vol: 0.7 }, { file: 'sfx/spit.mp3', t: M.pats + 0.45, vol: 0.6 },
    { file: 'sfx/aww.mp3', t: M.hug, vol: 0.45 }, { file: 'sfx/flip.mp3', t: M.cal, vol: 0.5 }, { file: 'sfx/drumroll.mp3', t: M.c2_her.t1 - 1.8, vol: 0.35 }, { file: 'sfx/spot.mp3', t: M.spot, vol: 0.6 },
    { file: 'sfx/cheer.mp3', t: M.c2_crowd.t0, vol: 0.5 }, { file: 'sfx/clink.mp3', t: M.c2_crowd.t0 + 0.2, vol: 0.5 }, { file: 'sfx/tada.mp3', t: M.outro, vol: 0.4 }, { file: 'sfx/pop.mp3', t: M.outro + 2.65, vol: 0.4 });
  return S;
}

module.exports = { frame, TOTAL, M, LV, EV, soundPlan, FPS, RU, LINE };

if (require.main === module) {
  const [cmd, a, b, c] = process.argv.slice(2);
  if (cmd === 'info') { console.log('total', TOTAL.toFixed(2)); console.log(JSON.stringify({ M: Object.fromEntries(Object.entries(M).map(([k, v]) => [k, typeof v === 'number' ? +v.toFixed(2) : +v.t0.toFixed(2)])), LV: LV.map(l => +l.t0.toFixed(2)) })); }
  if (cmd === 'srt') { const ts = x => { const ms = Math.round(x * 1000), h = Math.floor(ms / 3600000), m = Math.floor(ms / 60000) % 60, s = Math.floor(ms / 1000) % 60; return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')},${String(ms % 1000).padStart(3, '0')}`; };
    const out = []; EV.forEach(e => { const txt = e.who === 'nar' ? LINE[e.id].text : `${LINE[e.id].text}\n${RU[e.id] || ''}`.trim(); out.push(`${out.length + 1}\n${ts(e.t0)} --> ${ts(e.t1)}\n${txt}\n`); });
    fs.writeFileSync(a || 'out/toast.srt', out.join('\n')); }
  if (cmd === 'sounds') fs.writeFileSync('sounds.json', JSON.stringify({ total: TOTAL, sounds: soundPlan() }, null, 1));
  if (cmd === 'still') { const ts = a.split(',').map(Number), cv = createCanvas(W, H), x = cv.getContext('2d'), sheet = createCanvas(W / 2 * ts.length, H / 2), sx = sheet.getContext('2d');
    ts.forEach((tt, i) => { frame(x, tt); sx.drawImage(cv, i * W / 2, 0, W / 2, H / 2); }); fs.writeFileSync(b, sheet.toBuffer('image/png')); }
  if (cmd === 'frames') { // render frames [f0, f1) to an mp4 (no audio)
    const f0 = +a, f1 = Math.min(+b, Math.ceil(TOTAL * FPS)), cv = createCanvas(W, H), x = cv.getContext('2d');
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-r', String(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', c], { stdio: ['pipe', 'inherit', 'inherit'] });
    (async () => { for (let f = f0; f < f1; f++) { frame(x, f / FPS); const buf = Buffer.from(x.getImageData(0, 0, W, H).data.buffer); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); if (f % 150 === 0) console.error('frame', f); } ff.stdin.end(); })();
  }
}
