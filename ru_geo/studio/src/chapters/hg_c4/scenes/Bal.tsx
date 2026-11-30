// SP11 «Весы цены» (3D, one continuous scene in four set-ups): a brass balance on the wood desk. Left pan: the agency receipt
// «2 ч · 188 ¥». Right pan: one work day as a banded stack of notes. ONE number per moment, every number is an object.
//   4.05 notes for «день работы» drop → right side goes down
//   4.06 label «≈ 520 ¥» (city organisation) → half the notes fly off, label «≈ 280 ¥» (private firm)
//   4.08 «на полдня»: a second receipt drops on the left → the beam comes almost level
//   4.10 «билеты туда и обратно»: two teal train tickets drop on the right → it goes down hard
import React from "react";
import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { LimeNumber, SourceCredit } from "../../../lib/Type";
import { Grain, Vignette } from "../../../lib/Backgrounds";
import { project, type Cam } from "../../../lib/three/CameraRig";
import { C, FONT, ease } from "../../../lib/theme";
import { HG, PERSONA, clamp } from "../../../lib/hg/theme";
import { Balance, BalanceStage, BillStack, Receipt3D, Ticket3D, panPos, swing, lerp3 } from "../../../lib/hg/b/Balance3D";
import { at } from "../timeline";

const K = 3.4; // degrees of tilt per 100 ¥ of difference (clamped)
const tiltOf = (l: number, r: number) => Math.max(-14, Math.min(14, K * (r - l)));
const RECEIPT: [string, number, boolean?][] = [["АГЕНТСТВО", 44, true], ["сопровождение к врачу", 32], ["2 ч", 120, true], ["188 ¥", 120, true]];

/** Screen-flat label pinned BELOW a pan (projected, on the desk in front of it); stays inside the 80 px safe area. */
const PanLabel: React.FC<{ cam: Cam; tilt: number; side: -1 | 1; at: number; kicker: string; num?: string; sub?: string; color?: string; dy?: number; fx?: number }> = ({ cam, tilt, side, at: a, kicker, num, sub, color = "#fff", dy = 0, fx }) => {
  const f = useCurrentFrame();
  const p = panPos(tilt, side); const s = project([p[0], p[1] - 0.06, p[2] + 0.3], cam);
  const k = interpolate(f, [a, a + 8], [0, 1], { ...clamp, easing: ease.out });
  if (f < a) return null;
  const x = fx ?? Math.max(400, Math.min(1520, s.x)), y = Math.min(980 - (num ? 250 : 120) - (sub ? 50 : 0), s.y + 30 + dy);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, 0) translateY(${(1 - k) * 20}px)`, opacity: k, textAlign: "center", filter: "drop-shadow(0 6px 16px rgba(0,0,0,.8))" }}>
      <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 60, color, whiteSpace: "nowrap", lineHeight: 1.05 }}>{kicker}</div>
      {num && <div style={{ position: "relative", height: 136 }}><LimeNumber text={num} x={0} y={132} size={124} start={a + 4} perChar={1.4} anchor="center" /></div>}
      {sub && <div style={{ fontFamily: FONT.small, fontWeight: 700, fontSize: 42, color: "rgba(255,255,255,.95)", whiteSpace: "nowrap", marginTop: 4 }}>{sub}</div>}
    </div>
  );
};

const Frame: React.FC<{ cam: Cam; children: React.ReactNode; top?: React.ReactNode; id: string }> = ({ cam, children, top, id }) => (
  <AbsoluteFill style={{ background: "#140d07" }}>
    <ThreeCanvas width={1920} height={1080} gl={{ antialias: true }} style={{ position: "absolute", inset: 0 }} shadows>
      <BalanceStage world="desk" cam={cam}>{children}</BalanceStage>
    </ThreeCanvas>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 75% 85% at 50% 45%, rgba(0,0,0,0) 45%, rgba(8,4,0,.6) 100%)" }} />
    <Vignette strength={0.2} />
    <Grain id={id} opacity={0.025} />
    {top}
  </AbsoluteFill>
);

const fall = (f: number, a: number, d = 10) => interpolate(f, [a, a + d], [1.6, 0], { ...clamp, easing: ease.in });

// 4.05 «День работы в крупной городской организации» — the notes of one work day fall on the right pan.
export const BalA: React.FC = () => {
  const f = useCurrentFrame();
  const land = 12;
  const tilt = swing(f, tiltOf(1.88, 0), [{ at: land, to: tiltOf(1.88, 5.2) }]);
  const cam: Cam = { pos: lerp3([0.7, 2.25, 5.1], [0.45, 2.15, 4.75], f / 115), target: [0.05, 1.0, 0], fov: 34 };
  return (
    <Frame cam={cam} id="b45" top={<>
      <PanLabel cam={cam} tilt={tilt} side={-1} at={-20} kicker="2 Ч «ВНУЧКИ»" color={PERSONA.lin} />
      <PanLabel cam={cam} tilt={tilt} side={1} at={land + 2} kicker="ДЕНЬ РАБОТЫ" sub="сын отпрашивается" />
      <SourceCredit text="Расчёт канала по данным Госстата КНР за 2025 год" />
    </>}>
      <Balance tilt={tilt} world="desk" left={<Receipt3D lines={RECEIPT} />} right={<BillStack n={6} drop={fall(f, 2)} />} />
    </Frame>
  );
};

// 4.06 «…стоит в среднем около 520 юаней, в частной фирме около 280.» — closer on the right pan; label 520, then 3 notes fly off → 280.
export const BalB: React.FC = () => {
  const f = useCurrentFrame();
  const a520 = at(309.86, "balB"), a280 = at(312.5, "balB");
  const leave = [0, 1, 2].map((i) => interpolate(f, [a280 - 6 + i * 3, a280 + 10 + i * 3], [0, 1], { ...clamp, easing: ease.in }));
  const tilt = swing(f, tiltOf(1.88, 5.2), [{ at: a280 + 4, to: tiltOf(1.88, 2.8) }]);
  const cam: Cam = { pos: lerp3([1.55, 2.0, 4.3], [1.35, 1.95, 4.0], f / 137), target: [0.45, 1.0, 0], fov: 34 };
  const swap = f >= a280 - 2;
  return (
    <Frame cam={cam} id="b46" top={<>
      {!swap && <PanLabel cam={cam} tilt={tilt} side={1} at={a520} kicker="ГОРОДСКАЯ ОРГАНИЗАЦИЯ" num="≈ 520 ¥" sub="день работы, в среднем" fx={1420} />}
      {swap && <PanLabel cam={cam} tilt={tilt} side={1} at={a280 - 2} kicker="ЧАСТНАЯ ФИРМА" num="≈ 280 ¥" sub="день работы, в среднем" fx={1420} />}
      <PanLabel cam={cam} tilt={tilt} side={-1} at={-20} kicker="188 ¥" color={PERSONA.lin} />
      <SourceCredit text="Расчёт канала по данным Госстата КНР за 2025 год" />
    </>}>
      <Balance tilt={tilt} world="desk" left={<Receipt3D lines={RECEIPT} />} right={<BillStack n={6} leave={leave} />} />
    </Frame>
  );
};

// 4.08 «Если он затянется на полдня, разница почти исчезнет.» — a second receipt drops on the left; the beam comes almost level.
export const Bal2: React.FC = () => {
  const f = useCurrentFrame();
  const a = at(318.1, "bal2");
  const tilt = swing(f, tiltOf(1.88, 2.8), [{ at: a + 10, to: 0.6 }]);
  const cam: Cam = { pos: lerp3([-0.35, 2.3, 5.2], [-0.2, 2.2, 4.85], f / 122), target: [0, 1.0, 0], fov: 34 };
  const lvl = interpolate(f, [at(319.0, "bal2"), at(319.0, "bal2") + 10], [0, 1], { ...clamp, easing: ease.out });
  return (
    <Frame cam={cam} id="b48" top={<>
      <PanLabel cam={cam} tilt={tilt} side={-1} at={a + 10} kicker="ПОЛДНЯ" sub="2 × 2 часа" color={PERSONA.lin} />
      <PanLabel cam={cam} tilt={tilt} side={1} at={-20} kicker="ДЕНЬ РАБОТЫ" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 90, textAlign: "center", opacity: lvl, transform: `translateY(${(1 - lvl) * 20}px)`,
        fontFamily: FONT.head, fontWeight: 900, fontSize: 74, color: "#fff", textShadow: "0 6px 20px rgba(0,0,0,.8)" }}>РАЗНИЦА ПОЧТИ ИСЧЕЗЛА</div>
    </>}>
      <Balance tilt={tilt} world="desk"
        left={<><Receipt3D lines={RECEIPT} /><group position={[0, fall(f, a, 10) + 0.012, 0]}><Receipt3D lines={RECEIPT} rot={-0.35} pos={[0.04, 0.012, 0.03]} /></group></>}
        right={<BillStack n={3} />} />
    </Frame>
  );
};

// 4.10 «а ещё и билеты туда и обратно.» — Вэй's two train tickets land on the work-day pan; it sinks.
export const Tickets: React.FC = () => {
  const f = useCurrentFrame();
  const a = at(324.85, "tickets");
  const tilt = swing(f, 0.6, [{ at: a + 9, to: 13 }]);
  const cam: Cam = { pos: lerp3([1.25, 2.1, 4.5], [1.1, 2.0, 4.2], f / 71), target: [0.35, 0.95, 0], fov: 34 };
  return (
    <Frame cam={cam} id="b410" top={<>
      <PanLabel cam={cam} tilt={tilt} side={1} at={a + 9} kicker="+ БИЛЕТЫ" sub="туда и обратно" color={PERSONA.wei} />
    </>}>
      <Balance tilt={tilt} world="desk"
        left={<><Receipt3D lines={RECEIPT} /><Receipt3D lines={RECEIPT} rot={-0.35} pos={[0.04, 0.024, 0.03]} /></>}
        right={<><BillStack n={3} /><Ticket3D text="ТУДА" sub="1 000 км" pos={[-0.05, 0.1, -0.08]} rot={0.3} drop={fall(f, a, 9) * 0.8} />
          <Ticket3D text="ОБРАТНО" sub="1 000 км" pos={[0.05, 0.106, 0.1]} rot={-0.2} drop={fall(f, a + 3, 9) * 0.8} /></>} />
    </Frame>
  );
};
