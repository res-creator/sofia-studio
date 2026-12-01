// pn SIGNATURE 1: «НОЧЬ БЕЖИТ ВОКРУГ ПЛАНЕТЫ» — OUR flat world map (equirectangular NASA Blue Marble day + Black Marble night, PD,
// public/pn/img/earth_*.jpg) with the REAL day/night line for a given UTC hour on 9 Dec 2026 (sun declination −22.9°). No WebGL: SVG
// image + mask with a blurred night polygon (soft twilight) + a warm terminator line. Animate `utc` (e.g. kf(f, …)) to make the night run.
//   <NightMap w={1920} utc={9} id="m1" pins={[{ lat: 40.7, lon: -74, label: "НЬЮ-ЙОРК", sub: "04:00", color: PN.sleep, at: 10 }]} />
// mapXY(lat, lon, w) → pixel position on a map of width w (height w/2), for overlays outside the component.
// Night side = where the sun is below the horizon: sin φ sin δ + cos φ cos δ cos H < 0 (H = lon − subsolar lon).
import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { FONT } from "../theme";
import { MOMENT, PN, clamp, ease } from "./theme";

export const mapXY = (lat: number, lon: number, w: number) => ({ x: ((lon + 180) / 360) * w, y: ((90 - lat) / 180) * (w / 2) });
/** Subsolar longitude for a UTC decimal hour (equation of time on 9 Dec ≈ +7.6 min → +1.9°). */
export const subsolarLon = (utc: number) => { let l = (12 - utc) * 15 + 1.9; while (l > 180) l -= 360; while (l < -180) l += 360; return l; };
/** Terminator latitude for each longitude (night lies NORTH of it in December). */
export const terminatorLat = (lon: number, utc: number, decl = MOMENT.decl) => {
  const H = ((lon - subsolarLon(utc)) * Math.PI) / 180, d = (decl * Math.PI) / 180;
  return (Math.atan(-Math.cos(H) / Math.tan(d)) * 180) / Math.PI;
};
/** Is a point in the night (sun below the horizon)? */
export const isNight = (lat: number, lon: number, utc: number, decl = MOMENT.decl) => {
  const H = ((lon - subsolarLon(utc)) * Math.PI) / 180, d = (decl * Math.PI) / 180, p = (lat * Math.PI) / 180;
  return Math.sin(p) * Math.sin(d) + Math.cos(p) * Math.cos(d) * Math.cos(H) < 0;
};
export type MapPin = { lat: number; lon: number; label?: string; sub?: string; color?: string; at: number; side?: "left" | "right"; size?: number };

export const NightMap: React.FC<{
  w?: number; x?: number; y?: number; utc?: number; decl?: number; id: string; pins?: MapPin[]; night?: number; line?: number; dayDim?: number;
  nightTint?: string; children?: React.ReactNode;
}> = ({ w = 1920, x = 0, y = 0, utc = MOMENT.utc, decl = MOMENT.decl, id, pins = [], night = 1, line = 1, dayDim = 0.0, nightTint = PN.sleep, children }) => {
  const h = w / 2;
  const pts: string[] = [];
  for (let lon = -180; lon <= 180; lon += 2) { const p = mapXY(terminatorLat(lon, utc, decl), lon, w); pts.push(`${p.x.toFixed(1)},${p.y.toFixed(1)}`); }
  const y0 = pts[0].split(",")[1], yN = pts[pts.length - 1].split(",")[1];
  const poly = `M -20,-20 L -20,${y0} L ${pts.join(" L ")} L ${w + 20},${yN} L ${w + 20},-20 Z`;
  const curve = `M ${pts.join(" L ")}`;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h }}>
      <Img src={staticFile("pn/img/earth_day.jpg")} style={{ position: "absolute", inset: 0, width: w, height: h, filter: `brightness(${1.12 - dayDim}) saturate(1.05) contrast(1.05)` }} />
      <svg width={w} height={h} style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
        <defs>
          <filter id={`b-${id}`} x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation={w / 220} /></filter>
          <filter id={`g-${id}`} x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation={w / 500} /></filter>
          <mask id={`m-${id}`} maskUnits="userSpaceOnUse" x={0} y={0} width={w} height={h}>
            <rect x={0} y={0} width={w} height={h} fill="black" />
            <path d={poly} fill="white" filter={`url(#b-${id})`} />
          </mask>
        </defs>
        <g mask={`url(#m-${id})`} opacity={night}>
          <rect x={0} y={0} width={w} height={h} fill="#01020a" />
          <image href={staticFile("pn/img/earth_night.jpg")} x={0} y={0} width={w} height={h} preserveAspectRatio="none" style={{ filter: "brightness(2.1) contrast(1.35) saturate(1.2)" }} />
          <rect x={0} y={0} width={w} height={h} fill={nightTint} opacity={0.16} style={{ mixBlendMode: "screen" }} />
        </g>
        {line > 0 && <>
          <path d={curve} fill="none" stroke="#FFB45C" strokeWidth={w / 160} opacity={0.35 * line} filter={`url(#g-${id})`} />
          <path d={curve} fill="none" stroke="#FFD08A" strokeWidth={w / 900} opacity={0.8 * line} />
        </>}
      </svg>
      {pins.map((p, i) => <Pin key={i} p={p} w={w} />)}
      {children}
    </div>
  );
};

const Pin: React.FC<{ p: MapPin; w: number }> = ({ p, w }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [p.at, p.at + 10], [0, 1], { ...clamp, easing: ease.back });
  if (k <= 0) return null;
  const { x, y } = mapXY(p.lat, p.lon, w); const c = p.color ?? PN.sky; const s = p.size ?? 1;
  const right = (p.side ?? "right") === "right";
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: Math.min(1, k * 1.4) }}>
      <div style={{ position: "absolute", left: -11 * s, top: -11 * s, width: 22 * s, height: 22 * s, borderRadius: "50%", background: c, boxShadow: `0 0 ${24 * s}px ${c}`, transform: `scale(${k})` }} />
      <div style={{ position: "absolute", left: -22 * s - 18 * (1 - k), top: -22 * s - 18 * (1 - k), width: (44 + 36 * (1 - k)) * s, height: (44 + 36 * (1 - k)) * s, borderRadius: "50%", border: `3px solid ${c}`, opacity: 0.8 }} />
      {p.label && <div style={{ position: "absolute", top: -34 * s, [right ? "left" : "right"]: 34 * s, whiteSpace: "nowrap", padding: `${8 * s}px ${16 * s}px`, borderRadius: 12 * s,
        background: PN.plate, border: `2px solid ${PN.plateEdge}`, fontFamily: FONT.head, fontWeight: 800, fontSize: 40 * s, color: "#fff", letterSpacing: 1,
        display: "flex", gap: 14 * s, alignItems: "baseline" } as React.CSSProperties}>
        {p.label}{p.sub && <span style={{ color: c, fontVariantNumeric: "tabular-nums" }}>{p.sub}</span>}
      </div>}
    </div>
  );
};

/** Full-frame map shot helper: map scaled to cover 1920×1080 around a focus point, slow drift. */
export const MapFrame: React.FC<{ focus?: [number, number]; zoom?: [number, number]; drift?: [number, number]; dur: number; children: React.ReactNode }> = ({
  focus = [20, 10], zoom = [1.0, 1.06], drift = [0, -20], dur, children,
}) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [0, dur], [0, 1], { ...clamp, easing: ease.inOut });
  const z = zoom[0] + (zoom[1] - zoom[0]) * t;
  const base = 2160; // map width 2160 → height 1080 fills the frame
  const p = mapXY(focus[1], focus[0], base);
  const tx = 960 - p.x * z + drift[0] * t, ty = 540 - p.y * z + drift[1] * t;
  const cx = Math.min(0, Math.max(1920 - base * z, tx)), cy = Math.min(0, Math.max(1080 - (base / 2) * z, ty));
  return <AbsoluteFill style={{ overflow: "hidden" }}><div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${cx}px, ${cy}px) scale(${z})`, transformOrigin: "0 0" }}>{children}</div></AbsoluteFill>;
};
