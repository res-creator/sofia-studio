// Chapter 8 «ФИНАЛ» scenes (Builder B). Event frames are shot-local, measured on words.json (see timeline.ts). NO 3D.
import React from "react";
import { BrandBlur } from "../../../lib/bt/BrandBlur";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { NhGrade, NhBg, Darken } from "../../../lib/nh/Grade";
import { Depth25 } from "../../../lib/nh/Depth25";
import { IconChip, Inventory } from "../../../lib/nh/Icons";
import { AddressCard, Stamp } from "../../../lib/nh/Money";
import { Caption, Kicker, NhChapterCard, Plate, Tag } from "../../../lib/nh/Type";
import { C, FONT } from "../../../lib/theme";
import { NH, clamp, ease } from "../../../lib/nh/theme";
import { BChip, BIcon, BIconName, PaperCard } from "../../../lib/nh/b/Kit";
import { IconName } from "../../../lib/nh/Icons";
import { Real, TopShade } from "../../../lib/nh/b/Shots";
import { ROW } from "../../nh_c0/scenes/Real";

const Card: React.FC = () => <NhChapterCard number="8" title="ФИНАЛ" bg={<Footage src="nh/c8_cat.mp4" scale={[1.1, 1.12]} vignette={0} />} />;

// 8.02 MUSIC PAUSE — apartment windows lit at night (real). No text.
const Windows: React.FC = () => <Real id="g802" look="dusk" src="nh/c8_lights.mp4" scale={[1.05, 1.1]} pan={[[0, 0], [-20, 0]]} />;

// 8.03 (pause, quiet) the keys from the film's first shot (c0 photo, 2nd use, opposite drift) → «Ключи от квартиры, деньги, кот, могила.
// Всё это кому-то достанется.» The motif row lands chip by chip in the c0 layout (ROW): КЛЮЧИ (70), ДЕНЬГИ (116), КОТ (143), МОГИЛА (158);
// caption on «всё это» (184).
const Keys: React.FC = () => (
  <NhGrade look="home" id="g803" top={<>
    <TopShade />
    <Inventory y={ROW.y} at={[70, 116, 143, 158]} size={ROW.size} gap={ROW.gap} names={[...ROW.names]} />
    <Darken side="bottom" a={0.55} />
    <Caption text="ВСЁ ЭТО КОМУ-ТО ДОСТАНЕТСЯ" x={960} y={830} at={184} size={88} width={1760} anchor="center" hl="КОМУ-ТО" />
  </>}>
    <Depth25 name="img/nh/c0_keys" push={0.07} slide={-36} lift={10} />
  </NhGrade>
);

const Slot: React.FC<{ x: number; n: string; at: number; fill?: number; icon?: BIconName | IconName; label?: string; stamp?: boolean }> = ({ x, n, at, fill, icon, label, stamp }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.back });
  const fl = fill !== undefined ? interpolate(f, [fill, fill + 10], [0, 1], { ...clamp, easing: ease.out }) : 0;
  return (
    <div style={{ position: "absolute", left: x, top: 330, width: 380, height: 430, opacity: Math.min(1, k * 1.5), transform: `scale(${0.8 + 0.2 * k})`,
      borderRadius: 26, background: NH.plate, border: `3px ${fl > 0 ? "solid" : "dashed"} ${fl > 0 ? NH.kin : NH.plateEdge}`, boxShadow: `0 20px 50px rgba(0,0,0,.5), 0 0 ${30 * fl}px ${NH.kinGlow}` }}>
      <div style={{ position: "absolute", left: 22, top: 12, fontFamily: FONT.head, fontWeight: 900, fontSize: 64, color: fl > 0 ? NH.kin : "rgba(255,255,255,.4)" }}>{n}</div>
      {fl > 0 && icon && <div style={{ position: "absolute", left: 190, top: 160, transform: "translate(-50%,-50%)", opacity: fl }}><BIcon name={icon} size={150} color={NH.kin} draw={fl} /></div>}
      {fl === 0 && <div style={{ position: "absolute", left: 190, top: 160, transform: "translate(-50%,-50%)", fontFamily: FONT.head, fontWeight: 900, fontSize: 120, color: "rgba(255,255,255,.25)" }}>?</div>}
      {stamp && fl > 0 && <Stamp text="ОТКАЗ" x={190} y={190} at={fill! + 6} size={54} color={NH.cut} rot={-10} />}
      {label && <div style={{ position: "absolute", left: 0, top: 280, width: 380, textAlign: "center", fontFamily: FONT.head, fontWeight: 900, fontSize: 38, lineHeight: 1.1,
        color: "#fff", opacity: fl, padding: "0 14px", boxSizing: "border-box" }}>{label}</div>}
    </div>
  );
};

// 8.04 «Японская цифра не про жадность государства. Она складывается из трёх вещей. Узкий круг наследников по закону. Родные, которые сами
// отказываются.» — 2D: КАЗНА + ¥129 млрд at frame 0; «НЕ ПРО ЖАДНОСТЬ» (46); three slots on «трёх вещей» (138); slot 1 (tree) on «узкий» (175),
// slot 2 (paper + ОТКАЗ) on «родные» (256); slot 3 stays «?» (filled by the next real shot).
const Three: React.FC = () => {
  const f = useCurrentFrame();
  const push = interpolate(f, [0, 337], [1, 1.04], clamp);
  return (
    <NhGrade look="tree" id="g804">
      <NhBg glow={[40, 50]} />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <IconChip name="bank" label="КАЗНА" x={340} y={470} at={-14} size={150} color={NH.treasury} />
        <div style={{ position: "absolute", left: 340, top: 720, transform: "translateX(-50%)", fontFamily: FONT.head, fontWeight: 900, fontSize: 72, color: C.lime,
          WebkitTextStroke: `3px ${C.limeOutline}`, paintOrder: "stroke fill", whiteSpace: "nowrap" }}>¥129 млрд</div>
        <Kicker text="НЕ ПРО ЖАДНОСТЬ ГОСУДАРСТВА" x={1230} y={130} at={44} size={54} anchor="center" />
        <Kicker text="А ИЗ ТРЁХ ВЕЩЕЙ:" x={1230} y={220} at={136} size={54} anchor="center" color={NH.kin} />
        <Slot x={640} n="1" at={138} fill={175} icon="tree" label="УЗКИЙ КРУГ НАСЛЕДНИКОВ" />
        <Slot x={1040} n="2" at={142} fill={256} icon="doc" label="РОДНЫЕ ОТКАЗЫВАЮТСЯ" stamp />
        <Slot x={1440} n="3" at={146} />
      </AbsoluteFill>
    </NhGrade>
  );
};

// 8.05 «И люди, рядом с которыми в какой-то момент просто не оказалось другого человека.» — lit windows at night (real, 2nd trim).
const Nobody: React.FC = () => (
  <Real id="g805" look="dusk" src="nh/c8_lights2.mp4" scale={[1.06, 1.12]} pan={[[0, 0], [-24, 0]]} top={<>
    <TopShade />
    <Darken side="bottom" a={0.6} />
    <Tag text="3" x={140} y={140} at={-6} size={60} dot={NH.kin} />
    <Caption text="РЯДОМ НЕ ОКАЗАЛОСЬ ДРУГОГО ЧЕЛОВЕКА" x={960} y={810} at={27} size={84} width={1760} anchor="center" hl="ДРУГОГО ЧЕЛОВЕКА" />
  </>} />
);

// 8.06 «Казна получает остаток не потому, что хочет, а потому, что по закону больше некому.» — the paper address label (КАЗНА typed, НАСЛЕДНИКАМ
// struck: there at frame 0); «НЕ ПОТОМУ, ЧТО ХОЧЕТ» (51), «А ПОТОМУ, ЧТО БОЛЬШЕ НЕКОМУ» (96).
const Address: React.FC = () => {
  const f = useCurrentFrame();
  const push = interpolate(f, [0, 179], [1, 1.04], clamp);
  return (
    <NhGrade look="tree" id="g806">
      <NhBg glow={[50, 40]} />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <AddressCard x={550} y={170} at={-14} to="КАЗНА" typeAt={-16} struck={[{ text: "НАСЛЕДНИКАМ", at: -12 }]} w={820} size={130} />
        <Kicker text="НЕ ПОТОМУ, ЧТО ХОЧЕТ" x={960} y={690} at={51} size={56} anchor="center" />
        <Caption text="А ПОТОМУ, ЧТО БОЛЬШЕ НЕКОМУ" x={960} y={790} at={96} size={88} width={1760} anchor="center" hl="БОЛЬШЕ НЕКОМУ" />
      </AbsoluteFill>
    </NhGrade>
  );
};

// 8.07 «Поэтому в Японии советуют простую вещь: решить заранее.» — a hand writing in a notebook (real). «РЕШИТЬ ЗАРАНЕЕ» on «решить» (94).
const Decide: React.FC = () => (
  <Real id="g807" look="paper" src="nh/c8_notebook.mp4" pan={[[0, 0], [-16, 0]]} top={<>
    <TopShade />
    <Darken side="bottom" a={0.6} />
    <Kicker text="В ЯПОНИИ СОВЕТУЮТ" x={140} y={130} at={39} size={56} />
    <Caption text="РЕШИТЬ ЗАРАНЕЕ" x={960} y={800} at={94} size={120} width={1700} anchor="center" hl="ЗАРАНЕЕ" />
  </>} />
);

// 8.08 «Записать, у кого запасные ключи, где лежат документы и кому вы доверяете кота.» — paper checklist; ticks on «ключи» (56),
// «документы» (91), «кота» (149); the 4th row КТО ПОЗВОНИТ appears unticked (155) — answered in the next shot.
const List: React.FC = () => {
  const f = useCurrentFrame();
  const push = interpolate(f, [0, 169], [1, 1.04], clamp);
  return (
    <NhGrade look="paper" id="g808">
      <NhBg glow={[45, 50]} />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <PaperCard x={330} y={130} at={-14} title="ЗАПИСАТЬ:" w={1260} size={54} rows={[
          { text: "У КОГО ЗАПАСНЫЕ КЛЮЧИ", at: -12, tick: 56, icon: "key" },
          { text: "ГДЕ ЛЕЖАТ ДОКУМЕНТЫ", at: 80, tick: 91, icon: "doc" },
          { text: "КОМУ ВЫ ДОВЕРЯЕТЕ КОТА", at: 136, tick: 149, icon: "cat" },
          { text: "КТО ПОЗВОНИТ", at: 155, icon: "phone" },
        ]} />
      </AbsoluteFill>
    </NhGrade>
  );
};

// 8.09 «И кто тот человек, который позвонит, если вы вдруг не ответите.» — the notebook again (real, other trim) + a phone chip (no UI, no
// name) that lights up with soft rings on «позвонит» (54).
const Phone: React.FC = () => {
  const f = useCurrentFrame();
  const rings = [0, 14, 28].map((d) => interpolate((f - 54 - d + 42) % 42, [0, 42], [0, 1], clamp));
  return (
    <Real id="g809" look="paper" src="nh/c8_notebook2.mp4" pan={[[0, 0], [-14, 0]]} top={<>
      <Darken side="bottom" a={0.65} />
      <Darken side="right" a={0.5} />
      {f >= 54 && rings.map((r, i) => <div key={i} style={{ position: "absolute", left: 1530, top: 380, width: 200 + 260 * r, height: 200 + 260 * r, borderRadius: "50%",
        transform: "translate(-50%,-50%)", border: `4px solid ${NH.kin}`, opacity: (1 - r) * 0.6 }} />)}
      <BChip icon="phone" x={1530} y={380} at={-10} size={140} lit={54} />
      <Caption text="КТО ПОЗВОНИТ, ЕСЛИ ВЫ НЕ ОТВЕТИТЕ?" x={960} y={800} at={7} size={84} width={1760} anchor="center" hl="КТО ПОЗВОНИТ" />
    </>}>
      {/* editor pass (Dec 1 2026): the English handwriting on the page is softened (follows the hand-held camera) */}
      <BrandBlur keys={[[0, 1080, 480, 860, 440, -30], [60, 1090, 470, 880, 440, -30], [90, 1110, 460, 920, 460, -30], [115, 1150, 440, 960, 460, -30], [137, 1160, 400, 1000, 480, -30]]} blur={9} />
    </Real>
  );
};

// 8.10 «А кому бы вы оставили всё, если бы родных не было?» — the white cat looks out through a window (real).
const Whom: React.FC = () => (
  <Real id="g810" look="home" src="nh/c8_cat.mp4" scale={[1.04, 1.08]} pan={[[0, 0], [-14, 0]]} top={<>
    <Darken side="left" a={0.85} />
    <Caption text="КОМУ БЫ ВЫ ОСТАВИЛИ ВСЁ?" x={140} y={330} at={15} size={90} width={800} hl="ВСЁ?" />
    <Kicker text="ЕСЛИ БЫ РОДНЫХ НЕ БЫЛО" x={140} y={700} at={69} size={52} color={NH.kin} />
  </>} />
);

// 8.11 «Другу, городу, приюту или казне? Напишите одно слово.» — a pagoda at dusk (real). The four words land one per word: ДРУГУ (2), ГОРОДУ
// (24), ПРИЮТУ (45), ИЛИ КАЗНЕ? (68, treasury blue); «НАПИШИТЕ ОДНО СЛОВО» on «напишите» (92). Last frame = 0.97 s after «слово».
const W: React.FC<{ t: string; at: number; color?: string }> = ({ t, at, color = "#fff" }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 8], [0, 1], { ...clamp, easing: ease.back });
  return <span style={{ display: "inline-block", opacity: Math.min(1, k * 1.5), transform: `translateY(${(1 - k) * 24}px) scale(${0.85 + 0.15 * k})`, color, margin: "0 18px" }}>{t}</span>;
};
const Question: React.FC = () => (
  <Real id="g811" look="dusk" src="nh/c8_pagoda.mp4" scale={[1.03, 1.07]} pan={[[0, 0], [0, -8]]} top={<>
    <Darken a={0.3} />
    <TopShade />
    <div style={{ position: "absolute", left: 80, top: 150, width: 1760, textAlign: "center", fontFamily: FONT.head, fontWeight: 900, fontSize: 116, lineHeight: 1.18,
      textShadow: "0 8px 30px rgba(0,0,0,.85)" }}>
      <div><W t="ДРУГУ," at={2} color={NH.kin} /><W t="ГОРОДУ," at={24} color={NH.kin} /></div>
      <div><W t="ПРИЮТУ" at={45} color={NH.kin} /><W t="ИЛИ КАЗНЕ?" at={68} color={NH.treasury} /></div>
    </div>
    <Plate x={960} y={760} at={92} anchor="center" pad={40}>
      <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 72, color: "#fff", whiteSpace: "nowrap" }}>НАПИШИТЕ ОДНО СЛОВО</div>
    </Plate>
  </>} />
);

export const SCENES: Record<string, React.FC> = {
  card: Card, windows: Windows, keys: Keys, three: Three, nobody: Nobody, address: Address, decide: Decide, list: List, phone: Phone, whom: Whom, question: Question,
};
