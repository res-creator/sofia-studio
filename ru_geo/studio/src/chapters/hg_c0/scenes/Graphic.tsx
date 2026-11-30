// Cold open — desk (world 3) and light-studio (world 4) graphic shots. Content is in frame from frame 1 in every shot.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { GraphiteBackground, StudioBackground, Grain, Vignette } from "../../../lib/Backgrounds";
import { C, FONT, ease } from "../../../lib/theme";
import { Desk } from "../../../lib/hg/Desk";
import { PersonaCard } from "../../../lib/hg/Persona";
import { InkStamp, Sticker } from "../../../lib/hg/Stamp";
import { TalonPrint } from "../../../lib/hg/Ticket";
import { Silhouette } from "../../../lib/hg/Silhouette";
import { Caption } from "../../../lib/hg/Grade";
import { CJK, HG, PERSONA, clamp } from "../../../lib/hg/theme";

// 0.05 «Они не родственники. Эту сцену мы сочинили.» — the two role cards lie on the desk; a dashed «родство» line breaks and an ink
// stamp НЕ РОДСТВЕННИКИ lands on «не родственники»; on «сочинили» a sticker СЦЕНА ВЫМЫШЛЕНА.
export const IdCards: React.FC = () => {
  const f = useCurrentFrame();
  const brk = interpolate(f, [14, 22], [0, 1], { ...clamp, easing: ease.out });
  return (
    <Desk tilt={30} push={[1.02, 1.1]} pan={[[0, 10], [0, -20]]} rotZ={[-1.5, 0.5]} id="dk5"
      top={<Sticker x={960} y={180} text="СЦЕНА ВЫМЫШЛЕНА" sub="а профессия настоящая" at={78} rot={-3} size={84} bg={C.lime} ink="#111" />}>
      <PersonaCard x={200} y={290} w={660} kind="young" tint={PERSONA.lin} kicker="ИСПОЛНИТЕЛЬ" title="«ВНУЧКА»" sub="по вызову" start={-8} rot={-4} />
      <PersonaCard x={1060} y={320} w={660} kind="elder" tint={PERSONA.zhao} kicker="КЛИЕНТКА" title="БАБУШКА" sub="с пакетом бумаг" start={-4} rot={3} from={[0, -100]} />
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <path d={`M860 520 L${940 - 30 * brk} ${520 + 22 * brk}`} stroke="#fff" strokeWidth={7} strokeDasharray="14 12" strokeLinecap="round" opacity={0.9} />
        <path d={`M${980 + 30 * brk} ${535 - 22 * brk} L1060 540`} stroke="#fff" strokeWidth={7} strokeDasharray="14 12" strokeLinecap="round" opacity={0.9} />
      </svg>
      <InkStamp x={960} y={790} text="НЕ РОДСТВЕННИКИ" at={18} rot={-6} size={86} id="st05" />
    </Desk>
  );
};

// 0.09 «по-китайски «пэйчжэньши». А «внук по вызову» наше прозвище, так понятнее.» — light studio: three characters land as heavy
// tiles with meanings; the transliteration types in; a coral sticker «ВНУК ПО ВЫЗОВУ» slaps across.
const GLYPHS: [string, string][] = [["陪", "сопровождать"], ["诊", "осмотр у врача"], ["师", "мастер"]];
export const Glyphs: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const push = interpolate(f, [0, durationInFrames], [1, 1.06], clamp);
  const tr = interpolate(f, [20, 30], [0, 1], { ...clamp, easing: ease.out });
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <StudioBackground />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 96, textAlign: "center", fontFamily: FONT.head, fontWeight: 800, fontSize: 44, letterSpacing: 4, color: "rgba(27,32,39,.7)" }}>ПО-КИТАЙСКИ</div>
        {GLYPHS.map(([g, m], i) => {
          const t0 = -6 + i * 6;
          const k = interpolate(f, [t0, t0 + 9], [0, 1], { ...clamp, easing: ease.back });
          const x = 560 + i * 400;
          return (
            <div key={i} style={{ position: "absolute", left: x - 170, top: 165, width: 340, opacity: Math.min(1, k * 2), transform: `translateY(${(1 - k) * -120}px)` }}>
              <div style={{ position: "absolute", left: 40, right: 40, top: 360, height: 26, borderRadius: "50%", background: "rgba(0,0,0,.22)", filter: "blur(10px)", transform: `scale(${0.6 + 0.4 * k})` }} />
              <div style={{ height: 340, borderRadius: 30, background: "linear-gradient(160deg,#FFFFFF,#E6E9EC)", boxShadow: "0 24px 50px rgba(30,40,50,.25), inset 0 -8px 0 rgba(0,0,0,.05)",
                display: "flex", alignItems: "center", justifyContent: "center", fontFamily: CJK, fontSize: 250, color: HG.studioInk, lineHeight: 1 }}>{g}</div>
              <div style={{ marginTop: 34, textAlign: "center", fontFamily: FONT.small, fontWeight: 700, fontSize: 44, color: "#2A3038" }}>{m}</div>
            </div>
          );
        })}
        <div style={{ position: "absolute", left: 0, right: 0, top: 650, textAlign: "center", fontFamily: FONT.head, fontWeight: 900, fontSize: 116, letterSpacing: 6, color: HG.studioInk,
          clipPath: `inset(-20% ${(1 - tr) * 100}% -20% 0)` }}>ПЭЙЧЖЭНЬШИ</div>
        <Sticker x={960} y={895} text="«ВНУК ПО ВЫЗОВУ»" sub="наше прозвище" at={62} rot={-4} size={84} bg={PERSONA.lin} ink="#fff" />
      </AbsoluteFill>
      <Vignette strength={0.12} />
    </AbsoluteFill>
  );
};

// 0.11 «поликлинику, вы уже понимаете, зачем такая профессия нужна.» — Russia bridge: a talon prints out of a registry terminal;
// a sticky note «отгул 2 ч» on the side.
export const Talon: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const push = interpolate(f, [0, durationInFrames], [1.0, 1.07], { ...clamp, easing: ease.inOut });
  const note = interpolate(f, [30, 40], [0, 1], { ...clamp, easing: ease.back });
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <GraphiteBackground />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 40% 55% at 38% 30%, rgba(170,200,230,.22), rgba(0,0,0,0) 70%)" }} />
      <AbsoluteFill style={{ transform: `scale(${push})`, transformOrigin: "40% 30%" }}>
        <TalonPrint x={500} y={70} w={480} at={-8} dur={46} paperH={840} lines={[
          { t: "ПОЛИКЛИНИКА", bold: true, size: 40 }, { t: "ТАЛОН К ВРАЧУ", size: 36, gap: 6 }, { t: "027", big: true, gap: 26 },
          { t: "ТЕРАПЕВТ", bold: true, size: 50, gap: 26 }, { t: "кабинет 214", size: 44 }, { t: "08:30", bold: true, size: 64, gap: 18 },
          { t: "приходите за 10 минут", size: 34, gap: 24 },
        ]} />
        <div style={{ position: "absolute", left: 1180, top: 330, width: 460, height: 420, background: "linear-gradient(170deg,#FFE97A,#F5D547)", transformOrigin: "50% 0",
          transform: `rotate(${4 + (1 - note) * 12}deg) scale(${0.7 + 0.3 * note})`, opacity: Math.min(1, note * 2), boxShadow: "0 24px 40px rgba(0,0,0,.45)", padding: "60px 46px", boxSizing: "border-box" }}>
          <div style={{ fontFamily: FONT.small, fontWeight: 700, fontStyle: "italic", fontSize: 70, color: "#2B2A26", lineHeight: 1.1 }}>отгул<br />2 ч</div>
          <div style={{ fontFamily: FONT.small, fontWeight: 600, fontStyle: "italic", fontSize: 46, color: "#2B2A26", marginTop: 30 }}>маму к врачу</div>
        </div>
      </AbsoluteFill>
      <Vignette strength={0.3} />
      <Grain id="tl11" opacity={0.03} />
    </AbsoluteFill>
  );
};

/** Card that lies face-down and flips over (rotateY) at `at`. */
const Flip: React.FC<{ at: number; x: number; y: number; w: number; back: string; rot?: number; children: React.ReactNode }> = ({ at, x, y, w, back, rot = 0, children }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 12], [0, 1], { ...clamp, easing: ease.inOut });
  const lift = Math.sin(p * Math.PI) * 60;
  const ang = 180 * (1 - p);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: w * 0.6, transform: `translateY(${-lift}px) rotate(${rot}deg)`, perspective: 1600 }}>
      <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transform: `rotateY(${ang}deg)` }}>
        <div style={{ position: "absolute", inset: 0, backfaceVisibility: "hidden" }}><div style={{ position: "absolute", left: -x, top: -y }}>{children}</div></div>
        <div style={{ position: "absolute", inset: 0, backfaceVisibility: "hidden", transform: "rotateY(180deg)", borderRadius: w * 0.035,
          background: "repeating-linear-gradient(45deg,#1E2A38 0 18px,#223142 18px 36px)", boxShadow: "0 24px 40px rgba(0,0,0,.45), inset 0 0 0 10px rgba(255,255,255,.08)",
          display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT.head, fontWeight: 900, fontSize: w * 0.12, color: "rgba(255,255,255,.88)", letterSpacing: 4 }}>{back}</div>
      </div>
    </div>
  );
};

// 0.12 «Сегодня у вас две роли. Сначала вас ведут. Потом ведёте вы.» — two cards lie face-down on the desk (frame 1) and flip on cue.
export const Roles: React.FC = () => (
  <Desk tilt={28} push={[1.0, 1.06]} pan={[[0, 0], [0, -10]]} rotZ={[1, -0.5]} id="dk12"
    top={<Caption x={960} y={84} main="ДВЕ РОЛИ" size={100} align="center" />}>
    <Flip at={68} x={200} y={330} w={680} back="РОЛЬ 1" rot={-3}>
      <PersonaCard x={200} y={330} w={680} kind="elder" tint={PERSONA.zhao} kicker="РОЛЬ 1" title="ВАС ВЕДУТ" sub="вы пациент" start={-30} />
    </Flip>
    <Flip at={118} x={1040} y={350} w={680} back="РОЛЬ 2" rot={2.5}>
      <PersonaCard x={1040} y={350} w={680} kind="young" tint={PERSONA.lin} kicker="РОЛЬ 2" title="ВЕДЁТЕ ВЫ" sub="вы сопровождающий" start={-30} />
    </Flip>
  </Desk>
);

// 0.14 «В конце я назову одно число из прогноза ООН.» — light studio: figures on a balance (working-age vs one elder), the number
// waits under frosted glass; label ПРОГНОЗ ООН on «прогноза ООН». (SP14 in chapter 7 pays this off.)
export const UnTeaser: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const tilt = 7 * Math.exp(-f / 40) * Math.cos(f / 7) - 3;
  const push = interpolate(f, [0, durationInFrames], [1.0, 1.06], clamp);
  const lab = interpolate(f, [80, 90], [0, 1], { ...clamp, easing: ease.out });
  const jit = (i: number) => Math.sin(f * 0.9 + i * 2) * 4;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <StudioBackground />
      <AbsoluteFill style={{ transform: `scale(${push})`, transformOrigin: "50% 60%" }}>
        {/* floor shadow + pillar */}
        <div style={{ position: "absolute", left: 760, top: 990, width: 400, height: 40, borderRadius: "50%", background: "rgba(0,0,0,.25)", filter: "blur(14px)" }} />
        <div style={{ position: "absolute", left: 940, top: 700, width: 40, height: 300, background: "linear-gradient(90deg,#9aa3ad,#eef1f4 45%,#7b848e)", borderRadius: 8 }} />
        <div style={{ position: "absolute", left: 860, top: 980, width: 200, height: 26, background: "linear-gradient(180deg,#d9dde2,#8a929b)", borderRadius: 8 }} />
        <div style={{ position: "absolute", left: 960, top: 700, transform: `rotate(${tilt}deg)`, transformOrigin: "0 0" }}>
          <div style={{ position: "absolute", left: -560, top: -10, width: 1120, height: 20, borderRadius: 10, background: "linear-gradient(180deg,#f2f4f6,#8c949d)", boxShadow: "0 10px 20px rgba(0,0,0,.2)" }} />
          {[-1, 1].map((sd) => (
            <div key={sd} style={{ position: "absolute", left: sd * 520, top: 0, transform: `rotate(${-tilt}deg)`, transformOrigin: "0 0" }}>
              
              <div style={{ position: "absolute", left: -240, top: 14, width: 480, height: 26, borderRadius: "0 0 190px 190px / 0 0 24px 24px", background: "linear-gradient(180deg,#e8ebee,#7d868f)", boxShadow: "0 12px 20px rgba(0,0,0,.25)" }} />
              <div style={{ position: "absolute", left: -240, top: -240, width: 480, height: 254, display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 2 }}>
                {sd < 0 ? [0, 1, 2, 3].map((i) => <Silhouette key={i} kind={i % 2 ? "man" : "young"} tint="#ffffff" height={230} shadow={false} style={{ marginLeft: -26 }} />)
                  : <Silhouette kind="elderMan" tint={PERSONA.zhao} height={240} shadow={false} />}
              </div>
            </div>
          ))}
        </div>
        {/* frosted plate with the hidden number */}
        <div style={{ position: "absolute", left: 610, top: 130, width: 700, height: 330, borderRadius: 34, overflow: "hidden", boxShadow: "0 30px 60px rgba(30,40,50,.25)" }}>
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: 10, filter: "blur(20px)" }}>
            {["?", ",", "?"].map((c, i) => <span key={i} style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 230, color: C.lime, transform: `translateY(${jit(i)}px)`, WebkitTextStroke: `10px ${C.limeOutline}` }}>{c}</span>)}
          </div>
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(255,255,255,.55), rgba(255,255,255,.25))", boxShadow: "inset 0 0 0 3px rgba(255,255,255,.8)" }} />
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 26, textAlign: "center", fontFamily: FONT.head, fontWeight: 800, fontSize: 40, color: "rgba(27,32,39,.75)", letterSpacing: 3 }}>ОДНО ЧИСЛО · В КОНЦЕ</div>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 486, textAlign: "center", opacity: lab, transform: `translateY(${(1 - lab) * 14}px)`,
          fontFamily: FONT.head, fontWeight: 900, fontSize: 76, color: HG.studioInk, letterSpacing: 2 }}>ПРОГНОЗ ООН</div>
      </AbsoluteFill>
      <Vignette strength={0.12} />
    </AbsoluteFill>
  );
};
