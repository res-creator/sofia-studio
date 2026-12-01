// EP26 thumbnails (owner's Hong Kong look): node ep19_kiruna/cover.js after cover_base.py
const K = require('../atlaskit/core'); const fs = require('fs'); const { loadImage } = require('@napi-rs/canvas');
const W = 1280, H = 720, Y = '#FFE01B';
const line = (ctx, s, x, y, size, color) => { ctx.save(); ctx.font = `${size}px Anton`; ctx.letterSpacing = '0px';
  ctx.shadowColor = 'rgba(0,0,0,0.75)'; ctx.shadowBlur = 22; ctx.shadowOffsetY = 5; ctx.fillStyle = color; ctx.fillText(s, x, y);
  ctx.shadowColor = 'transparent'; ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.strokeText(s, x, y); ctx.fillText(s, x, y); ctx.restore(); };
const arrow = (ctx, x0, y0, cx, cy, x1, y1, color = Y) => { ctx.save(); ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 4; ctx.lineWidth = 12;
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(cx, cy, x1, y1); ctx.stroke();
  const a = Math.atan2(y1 - cy, x1 - cx), L = 46; ctx.beginPath(); ctx.moveTo(x1 + Math.cos(a) * 18, y1 + Math.sin(a) * 18);
  ctx.lineTo(x1 + Math.cos(a + 2.55) * L, y1 + Math.sin(a + 2.55) * L); ctx.lineTo(x1 + Math.cos(a - 2.55) * L, y1 + Math.sin(a - 2.55) * L); ctx.closePath(); ctx.fill(); ctx.restore(); };
const make = async (base, out, lines, arr, shade) => { const cv = K.createCanvas(W, H), ctx = cv.getContext('2d'); ctx.drawImage(await loadImage(base), 0, 0, W, H);
  if (shade) { // critics Nov 29 2026: make the valley read as "in the shade" — cold blue, darker than the sunny peaks
    ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(40,70,140,0.85)'; ctx.beginPath();
    for (const [x, y] of shade) ctx.lineTo(x, y); ctx.closePath(); ctx.filter = 'blur(18px)'; ctx.fill(); ctx.restore();
    ctx.save(); ctx.globalCompositeOperation = 'soft-light'; const sg = ctx.createLinearGradient(0, 0, 0, 380); sg.addColorStop(0, 'rgba(255,230,140,0.5)'); sg.addColorStop(1, 'rgba(255,230,140,0)'); ctx.fillStyle = sg; ctx.fillRect(0, 0, W, 380); ctx.restore(); }
  for (const [s, y, size, c] of lines) line(ctx, s, 56, y, size, c); if (arr) arrow(ctx, ...arr); fs.writeFileSync(out, cv.toBuffer('image/jpeg', 93)); console.log(out); };
(async () => {
  process.chdir(__dirname + '/..');
  await make('covers_v5_base/indiancreek.jpg', 'ep26_indiancreek/indiancreek_cover_A.jpg', [['MIAMI', 200, 120, '#FFFFFF'], ['89 PEOPLE', 350, 140, '#FFE01B'], ['16 POLICE', 530, 180, '#FFE01B']], [820, 250, 1040, 150, 1175, 305]);
  await make('covers_v5_base/indiancreek.jpg', 'ep26_indiancreek/indiancreek_cover_B.jpg', [['BILLIONAIRE', 200, 120, '#FFFFFF'], ['ISLAND', 350, 140, '#FFE01B'], ['NO VISITORS', 530, 170, '#FFE01B']], [820, 250, 1040, 150, 1175, 305]);
})();
