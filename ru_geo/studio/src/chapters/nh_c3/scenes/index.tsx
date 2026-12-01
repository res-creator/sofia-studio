import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { NhGrade, NhBg, Darken } from "../../../lib/nh/Grade";
import { Depth25 } from "../../../lib/nh/Depth25";
import { IconChip } from "../../../lib/nh/Icons";
import { BigNumber, Caption, CitationCard, Counter, Kicker, NhChapterCard } from "../../../lib/nh/Type";
import { NH, clamp } from "../../../lib/nh/theme";
import { wf, Doors, PhotoBg } from "../../../lib/nh/a/A";
import { SHOTS, FILM_FROM } from "../timeline";

const W = (name: string) => { const s = SHOTS.find((x) => x.name === name)!; return (t: number) => wf(t, FILM_FROM, s.from); };

const Card: React.FC = () => <NhChapterCard number="3" title="Когда никто не позвонил" size={84} bg={<PhotoBg name="img/nh/c3_block" />} />;

// 3.02 «Теперь самая тихая часть этой истории.» — an apartment block at night, slow push, no text.
const Block: React.FC = () => (
  <NhGrade look="dusk" id="a302"><Depth25 name="img/nh/c3_block" push={0.08} slide={26} /></NhGrade>
);
// 3.03 SP7 «В 25-м году японская полиция насчитала почти 77 тысяч человек, которые жили одни и умерли у себя дома.» — a Tokyo façade of lit
// windows (2.5D), 76 941 rolls on «77»; source card after «дома».
const Count: React.FC = () => {
  const w = W("count");
  return (
    <NhGrade look="dusk" id="a303" top={<>
      <Darken side="left" a={0.85} />
      <Kicker text="ЯПОНИЯ · 2025" x={140} y={150} at={w(185.7)} size={56} color={NH.kin} />
      <Counter to={76941} a={w(189.2)} b={w(189.2) + 36} x={140} y={300} size={170} label="жили одни и умерли у себя дома" labelSize={50} />
      <CitationCard x={140} y={640} at={w(193.4)} w={640} lines={["Национальное полицейское", "агентство Японии, 2025"]} />
    </>}>
      <Depth25 name="img/nh/c3_facade" push={0.05} slide={-18} lift={-10} />
    </NhGrade>
  );
};
// 3.04 «… есть слово «кодокуси», «одинокая смерть».» — one light over a closed door in a dark wall.
const Word: React.FC = () => {
  const w = W("word");
  return (
    <NhGrade look="dusk" id="a304" top={<>
      <Darken side="bottom" a={0.7} />
      <Caption text="КОДОКУСИ" x={960} y={700} at={w(196.8)} size={130} width={1600} anchor="center" />
      <Kicker text="одинокая смерть" x={960} y={870} at={w(198.1)} size={60} anchor="center" color={NH.kin} />
    </>}>
      <Depth25 name="img/nh/c3_corridor" push={0.07} slide={0} lift={-10} />
    </NhGrade>
  );
};
// 3.05 «Примерно в трех случаях из десяти человека хватились больше, чем через неделю.» — 10 doors (frame 0); 3 get a full mailbox on «трех»;
// «≈ 29 %» whole on «трех»; kicker on «хватились».
const DoorsScene: React.FC = () => {
  const f = useCurrentFrame(); const w = W("doors"); const a = w(200.3);
  const push = interpolate(f, [0, 165], [1, 1.04], clamp);
  return (
    <NhGrade look="tree" id="a305" top={<>
      <Kicker text="ХВАТИЛИСЬ БОЛЬШЕ ЧЕМ ЧЕРЕЗ НЕДЕЛЮ" x={157} y={110} at={w(202.3)} size={52} color={NH.kin} />
    </>}>
      <NhBg glow={[50, 40]} />
      <AbsoluteFill style={{ transform: `scale(${push})`, transformOrigin: "50% 40%" }}>
        <Doors x={157} y={260} at={-30} full={[1, 5, 8]} fullAt={[a, a + 5, a + 10]} />
        <BigNumber n="≈ 29 %" label="примерно 3 из 10 · через 8+ дней · наш расчёт" x={157} y={620} at={a + 2} size={130} labelSize={44} labelWidth={1500} />
        <Kicker text="Офис кабинета министров Японии, 2025" x={157} y={880} at={a + 40} size={38} color="rgba(255,255,255,.6)" />
      </AbsoluteFill>
    </NhGrade>
  );
};
// 3.06 «Дело обычно не в равнодушных соседях.» — passers-by, feet only.
const Feet: React.FC = () => (
  <NhGrade look="dusk" id="a306" top={<><Darken side="all" a={0.35} />
    <Caption text="НЕ В РАВНОДУШНЫХ СОСЕДЯХ" x={960} y={140} at={4} size={84} width={1760} anchor="center" hl="НЕ" /></>}>
    <Footage src="nh/c3_feet.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-14, 0]]} vignette={0} />
  </NhGrade>
);
// 3.07 «Чаще просто не было человека, который звонит каждый вечер.» — a phone on a dark desk.
const Phone: React.FC = () => {
  const w = W("phone");
  return (
    <NhGrade look="home" id="a307" top={<>
      <Darken side="bottom" a={0.55} />
      <Kicker text="НЕ БЫЛО ЧЕЛОВЕКА," x={140} y={130} at={w(208.6)} size={60} />
      <Caption text="КОТОРЫЙ ЗВОНИТ КАЖДЫЙ ВЕЧЕР" x={960} y={830} at={w(209.9)} size={84} width={1760} anchor="center" hl="КАЖДЫЙ ВЕЧЕР" />
    </>}>
      <Depth25 name="img/nh/c3_phone" push={0.07} slide={30} />
    </NhGrade>
  );
};
// 3.08 «При этом жить одному не значит жить плохо.» — a woman by a big window, from behind.
const Woman: React.FC = () => (
  <NhGrade look="home" id="a308" top={<><Darken side="bottom" a={0.6} />
    <Caption text="ОДНОМУ НЕ ЗНАЧИТ ПЛОХО" x={960} y={830} at={W("woman")(213.8)} size={92} width={1760} anchor="center" hl="НЕ ЗНАЧИТ ПЛОХО" /></>}>
    <Depth25 name="img/nh/c3_woman" push={0.07} slide={-24} />
  </NhGrade>
);
// 3.09 «Для кого-то это собственный выбор, трудность в другом.» — old hands with a book by the window.
const Book: React.FC = () => {
  const w = W("book");
  return (
    <NhGrade look="home" id="a309" top={<>
      <Darken side="bottom" a={0.62} />
      <Caption text="СОБСТВЕННЫЙ ВЫБОР" x={960} y={760} at={w(216.1)} size={96} width={1700} anchor="center" hl="ВЫБОР" />
      <Kicker text="ТРУДНОСТЬ В ДРУГОМ" x={960} y={900} at={w(217.3)} size={52} anchor="center" color={NH.kin} />
    </>}>
      <Depth25 name="img/nh/c3_book" push={0.07} slide={20} lift={-8} />
    </NhGrade>
  );
};
// 3.10 «Если что-то случится, никто не знает, где ключи и документы.» — old keys on a hook; SP1 echo: chips КЛЮЧИ? ДОКУМЕНТЫ? on the words.
const Keys: React.FC = () => {
  const w = W("keys");
  return (
    <NhGrade look="home" id="a310" top={<>
      <Darken side="all" a={0.45} />
      <Kicker text="НИКТО НЕ ЗНАЕТ, ГДЕ…" x={960} y={140} at={w(220.1)} size={64} anchor="center" />
      <IconChip name="key" label="КЛЮЧИ?" x={700} y={560} at={w(221.35)} size={150} />
      <IconChip name="doc" label="ДОКУМЕНТЫ?" x={1220} y={560} at={w(222.05)} size={150} />
    </>}>
      <Depth25 name="img/nh/c3_keys" push={0.06} slide={24} />
    </NhGrade>
  );
};
// 3.11 «Если тело некому забрать или родные отказываются,» — a thin line of incense smoke (no text).
const Incense: React.FC = () => (
  <NhGrade look="temple" id="a311"><Footage src="nh/c3_incense.mp4" scale={[1.06, 1.1]} vignette={0} /></NhGrade>
);
// 3.12 «кремацию и похороны берет на себя местная власть.» — a white chrysanthemum.
const Mum: React.FC = () => (
  <NhGrade look="temple" id="a312" top={<><Darken side="bottom" a={0.55} />
    <Caption text="БЕРЁТ НА СЕБЯ МЕСТНАЯ ВЛАСТЬ" x={960} y={850} at={W("mum")(228.3)} size={84} width={1760} anchor="center" hl="МЕСТНАЯ ВЛАСТЬ" /></>}>
    <Depth25 name="img/nh/c3_mum" push={0.08} slide={10} lift={-6} />
  </NhGrade>
);
// MUSIC PAUSE: no voice, no text, no faces.
// (cropped to the left 2/3: a lit company sign on the right stays out of frame)
const RainWin: React.FC = () => <NhGrade look="dusk" id="a313"><AbsoluteFill style={{ transform: "scale(1.55)", transformOrigin: "0% 45%" }}><Footage src="nh/c3_rainwin.mp4" scale={[1.0, 1.03]} vignette={0} /></AbsoluteFill></NhGrade>;
const RainStreet: React.FC = () => <NhGrade look="dusk" id="a314"><Footage src="nh/c3_rainstreet.mp4" scale={[1.05, 1.1]} vignette={0} /></NhGrade>;
const Bench: React.FC = () => <NhGrade look="dusk" id="a315"><Depth25 name="img/nh/c3_park" push={0.07} slide={24} /></NhGrade>;
// 3.16 «А что в это время происходит с вашими деньгами и домом?» — a key turning in a door (hands); chips ДЕНЬГИ «деньгами», ДОМ «домом» → flash.
const Door: React.FC = () => {
  const w = W("door");
  return (
    <NhGrade look="home" id="a316" top={<>
      <Darken side="all" a={0.4} />
      <Kicker text="А ЧТО В ЭТО ВРЕМЯ…" x={140} y={130} at={w(236.9)} size={60} />
      <IconChip name="ruble" label="ДЕНЬГИ" x={1250} y={480} at={w(239.0)} size={150} />
      <IconChip name="flat" label="ДОМ" x={1580} y={480} at={w(239.75)} size={150} />
    </>}>
      <Depth25 name="img/nh/c3_door" push={0.07} slide={20} lift={-6} />
    </NhGrade>
  );
};

export const SCENES: Record<string, React.FC> = {
  card: Card, block: Block, count: Count, word: Word, doors: DoorsScene, feet: Feet, phone: Phone, woman: Woman, book: Book, keys: Keys,
  incense: Incense, mum: Mum, rainwin: RainWin, rainstreet: RainStreet, bench: Bench, door: Door,
};
