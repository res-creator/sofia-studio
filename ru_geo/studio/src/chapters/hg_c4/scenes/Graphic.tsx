// Chapter 4 — desk (world 3) and light-studio (world 4) graphic shots. Content in frame from frame 1.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { ChapterCardV2 } from "../../../lib/ChapterCardV2";
import { StudioBackground, Vignette, Grain, TechBackground } from "../../../lib/Backgrounds";
import { LimeNumber, SourceCredit } from "../../../lib/Type";
import { C, FONT, ease } from "../../../lib/theme";
import { Desk } from "../../../lib/hg/Desk";
import { TalonPrint } from "../../../lib/hg/Ticket";
import { Sticker } from "../../../lib/hg/Stamp";
import { HG, PERSONA, clamp } from "../../../lib/hg/theme";
import { Chip, FrostPlate } from "../../../lib/hg/b/Ui";
import { at } from "../timeline";

const RECEIPT_LINES = [
  { t: "АГЕНТСТВО", bold: true, size: 40 }, { t: "сопровождение к врачу", size: 36, gap: 8 },
  { t: "2 ч", big: true, gap: 26, size: 120 }, { t: "ИТОГО", bold: true, size: 40, gap: 26 }, { t: "188 ¥", big: true, size: 104, gap: 4 },
  { t: "спасибо!", size: 34, gap: 24 },
];

// 4.01 card «4 ЦЕНА ЗАБОТЫ» over the desk with the receipt (the chapter's first world, defocused).
export const Card: React.FC = () => (
  <ChapterCardV2 number="4" title="Цена заботы" tint="rgba(20,10,4,0.45)"
    bg={<Desk tilt={30} id="c4cbg"><TalonPrint x={1150} y={160} w={440} at={-200} dur={10} paperH={820} slot={false} rot={4} lines={RECEIPT_LINES} /></Desk>} />
);

// 4.02 «В агентстве, где работает Ли Суюй, два часа стоят 188 юаней.» — the agency receipt prints above the desk;
// «2 ч» on «два часа», the total lands on «188».
export const Receipt: React.FC = () => {
  const f = useCurrentFrame();
  const a2 = at(291.5, "receipt"), a188 = at(292.5, "receipt");
  const lab = interpolate(f, [a2, a2 + 8], [0, 1], { ...clamp, easing: ease.out });
  return (
    <Desk tilt={30} push={[1.0, 1.05]} pan={[[0, 0], [0, -10]]} rotZ={[-0.5, 0.5]} id="dk42" top={<>
      <TalonPrint x={980} y={40} w={460} at={-14} dur={a188 + 10} paperH={900} lines={RECEIPT_LINES} />
      <div style={{ position: "absolute", left: 110, top: 150, fontFamily: FONT.head, fontWeight: 800, fontSize: 46, color: "rgba(255,255,255,.85)", letterSpacing: 3 }}>АГЕНТСТВО ЛИ СУЮЙ</div>
      <div style={{ position: "absolute", left: 110, top: 220, fontFamily: FONT.head, fontWeight: 900, fontSize: 100, color: PERSONA.lin, opacity: lab, transform: `translateY(${(1 - lab) * 16}px)`, textShadow: "0 6px 20px rgba(0,0,0,.6)" }}>2 ЧАСА</div>
      <LimeNumber text="188 ¥" x={110} y={520} size={190} start={a188} perChar={1.6} />
      <div style={{ position: "absolute", left: 114, top: 560, fontFamily: FONT.small, fontWeight: 700, fontSize: 42, color: "#fff", opacity: interpolate(f, [a188 + 8, a188 + 16], [0, 1], clamp), textShadow: "0 3px 12px rgba(0,0,0,.8)" }}>≈ 26 $ · агентство в Шанхае</div>
      <SourceCredit text="Sixth Tone, 13.11.2026" />
    </>} />
  );
};

// 4.16 «По грубой оценке, это примерно один визит из полутора тысяч. Пока редкость.» — 1 500 dots (50 × 30); the camera starts
// on the one lit dot and pulls out until it is lost in the grid; «ПОКА РЕДКОСТЬ» on the words.
export const Dots: React.FC = () => {
  const f = useCurrentFrame();
  const COLS = 50, ROWS = 30, S = 26;
  const gx = 960 - (COLS * S) / 2, gy = 540 - (ROWS * S) / 2 + 40;
  const lc = 33, lr = 11; // lit dot column/row
  const lx = gx + lc * S + S / 2, ly = gy + lr * S + S / 2;
  const z = interpolate(f, [0, at(351.0, "dots")], [7, 1], { ...clamp, easing: ease.inOut });
  const k = (z - 1) / 6; // 1 at start, 0 at end
  const tx = (960 - lx) * k, ty = (540 - ly) * k;
  const lab = interpolate(f, [at(349.6, "dots"), at(349.6, "dots") + 8], [0, 1], { ...clamp, easing: ease.out });
  const rare = at(352.5, "dots");
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <TechBackground />
      <AbsoluteFill style={{ transform: `translate(${tx}px, ${ty}px) scale(${z})`, transformOrigin: `${lx}px ${ly}px` }}>
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
          {Array.from({ length: ROWS }).map((_, r) => Array.from({ length: COLS }).map((_, c) => {
            const lit = r === lr && c === lc;
            return <circle key={`${r}-${c}`} cx={gx + c * S + S / 2} cy={gy + r * S + S / 2} r={lit ? 9 : 7.5} fill={lit ? C.lime : "rgba(190,210,230,.34)"} />;
          }))}
          <circle cx={lx} cy={ly} r={12 + 6 * Math.sin(f / 5)} fill="none" stroke={C.lime} strokeWidth={2.5 / Math.max(1, z * 0.6)} opacity={0.8} />
        </svg>
      </AbsoluteFill>
      {/* the label stays screen-flat and points at the lit dot */}
      <div style={{ position: "absolute", left: 110, top: 96, opacity: lab, transform: `translateY(${(1 - lab) * -16}px)` }}>
        <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 50, color: "#fff", letterSpacing: 2 }}>ВИЗИТЫ К ВРАЧУ</div>
      </div>
      <div style={{ position: "absolute", left: 110, top: 160, height: 160 }}>
        <LimeNumber text="≈ 1 из 1 500" x={0} y={150} size={140} start={at(349.6, "dots") + 4} perChar={1.3} />
      </div>
      <div style={{ position: "absolute", left: 114, top: 335, fontFamily: FONT.small, fontWeight: 700, fontSize: 42, color: "rgba(255,255,255,.9)", opacity: lab }}>с наёмным «внуком» · грубая оценка</div>
      <Sticker x={1500} y={930} text="ПОКА РЕДКОСТЬ" at={rare} rot={-4} size={74} bg={PERSONA.lin} ink="#fff" />
      <Vignette strength={0.3} />
      <SourceCredit text="Расчёт канала: оценка 7,4 млн услуг / 10,15 млрд обращений (Госкомздрав КНР, 2024)" />
    </AbsoluteFill>
  );
};

// 4.18 «А число из прогноза ООН касается и России. До него ещё две главы.» — the frosted plate of the cold open returns in the
// light studio; chips КИТАЙ (there from frame 1) and РОССИЯ (on «России»); sticker «ЕЩЁ 2 ГЛАВЫ». Holds through the pause → flash.
export const UnPlate: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const push = interpolate(f, [0, durationInFrames], [1.0, 1.08], clamp);
  const jit = Math.sin(f * 0.7) * 3;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <StudioBackground />
      <AbsoluteFill style={{ transform: `scale(${push})`, transformOrigin: "50% 45%" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 110, textAlign: "center", fontFamily: FONT.head, fontWeight: 900, fontSize: 70, color: HG.studioInk, letterSpacing: 2 }}>ЧИСЛО ИЗ ПРОГНОЗА ООН</div>
        <div style={{ transform: `translateY(${jit}px)` }}>
          <FrostPlate x={560} y={250} w={800} h={380} text="?,?" clear={0} label="ОДНО ЧИСЛО · В КОНЦЕ" />
        </div>
        <Chip x={560} y={760} at={-30} text="КИТАЙ" kind="dot" color={C.lime} size={52} />
        <Chip x={1360} y={760} at={at(361.4, "unPlate")} text="РОССИЯ" kind="dot" color={HG.good} size={52} anchor="right" />
        <Sticker x={960} y={930} text="ЕЩЁ 2 ГЛАВЫ" at={at(363.0, "unPlate")} rot={-3} size={70} bg={PERSONA.lin} ink="#fff" />
      </AbsoluteFill>
      <Vignette strength={0.12} />
      <Grain id="c418" opacity={0.015} />
    </AbsoluteFill>
  );
};

