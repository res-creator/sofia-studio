// 0.07 SP2 «Стандарт на столе» (3D) — «и с первого ноября двадцать шестого года у этой услуги есть национальный стандарт.
// Он рекомендательный, это не закон.» The real GB/T 47801-2026 cover (recreated) lies on a wood desk under a lamp; a rubber stamp
// presses «С 1.11.2026» on «ноября двадцать шестого»; the camera rises to the whole document; tags РЕКОМЕНДАТЕЛЬНЫЙ ✓ / ЗАКОН ✗.
import React from "react";
import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { LimeNumber, SourceCredit } from "../../../lib/Type";
import { Grain, Vignette } from "../../../lib/Backgrounds";
import type { Cam } from "../../../lib/three/CameraRig";
import { C, FONT, ease } from "../../../lib/theme";
import { DocDesk3D } from "../../../lib/hg/Doc3D";
import { HG, clamp } from "../../../lib/hg/theme";

const lerp3 = (a: number[], b: number[], t: number) => a.map((v, i) => v + (b[i] - v) * t) as [number, number, number];

const Tag: React.FC<{ y: number; at: number; text: string; ok: boolean }> = ({ y, at, text, ok }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 8], [0, 1], { ...clamp, easing: ease.back });
  const strike = interpolate(f, [at + 6, at + 14], [0, 1], { ...clamp, easing: ease.out });
  const col = ok ? HG.good : HG.bad;
  return (
    <div style={{ position: "absolute", left: 100, top: y, display: "flex", alignItems: "center", gap: 24, opacity: Math.min(1, k * 2), transform: `translateX(${(1 - k) * -40}px)` }}>
      <div style={{ width: 84, height: 84, borderRadius: 42, background: col, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 8px 20px rgba(0,0,0,.4)" }}>
        <svg width={50} height={50} viewBox="0 0 24 24">{ok ? <path d="M5 12.5l4.5 4.5L19 7.5" stroke="#fff" strokeWidth="3.4" fill="none" strokeLinecap="round" />
          : <path d="M6 6l12 12M18 6L6 18" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" />}</svg>
      </div>
      <div style={{ position: "relative", fontFamily: FONT.head, fontWeight: 900, fontSize: 74, color: "#fff", textShadow: "0 4px 16px rgba(0,0,0,.7)" }}>
        {text}
        {!ok && <div style={{ position: "absolute", left: -6, top: "52%", height: 10, width: `${strike * 104}%`, background: col, borderRadius: 5, boxShadow: "0 2px 8px rgba(0,0,0,.4)" }} />}
      </div>
    </div>
  );
};

export const StandardDoc: React.FC = () => {
  const f = useCurrentFrame();
  // camera: low and close over the stamp area → rises and slides so the whole page sits right of centre
  const t = interpolate(f, [44, 150], [0, 1], { ...clamp, easing: ease.inOut });
  const drift = f / 253;
  const cam: Cam = {
    pos: lerp3([0.95 + 0.1 * drift, 1.15, 2.05], [-0.55 - 0.15 * drift, 3.9, 3.25], t),
    target: lerp3([0.3, 0, 0.62], [-1.45, 0, 0.12], t),
    fov: 34,
  };
  const date = interpolate(f, [50, 58], [0, 1], { ...clamp, easing: ease.out });
  const nat = interpolate(f, [104, 114], [0, 1], { ...clamp, easing: ease.out });
  const dateUp = interpolate(f, [92, 104], [0, 1], { ...clamp, easing: ease.inOut });
  return (
    <AbsoluteFill style={{ background: "#120c07" }}>
      <ThreeCanvas width={1920} height={1080} gl={{ antialias: true }} style={{ position: "absolute", inset: 0 }} shadows>
        <DocDesk3D f={f} cam={cam} stampAt={34} stampPos={[0.64, 0.73]} stampText={["С 1.11.2026", "ВСТУПИЛ В СИЛУ"]} />
      </ThreeCanvas>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 70% 80% at 60% 45%, rgba(0,0,0,0) 45%, rgba(8,4,0,.55) 100%)" }} />
      {/* date: big lime number with its label (cue «big»), moves up when the tags arrive */}
      <div style={{ position: "absolute", left: 100, top: 300 - 150 * dateUp, opacity: date, transform: `scale(${1 - 0.25 * dateUp})`, transformOrigin: "0 0" }}>
        <LimeNumber text="1.11.2026" x={0} y={150} size={150} start={50} perChar={1.6} />
        <div style={{ marginTop: 168, fontFamily: FONT.head, fontWeight: 800, fontSize: 48, color: "#fff", textShadow: "0 4px 14px rgba(0,0,0,.7)" }}>первый стандарт услуги</div>
      </div>
      <div style={{ position: "absolute", left: 100, top: 560 - 40 * dateUp, opacity: nat * (1 - dateUp * 0), transform: `translateY(${(1 - nat) * 20}px)`,
        fontFamily: FONT.head, fontWeight: 900, fontSize: 74, lineHeight: 1.02, color: "#fff", textShadow: "0 4px 16px rgba(0,0,0,.7)" }}>
        НАЦИОНАЛЬНЫЙ<br />СТАНДАРТ КНР
      </div>
      <Tag y={760} at={160} text="РЕКОМЕНДАТЕЛЬНЫЙ" ok />
      <Tag y={880} at={200} text="ЗАКОН" ok={false} />
      <Vignette strength={0.2} />
      <Grain id="doc07" opacity={0.025} />
      <SourceCredit text="Обложка GB/T 47801-2026 воссоздана по описанию" />
    </AbsoluteFill>
  );
};
