import { interpolate, useCurrentFrame } from "remotion";
import { C, FONT, ease } from "../theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export type Track = { fps: number; pts: number[][] };

/** Position on a track (from tools/track.py) at local frame f (+ offset into the track). */
export const trackAt = (tr: Track, f: number) => {
  const i = Math.max(0, Math.min(tr.pts.length - 1, f));
  const a = tr.pts[Math.floor(i)], b = tr.pts[Math.min(tr.pts.length - 1, Math.floor(i) + 1)], t = i - Math.floor(i);
  return { x: a[0] + (b[0] - a[0]) * t, y: a[1] + (b[1] - a[1]) * t, s: a[2] + (b[2] - a[2]) * t };
};

/**
 * Tag a moving object: 4 corner brackets around it (box w×h scaled by the track), a leader line and a name plate.
 * Works for footage (track = OpenCV JSON) and for 3D (pass `at` = projected screen point each frame instead of a track).
 * Plate: white slab with black heavy name + lime number chip, like a race bib; it slides out along the leader.
 * `dimOthers` darkens everything except a soft spotlight around the target (subject isolation in a crowd).
 */
export const TrackedLabel: React.FC<{
  track?: Track; at?: { x: number; y: number; s?: number }; offset?: number; start?: number; name: string; chip?: string; sub?: string;
  box?: [number, number]; side?: "left" | "right"; lead?: [number, number]; dimOthers?: number; color?: string; size?: number;
}> = ({ track, at, offset = 0, start = 0, name, chip, sub, box = [120, 160], side = "right", lead = [170, -150], dimOthers = 0, color = C.lime, size = 64 }) => {
  const f = useCurrentFrame();
  const p = at ?? trackAt(track!, f + offset);
  const s = p.s ?? 1;
  const bw = box[0] * s, bh = box[1] * s;
  const a = interpolate(f, [start, start + 7], [0, 1], { ...clamp, easing: ease.back });
  const l = interpolate(f, [start + 4, start + 12], [0, 1], { ...clamp, easing: ease.out });
  const pl = interpolate(f, [start + 9, start + 17], [0, 1], { ...clamp, easing: ease.out });
  const sx = side === "right" ? 1 : -1;
  // keep the whole plate inside the frame (80–100 px safe margin): estimate its size from the text and clamp the leader end
  const subSize = Math.max(38, size * 0.44);
  const plateW = Math.max(name.length * size * 0.74 + size * 0.64 + (chip ? chip.length * size * 0.4 + size * 0.44 : 0), sub ? sub.length * subSize * 0.6 + size * 0.64 : 0);
  const plateH = size * 1.28 + (sub ? subSize * 1.25 + size * 0.2 : 0);
  let ex = p.x + sx * (bw / 2 + 10) + sx * Math.abs(lead[0]), ey = p.y - bh / 2 + lead[1];
  ey = Math.min(1080 - 80, Math.max(100 + plateH, ey));
  ex = side === "right" ? Math.max(80, Math.min(1920 - 80 - plateW, ex)) : Math.min(1920 - 80, Math.max(80 + plateW, ex));
  const cx0 = p.x + sx * (bw / 2 + 10), cy0 = p.y - bh / 2;
  const corner = (dx: number, dy: number) => {
    const L = Math.min(bw, bh) * 0.28;
    const x = p.x + dx * (bw / 2) * (1.25 - 0.25 * a), y = p.y + dy * (bh / 2) * (1.25 - 0.25 * a);
    return `M${x} ${y + -dy * L}L${x} ${y}L${x + -dx * L} ${y}`;
  };
  return (
    <>
      {dimOthers > 0 && (
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: a * dimOthers,
          background: `radial-gradient(ellipse ${bw * 1.6}px ${bh * 1.5}px at ${p.x}px ${p.y}px, rgba(0,0,0,0) 40%, rgba(5,8,12,.62) 100%)` }} />
      )}
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible", opacity: a, filter: "drop-shadow(0 3px 6px rgba(0,0,0,.6))" }}>
        <path d={[corner(-1, -1), corner(1, -1), corner(1, 1), corner(-1, 1)].join("")} fill="none" stroke={color} strokeWidth={6} strokeLinecap="square" />
        <path d={`M${cx0} ${cy0}L${cx0 + (ex - cx0) * l} ${cy0 + (ey - cy0) * l}`} stroke="#fff" strokeWidth={4} />
        <circle cx={cx0} cy={cy0} r={8} fill={color} />
      </svg>
      <div style={{ position: "absolute", left: ex, top: ey, transform: `translate(${side === "right" ? 0 : -100}%, -100%)`, opacity: pl,
        clipPath: `inset(0 ${side === "right" ? (1 - pl) * 100 : 0}% 0 ${side === "left" ? (1 - pl) * 100 : 0}%)`, filter: "drop-shadow(0 10px 22px rgba(0,0,0,.5))" }}>
        <div style={{ display: "flex", alignItems: "stretch" }}>
          <div style={{ background: "#fff", color: "#0B0F14", fontFamily: FONT.head, fontWeight: 900, fontSize: size, lineHeight: 1, padding: `${size * 0.16}px ${size * 0.32}px ${size * 0.12}px`, letterSpacing: 1, whiteSpace: "nowrap" }}>{name}</div>
          {chip && <div style={{ background: color, color: "#0B0F14", fontFamily: FONT.head, fontWeight: 900, fontSize: size * 0.5, display: "flex", alignItems: "center", padding: `0 ${size * 0.22}px` }}>{chip}</div>}
        </div>
        {sub && <div style={{ background: "rgba(8,12,18,.82)", color: "#fff", whiteSpace: "nowrap", fontFamily: FONT.head, fontWeight: 700, fontSize: subSize, padding: `${size * 0.1}px ${size * 0.32}px` }}>{sub}</div>}
      </div>
    </>
  );
};
