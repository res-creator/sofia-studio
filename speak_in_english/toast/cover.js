// Cover 1080x1920: an episode frame + big title. Usage: node cover.js <t> out/cover.png
const fs = require('fs'); const { createCanvas } = require('@napi-rs/canvas');
const T = require('./toastkit'); const { frame } = require('./episode');
const [tt, out] = [+(process.argv[2] || 49.2), process.argv[3] || 'out/cover.png'];
const { W, H, UI, FONT } = T, cv = createCanvas(W, H), x = cv.getContext('2d');
frame(x, tt);
// dim top for title
const g = x.createLinearGradient(0, 0, 0, 760); g.addColorStop(0, 'rgba(10,14,40,0.92)'); g.addColorStop(1, 'rgba(10,14,40,0)');
x.fillStyle = g; x.fillRect(0, 0, W, 760);
x.textAlign = 'center';
x.save(); x.translate(W / 2, 250); x.rotate(-0.035);
x.font = `120px ${FONT(900)}`; T.outlined(x, 'ТОСТ', 0, 0, '#FFFFFF', UI.ink, 16);
x.font = `88px ${FONT(900)}`; T.outlined(x, 'НА АНГЛИЙСКОМ', 0, 110, '#FFD23F', UI.ink, 14);
x.restore();
// level strip A1 -> C2
const L = T.LEVELS, pw = 140, gap = 14, x0 = W / 2 - (L.length * pw + (L.length - 1) * gap) / 2;
L.forEach((l, i) => { const px = x0 + i * (pw + gap), py = 440; x.beginPath(); x.roundRect(px, py, pw, 76, 38); x.fillStyle = l.col || l.color || l[1]; x.fill(); x.lineWidth = 6; x.strokeStyle = UI.ink; x.stroke();
  x.font = `48px ${FONT(900)}`; x.fillStyle = '#FFF'; x.fillText(l.id || l.name || l[0], px + pw / 2, py + 55); });
fs.writeFileSync(out, cv.toBuffer('image/png')); console.log('ok', out);
