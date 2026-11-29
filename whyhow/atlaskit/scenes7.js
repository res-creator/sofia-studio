// atlaskit scenes, set 7: sunvalley — cross-section of a deep east-west valley in winter (Rjukan, EP22).
// sunvalley(ctx, t, d, p): p.mode 'shadow' | 'mirror' | 'cable' | 'all'; p.at (s) when the lines start drawing. Not to scale.
const K = require('./core');
const { W, H, C, F, clamp, seg, E, hexA, text } = K;
const SUN = [130, 40], PEAK = [420, 170], FLOOR = 860, R0 = [1150, 860], R1 = [1920, 330];
const slopeY = x => R0[1] + (R1[1] - R0[1]) * (x - R0[0]) / (R1[0] - R0[0]);
const rayY = x => SUN[1] + (PEAK[1] - SUN[1]) * (x - SUN[0]) / (PEAK[0] - SUN[0]);
const MIR = [1560, slopeY(1560)], SQ = [900, FLOOR], CAB0 = [1180, slopeY(1180) - 8], CAB1 = [1760, slopeY(1760) - 8];
function terrain(ctx) {
  ctx.beginPath(); ctx.moveTo(-10, H); ctx.lineTo(-10, 420); ctx.lineTo(PEAK[0], PEAK[1]); ctx.lineTo(560, 300); ctx.lineTo(700, FLOOR); ctx.lineTo(R0[0], R0[1]); ctx.lineTo(R1[0], R1[1]); ctx.lineTo(W + 10, H); ctx.closePath();
}
function houses(ctx, xs) { for (const [x, s] of xs) { const y = x < R0[0] ? FLOOR : slopeY(x); ctx.fillStyle = '#C7B79A'; ctx.fillRect(x - 14 * s, y - 22 * s, 28 * s, 22 * s); ctx.fillStyle = '#8E3B2E';
  ctx.beginPath(); ctx.moveTo(x - 18 * s, y - 22 * s); ctx.lineTo(x, y - 36 * s); ctx.lineTo(x + 18 * s, y - 22 * s); ctx.fill(); } }
function line(ctx, a, b, u, col, w) { if (u <= 0) return; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u); ctx.stroke(); }
function sunvalley(ctx, t, d, p) {
  const mode = p.mode || 'all', at = p.at || 0.3, Y = C.yellow;
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#6FA2D6'); g.addColorStop(1, '#C9DDEE'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // sun + glow
  const sg = ctx.createRadialGradient(SUN[0], SUN[1], 10, SUN[0], SUN[1], 260); sg.addColorStop(0, hexA('#FFF6C7', 0.95)); sg.addColorStop(0.3, hexA(Y, 0.35)); sg.addColorStop(1, hexA(Y, 0)); ctx.fillStyle = sg; ctx.fillRect(0, 0, 520, 420);
  ctx.fillStyle = '#FFF2B3'; ctx.beginPath(); ctx.arc(SUN[0], SUN[1], 46, 0, 7); ctx.fill();
  const u0 = E.out(clamp(seg(t, at, at + 1.2)));
  // terrain: dark forested slopes, snowy peak
  const tg = ctx.createLinearGradient(0, 160, 0, H); tg.addColorStop(0, '#F2F5F8'); tg.addColorStop(0.12, '#7E8C84'); tg.addColorStop(0.35, '#3E5046'); tg.addColorStop(1, '#25332B'); ctx.fillStyle = tg; terrain(ctx); ctx.fill();
  // sunlit upper north slope (above the ray): warm tint
  ctx.save(); terrain(ctx); ctx.clip(); ctx.fillStyle = hexA('#FFD86B', 0.55 * u0); ctx.beginPath(); ctx.moveTo(PEAK[0], PEAK[1]); ctx.lineTo(W, rayY(W)); ctx.lineTo(W, 0); ctx.lineTo(PEAK[0], 0); ctx.fill(); ctx.restore();
  // the mountain's shadow: everything below the last ray, right of the peak (air and ground)
  ctx.fillStyle = `rgba(12,22,44,${0.5 * u0})`; ctx.beginPath(); ctx.moveTo(PEAK[0], PEAK[1]); ctx.lineTo(W, rayY(W)); ctx.lineTo(W, H); ctx.lineTo(560, H); ctx.lineTo(560, 300); ctx.closePath(); ctx.fill();
  text(ctx, 'SHADOW', 760, 640, { size: 40, font: F.head, color: hexA('#FFFFFF', 0.55 * u0), ls: 6 });
  houses(ctx, [[760, 1], [820, 1.1], [880, 1], [960, 1.2], [1030, 1], [1100, 1.1], [1200, 1], [1260, 1.1], [1330, 1], [1400, 0.9]]);
  // the last sun ray over the peak
  line(ctx, SUN, [W, rayY(W)], u0, hexA(Y, 0.95), 5);
  text(ctx, 'GAUSTATOPPEN · 1,883 M', PEAK[0], PEAK[1] - 26, { size: 30, font: F.bold, align: 'center', color: '#FFFFFF', shadow: 14, alpha: u0 });
  text(ctx, 'NO DIRECT SUN · LATE SEPT – MID-MARCH', 930, 960, { size: 34, font: F.bold, align: 'center', color: '#FFFFFF', shadow: 12, alpha: E.out(clamp(seg(t, at + 0.6, at + 1.3))) });
  if (mode !== 'mirror' && mode !== 'all') text(ctx, 'RJUKAN', 930, 905, { size: 30, font: F.monoB, align: 'center', color: hexA('#FFFFFF', 0.8), shadow: 8, alpha: u0 });
  if (mode === 'mirror' || mode === 'all') {
    const u1 = E.inOut(clamp(seg(t, at + 1.2, at + 2.4))), u2 = E.inOut(clamp(seg(t, at + 2.4, at + 3.4)));
    // critics Nov 29 2026: bigger, brighter mirrors + beam; label kept inside the frame on a dark plate
    line(ctx, SUN, MIR, u1, hexA(Y, 0.35), 22); line(ctx, MIR, SQ, u2, hexA(Y, 0.35), 22);
    line(ctx, SUN, MIR, u1, Y, 9); line(ctx, MIR, SQ, u2, Y, 9);
    const mg = ctx.createRadialGradient(MIR[0], MIR[1] - 20, 4, MIR[0], MIR[1] - 20, 110); mg.addColorStop(0, hexA('#FFFFFF', 0.85 * u1)); mg.addColorStop(1, hexA('#FFFFFF', 0));
    ctx.fillStyle = mg; ctx.fillRect(MIR[0] - 110, MIR[1] - 130, 220, 220);
    ctx.save(); ctx.translate(MIR[0], MIR[1] - 22); ctx.rotate(-0.5); ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#1B2430'; ctx.lineWidth = 3;
    for (const dx of [-58, 0, 58]) { ctx.fillRect(dx - 26, -16, 52, 32); ctx.strokeRect(dx - 26, -16, 52, 32); } ctx.restore();
    const la = E.out(clamp(seg(t, at + 1.4, at + 2)));
    if (la > 0) { ctx.save(); ctx.globalAlpha = 0.75 * la; ctx.fillStyle = '#0E1622'; ctx.beginPath(); ctx.roundRect(MIR[0] - 470, MIR[1] - 152, 400, 56, 10); ctx.fill(); ctx.restore(); }
    text(ctx, 'SUN MIRRORS · 742 M', MIR[0] - 90, MIR[1] - 112, { size: 34, font: F.bold, align: 'right', color: Y, shadow: 10, alpha: la });
    if (u2 > 0.98) { const pulse = 0.8 + 0.2 * Math.sin(t * 4); const eg = ctx.createRadialGradient(SQ[0], SQ[1] - 4, 4, SQ[0], SQ[1] - 4, 120); eg.addColorStop(0, hexA('#FFF6C7', 0.95 * pulse)); eg.addColorStop(1, hexA(Y, 0));
      ctx.fillStyle = eg; ctx.beginPath(); ctx.ellipse(SQ[0], SQ[1] - 4, 120, 26, 0, 0, 7); ctx.fill();
      text(ctx, 'TOWN SQUARE · ~600 M² OF SUN', SQ[0] - 40, SQ[1] - 80, { size: 30, font: F.bold, align: 'center', color: '#FFFFFF', shadow: 12, alpha: E.out(clamp(seg(t, at + 3.4, at + 4))) }); }
  }
  if (mode === 'cable' || mode === 'all') {
    const u = E.out(clamp(seg(t, at + 1.0, at + 2.0))), c = E.inOut(clamp(seg(t, at + 2.0, at + 5.0)));
    line(ctx, CAB0, CAB1, u, '#FFFFFF', 3);
    if (u > 0.99) { const x = CAB0[0] + (CAB1[0] - CAB0[0]) * c, y = CAB0[1] + (CAB1[1] - CAB0[1]) * c; ctx.fillStyle = '#D9342B'; ctx.fillRect(x - 18, y + 4, 36, 26); ctx.fillStyle = '#FFFFFF'; ctx.fillRect(x - 12, y + 9, 24, 8);
      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 4); ctx.stroke(); }
    text(ctx, 'KROSSOBANEN · UP TO 886 M', CAB1[0] - 30, CAB1[1] - 50, { size: 30, font: F.bold, align: 'right', color: Y, shadow: 10, alpha: E.out(clamp(seg(t, at + 1.6, at + 2.2))) });
  }
  text(ctx, 'NOT TO SCALE', W - 40, H - 24, { size: 18, font: F.monoB, align: 'right', color: hexA('#FFFFFF', 0.5) });
}
module.exports = { sunvalley };
