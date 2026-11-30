// THE FAKE INVOICE — our own design, never resembling a real tax notice: no coat of arms, no logos, no QR/barcodes, no agency
// names, no real form numbers. Always marked «ВЫДУМАНО» (a red corner box from frame 0 + a big diagonal watermark).
//   drawInvoice(g, W, H, opts)   → paints the page on a canvas (used as a 3D texture by Invoice3D, or as a 2D image)
//   <InvoiceCard x y w at rows total .../>  → 2D paper card (HTML) that slides/settles in; rows type in one by one.
// The total is printed only when `total` is passed (no rolling digits on paper: it is "printed", i.e. appears whole).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT, ease } from "../theme";
import { BT, clamp } from "./theme";
import { useFontGate } from "./fontGate";

export type InvRow = [string, string];
export const INVOICE_ROWS: InvRow[] = [
  ["Плательщик", "вы"],
  ["За что", "выдох (углекислый газ)"],
  ["Период", "за год"],
  ["Тариф", "цена тонны CO2 в Европе"],
];
export type InvoiceOpts = { rows?: InvRow[]; shown?: number; total?: string; title?: string; sub?: string; name?: string; paid?: boolean };

export function drawInvoice(g: CanvasRenderingContext2D, W: number, H: number, o: InvoiceOpts = {}) {
  const rows = o.rows ?? INVOICE_ROWS, shown = o.shown ?? rows.length;
  g.fillStyle = BT.paper; g.fillRect(0, 0, W, H);
  // paper fibre noise (deterministic)
  let s = 11; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(120,100,70,${rnd() * 0.05})`; g.fillRect(rnd() * W, rnd() * H, 1.6, 1.6); }
  const m = W * 0.08; const u = W / 100;
  g.textBaseline = "alphabetic";
  // header band (plain ink rule, no emblems)
  g.fillStyle = BT.ink; g.font = `900 ${u * 6.6}px Montserrat, sans-serif`; g.textAlign = "left"; // editor pass: 7.6 → 6.6 so the stamp box has clear space
  g.fillText(o.title ?? "КВИТАНЦИЯ", m, H * 0.11);
  g.font = `700 ${u * 4.6}px Montserrat, sans-serif`; g.fillStyle = BT.inkDim;
  g.fillText(o.sub ?? "налог на дыхание", m, H * 0.155);
  g.fillStyle = BT.ink; g.fillRect(m, H * 0.18, W - 2 * m, u * 0.5);
  // corner box «ВЫДУМАНО» (always present)
  g.save(); g.translate(W - m - u * 23, H * 0.035); g.rotate(0.05); g.strokeStyle = BT.stamp; g.lineWidth = u * 0.7; g.strokeRect(0, 0, u * 23, u * 8);
  g.fillStyle = BT.stamp; g.font = `900 ${u * 3.7}px Montserrat, sans-serif`; g.textAlign = "center"; g.fillText("ВЫДУМАНО", u * 11.5, u * 5.4); g.restore();
  if (o.name) { g.textAlign = "left"; g.fillStyle = BT.ink; g.font = `800 ${u * 5}px Montserrat, sans-serif`; g.fillText(o.name, m, H * 0.235); }
  // rows
  const y0 = H * (o.name ? 0.3 : 0.26), rh = H * 0.085;
  rows.forEach(([a, b], i) => {
    if (i >= shown) return;
    const y = y0 + i * rh;
    g.textAlign = "left"; g.fillStyle = BT.inkDim; g.font = `600 ${u * 4.0}px "Golos Text", Montserrat, sans-serif`; g.fillText(a, m, y);
    g.fillStyle = BT.ink; g.font = `800 ${u * 4.6}px Montserrat, sans-serif`; g.fillText(b, m, y + u * 5.6);
    g.fillStyle = "rgba(0,0,0,0.12)"; g.fillRect(m, y + u * 8.2, W - 2 * m, 2);
  });
  // total
  const ty = y0 + rows.length * rh + H * 0.03;
  g.fillStyle = BT.ink; g.fillRect(m, ty, W - 2 * m, u * 0.5);
  g.textAlign = "left"; g.font = `800 ${u * 4.4}px Montserrat, sans-serif`; g.fillText("ИТОГО К ОПЛАТЕ", m, ty + u * 8);
  if (o.total) { g.textAlign = "right"; g.font = `900 ${u * 12}px Montserrat, sans-serif`; g.fillText(o.total, W - m, ty + u * 21); }
  // diagonal watermark
  g.save(); g.translate(W / 2, H * 0.62); g.rotate(-0.42); g.textAlign = "center"; g.font = `900 ${u * 17}px Montserrat, sans-serif`;
  g.strokeStyle = "rgba(200,50,58,0.38)"; g.lineWidth = u * 0.6; g.strokeText("ВЫДУМАНО", 0, 0); g.restore();
  // footer
  g.textAlign = "left"; g.fillStyle = BT.inkDim; g.font = `600 ${u * 3.2}px "Golos Text", Montserrat, sans-serif`;
  g.fillText("Документ придуман для мысленного эксперимента.", m, H * 0.93); g.fillText("Такого налога нет. Платить не нужно.", m, H * 0.93 + u * 4.4);
}

/** 2D invoice card. `at` = frame it lands; rows type in every `rowEvery` frames after `rowsAt`; total appears at `totalAt`. */
export const InvoiceCard: React.FC<{
  x: number; y: number; w?: number; at?: number; rot?: number; rowsAt?: number; rowEvery?: number; totalAt?: number; total?: string;
  rows?: InvRow[]; name?: string; title?: string; sub?: string; from?: [number, number];
}> = ({ x, y, w = 640, at = 0, rot = -3, rowsAt = 0, rowEvery = 6, totalAt = 9999, total, rows = INVOICE_ROWS, name, title, sub, from = [0, 140] }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 12], [0, 1], { ...clamp, easing: ease.out });
  const shown = Math.max(0, Math.min(rows.length, Math.floor((f - rowsAt) / rowEvery) + 1));
  const ref = React.useRef<HTMLCanvasElement>(null);
  const W = 1000, H = 1414;
  const ready = useFontGate();
  const key = `${ready}|${shown}|${f >= totalAt ? total : ""}|${name}|${title}|${sub}`;
  React.useLayoutEffect(() => { const g = ref.current?.getContext("2d"); if (g && ready) drawInvoice(g, W, H, { rows, shown, total: f >= totalAt ? total : undefined, name, title, sub }); }, [key]);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: w * 1.414, opacity: Math.min(1, p * 2),
      transform: `translate(${from[0] * (1 - p)}px, ${from[1] * (1 - p)}px) rotate(${rot + (1 - p) * 5}deg)`,
      filter: "drop-shadow(0 26px 30px rgba(0,0,0,.5))" }}>
      <canvas ref={ref} width={W} height={H} style={{ width: "100%", height: "100%", borderRadius: 6 }} />
    </div>
  );
};
