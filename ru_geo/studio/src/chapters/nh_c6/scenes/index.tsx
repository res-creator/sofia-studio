// Chapter 6 «ЯПОНСКИЙ ОТВЕТ» scenes (Builder B). Event frames are shot-local, measured on words.json (see timeline.ts). NO 3D.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { NhGrade, NhBg, Darken } from "../../../lib/nh/Grade";
import { JapanMap, geo } from "../../../lib/nh/JapanMap";
import { BigNumber, Caption, Counter, Kicker, NhChapterCard, OutlineText, Strike, Tag } from "../../../lib/nh/Type";
import { FONT } from "../../../lib/theme";
import { NH, clamp, ease } from "../../../lib/nh/theme";
import { BChip, Envelope, PaperCard } from "../../../lib/nh/b/Kit";
import { Photo, Real, TopShade } from "../../../lib/nh/b/Shots";

const Card: React.FC = () => <NhChapterCard number="6" title="ЯПОНСКИЙ ОТВЕТ" size={96} bg={<Footage src="nh/c5_morning.mp4" scale={[1.1, 1.12]} vignette={0} />} />;

// One meaning card: kanji as decoration (WenQuanYi Zen Hei has the glyphs) + the Russian meaning.
const Meaning: React.FC<{ x: number; at: number; kanji: string; text: string; color: string }> = ({ x, at, kanji, text, color }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 12], [0, 1], { ...clamp, easing: ease.out });
  const flip = interpolate(f, [at, at + 12], [90, 0], { ...clamp, easing: ease.out });
  return (
    <div style={{ position: "absolute", left: x, top: 500, width: 760, height: 360, opacity: k, transform: `perspective(1400px) rotateY(${flip}deg)`,
      background: NH.plate, border: `3px solid ${color}`, borderRadius: 28, boxShadow: `0 24px 60px rgba(0,0,0,.55), 0 0 30px ${color}33`,
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 20 }}>
      <div style={{ fontFamily: "'WenQuanYi Zen Hei', sans-serif", fontSize: 120, color, lineHeight: 1, letterSpacing: 8 }}>{kanji}</div>
      <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 52, color: "#fff", textAlign: "center", lineHeight: 1.1, padding: "0 30px" }}>{text}</div>
    </div>
  );
};

// 6.02 «У японцев есть слово «сюкацу», подготовка к концу жизни. Забавно, что поиск работы по-японски тоже «сюкацу», и читается точно так же.»
// СЮКАЦУ is there at frame 0; card 1 (終活 · ПОДГОТОВКА К КОНЦУ ЖИЗНИ) flips in on «подготовка» (85), card 2 (就活 · ПОИСК РАБОТЫ) on «поиск
// работы» (168); «= ЧИТАЕТСЯ ОДИНАКОВО» on «читается» (262).
const Shukatsu: React.FC = () => {
  const f = useCurrentFrame();
  const push = interpolate(f, [0, 308], [1, 1.05], clamp);
  const eq = interpolate(f, [260, 272], [0, 1], { ...clamp, easing: ease.back });
  return (
    <NhGrade look="tree" id="g602">
      <NhBg glow={[50, 40]} />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <Kicker text="СЛОВО" x={960} y={120} at={-10} size={46} anchor="center" color="rgba(255,255,255,.7)" />
        <OutlineText text="СЮКАЦУ" size={190} x={960} y={300} width={1600} start={-8} dur={8} stroke={6} glow={1} color={NH.kin} />
        <Meaning x={140} at={83} kanji="終活" text="ПОДГОТОВКА К КОНЦУ ЖИЗНИ" color={NH.kin} />
        <Meaning x={1020} at={166} kanji="就活" text="ПОИСК РАБОТЫ" color={NH.treasury} />
        <div style={{ position: "absolute", left: 960, top: 680, transform: `translate(-50%,-50%) scale(${eq})`, fontFamily: FONT.head, fontWeight: 900, fontSize: 110,
          color: "#fff", textShadow: "0 6px 20px rgba(0,0,0,.8)" }}>=</div>
        <Kicker text="ЧИТАЕТСЯ ОДИНАКОВО" x={960} y={910} at={262} size={52} anchor="center" />
      </AbsoluteFill>
    </NhGrade>
  );
};

// 6.03 «Только здесь ищут не работу, а того, кто возьмёт кота.» — a kitten asleep in an arm (real, no face). «НЕ РАБОТУ» struck (38),
// «А ТОГО, КТО ВОЗЬМЁТ КОТА» on «того» (70).
const CatArm: React.FC = () => (
  <Real id="g603" look="home" src="nh/c6_cat_arm.mp4" pan={[[0, 0], [-18, 0]]} top={<>
    <Darken side="bottom" a={0.68} />
    <Kicker text="ИЩУТ НЕ РАБОТУ" x={140} y={660} at={-8} size={64} />
    <Strike x={500} y={700} w={315} at={36} thick={16} color={NH.cut} />
    <Caption text="А ТОГО, КТО ВОЗЬМЁТ КОТА" x={140} y={780} at={68} size={96} width={1700} hl="ВОЗЬМЁТ КОТА" />
  </>} />
);

// 6.04 «Завещание, написанное от руки,» — a hand writing a letter by lamp light (real).
const Letter: React.FC = () => (
  <Real id="g604" look="paper" src="nh/c6_letter.mp4" pan={[[0, 0], [-14, 0]]} top={<>
    <Darken side="bottom" a={0.6} />
    <Caption text="ЗАВЕЩАНИЕ ОТ РУКИ" x={960} y={830} at={6} size={96} width={1700} anchor="center" hl="ОТ РУКИ" />
  </>} />
);

// 6.05 «можно сдать государству на хранение, как чемодан в камеру.» — archive shelves (2.5D); a sealed envelope slides in on «сдать» (14);
// «НА ХРАНЕНИЕ ГОСУДАРСТВУ» on «государству» (24); the suitcase chip «КАК ЧЕМОДАН В КАМЕРУ» on «чемодан» (83).
const Archive: React.FC = () => (
  <Photo id="g605" look="paper" name="img/nh/c6_archive" push={0.08} slide={0} lift={-6} top={<>
    <TopShade />
    <Darken side="bottom" a={0.45} />
    <Envelope from={[1500, 900]} to={[960, 560]} at={4} dur={26} w={320} rot={[-12, -3]} />
    <Kicker text="НА ХРАНЕНИЕ ГОСУДАРСТВУ" x={140} y={130} at={22} size={60} />
    <BChip icon="suitcase" label="КАК ЧЕМОДАН В КАМЕРУ" x={1460} y={800} at={81} size={110} />
  </>} />
);

// 6.06 «К лету 25-го года заявок на такое хранение набралось больше 100 тысяч.» — 2D: the envelope chip (frame 0); «К ЛЕТУ 2025 ГОДА» on «лету» (9);
// the counter rolls 0 → 100 000+ from «заявок» (53) to «тысяч» (160); source tag at the end.
const Count: React.FC = () => {
  const f = useCurrentFrame();
  const push = interpolate(f, [0, 178], [1, 1.05], clamp);
  return (
    <NhGrade look="tree" id="g606">
      <NhBg glow={[50, 55]} />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <BChip icon="envelope" label="ЗАВЕЩАНИЯ ОТ РУКИ" x={960} y={260} at={-12} size={140} />
        <Tag text="С 07.2020 ДО ЛЕТА 2025 ГОДА" x={960} y={530} at={7} size={46} dot={NH.jp} anchor="center" />
        <Counter to={100000} a={53} b={160} x={960} y={610} size={190} anchor="center" suffix="+" label="заявок на хранение в бюро юстиции" labelSize={46} />
        <Kicker text="Минюст Японии" x={960} y={930} at={150} size={40} anchor="center" color="rgba(255,255,255,.7)" />
      </AbsoluteFill>
    </NhGrade>
  );
};

// 6.07 «В Йокосуке можно заранее записать в мэрии, где лежит завещание и где семейная могила.» — map zooms to Kanto, pin ЙОКОСУКА on its
// word (13); «В МЭРИИ · С 2018 ГОДА · БЕСПЛАТНО» on «мэрии» (78); chips ГДЕ ЗАВЕЩАНИЕ (113) and ГДЕ МОГИЛА (150).
const Yokosuka: React.FC = () => {
  const [x, y] = geo(139.67, 35.28);
  return (
    <NhGrade look="tree" id="g607">
      <NhBg glow={[35, 55]} />
      <JapanMap at={-40} zoom={[{ f: 0, cx: 1080, cy: 640, s: 2.4 }, { f: 30, cx: x + 64, cy: y, s: 5 }]} pins={[{ lon: 139.67, lat: 35.28, label: "ЙОКОСУКА", at: 12, color: NH.kin, side: "left" }]} />
      <Darken side="right" a={0.75} />
      <Tag text="В МЭРИИ · С 2018 ГОДА" x={1080} y={250} at={76} size={44} dot={NH.near} />
      <BChip icon="doc" label="ГДЕ ЗАВЕЩАНИЕ" x={1220} y={560} at={111} size={120} />
      <BChip icon="grave" label="ГДЕ МОГИЛА" x={1620} y={560} at={148} size={120} />
    </NhGrade>
  );
};

// 6.08 «А Йокогама сама принимает наследство по завещанию и даёт выбрать, на что пойдут деньги,» — the Yokohama Minato Mirai sail-shaped hotel (real, Pixabay 39197; replaced an AI clip Dec 1 2026).
const Yokohama: React.FC = () => (
  <Real id="g608" look="dusk" src="nh/c6_yokohama_hotel.mp4" scale={[1.04, 1.08]} pan={[[0, 0], [-16, 0]]} top={<>
    <TopShade />
    <Darken side="bottom" a={0.62} />
    <Tag text="ЙОКОГАМА" x={120} y={140} at={7} size={56} dot={NH.jp} />
    <Caption text="САМА ПРИНИМАЕТ НАСЛЕДСТВО ПО ЗАВЕЩАНИЮ" x={960} y={790} at={41} size={80} width={1760} anchor="center" hl="ПО ЗАВЕЩАНИЮ" out={116} />
    <Caption text="И ДАЁТ ВЫБРАТЬ, НА ЧТО ПОЙДУТ ДЕНЬГИ" x={960} y={790} at={121} size={80} width={1760} anchor="center" hl="НА ЧТО" />
  </>} />
);

// 6.09 «на свой район или, например, на помощь людям с инвалидностью.» — 2D: two options; СВОЙ РАЙОН (frame 0 → 6), ПОМОЩЬ ЛЮДЯМ … (67).
const Choice: React.FC = () => {
  const f = useCurrentFrame();
  const push = interpolate(f, [0, 136], [1, 1.04], clamp);
  return (
    <NhGrade look="tree" id="g609">
      <NhBg glow={[50, 50]} />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <Kicker text="НА ЧТО ПОЙДУТ ДЕНЬГИ:" x={960} y={150} at={-12} size={64} anchor="center" color={NH.kin} />
        <BChip icon="flat" label="СВОЙ РАЙОН" x={560} y={520} at={-12} size={170} color={NH.near} />
        <Kicker text="ИЛИ" x={960} y={500} at={50} size={56} anchor="center" color="rgba(255,255,255,.7)" />
        <BChip icon="heart" label="ПОМОЩЬ ЛЮДЯМ" sub="С ИНВАЛИДНОСТЬЮ" x={1360} y={520} at={65} size={170} color={NH.near} />
        <Kicker text="Йокогама: пожертвования по завещанию с выбором района и цели" x={960} y={930} at={90} size={38} anchor="center" color="rgba(255,255,255,.7)" />
      </AbsoluteFill>
    </NhGrade>
  );
};

// 6.10 «И самое свежее. В июне 26-го года парламент принял поправки к закону о социальном благосостоянии.» — the National Diet Building
// (architecture only, 2.5D; photo Wiiii / Wikimedia Commons, CC BY-SA 3.0 — credited on screen). ИЮНЬ 2026 on «июне» (51), the law on «поправки» (137).
const Diet: React.FC = () => (
  <Photo id="g610" look="dusk" name="img/nh/c6_diet" push={0.06} slide={0} lift={-10} top={<>
    <TopShade />
    <Darken side="bottom" a={0.72} />
    <Kicker text="И САМОЕ СВЕЖЕЕ" x={140} y={130} at={-6} size={56} color={NH.kin} />
    <Tag text="ИЮНЬ 2026" x={140} y={260} at={49} size={56} dot={NH.jp} />
    <Kicker text="Фото: Wiiii / Wikimedia Commons, CC BY-SA 3.0" x={1840} y={90} at={-10} size={38} anchor="right" color="rgba(255,255,255,.7)" />
    <Kicker text="ПАРЛАМЕНТ ЯПОНИИ ПРИНЯЛ" x={960} y={690} at={105} size={50} anchor="center" />
    <Caption text="ПОПРАВКИ К ЗАКОНУ О СОЦИАЛЬНОМ БЛАГОСОСТОЯНИИ" x={960} y={770} at={137} size={74} width={1700} anchor="center" hl="СОЦИАЛЬНОМ БЛАГОСОСТОЯНИИ" />
  </>} />
);

// 6.11 «Для пожилых без родных появится общественная служба.» — two hands holding (real, hands only).
const Hands: React.FC = () => (
  <Real id="g611" look="home" src="nh/c6_hands.mp4" pan={[[0, 0], [-14, 0]]} top={<>
    <Darken side="bottom" a={0.65} />
    <Caption text="СЛУЖБА ДЛЯ ПОЖИЛЫХ БЕЗ РОДНЫХ" x={960} y={820} at={7} size={88} width={1760} anchor="center" hl="БЕЗ РОДНЫХ" />
  </>} />
);

// 6.12 «Она поможет лечь в больницу, присмотрит за деньгами, а после смерти устроит похороны и разберёт вещи.» — paper checklist; ticks on
// «больницу» (37), «деньгами» (80), «похороны» (151), «вещи» (190).
const Help: React.FC = () => {
  const f = useCurrentFrame();
  const push = interpolate(f, [0, 208], [1, 1.04], clamp);
  return (
    <NhGrade look="paper" id="g612">
      <NhBg glow={[45, 50]} />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <PaperCard x={330} y={150} at={-14} title="СЛУЖБА ПОМОЖЕТ:" w={1260} size={58} rows={[
          { text: "ЛЕЧЬ В БОЛЬНИЦУ", at: -12, tick: 37 },
          { text: "ПРИСМОТРЕТЬ ЗА ДЕНЬГАМИ", at: 70, tick: 80 },
          { text: "ПОСЛЕ СМЕРТИ: ПОХОРОНЫ", at: 140, tick: 151 },
          { text: "РАЗОБРАТЬ ВЕЩИ", at: 180, tick: 190 },
        ]} />
      </AbsoluteFill>
    </NhGrade>
  );
};

// 6.13 «Для небогатых бесплатно или недорого. Заработать она должна не позже 28-го года.» — a calm bay at night, the moon rising (real).
// «БЕСПЛАТНО ИЛИ НЕДОРОГО» on «бесплатно» (28); «к 2028» on «28» (141); law tag after. → П2 flash.
const By2028: React.FC = () => (
  <Real id="g613" look="dusk" src="nh/c6_dawn.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [0, -10]]} top={<>
    <TopShade />
    <Kicker text="ДЛЯ НЕБОГАТЫХ —" x={140} y={130} at={9} size={56} />
    <Caption text="БЕСПЛАТНО ИЛИ НЕДОРОГО" x={140} y={210} at={28} size={88} width={1600} hl="НЕДОРОГО" />
    <BigNumber n="к 2028" label="служба должна заработать не позже" x={960} y={500} at={141} size={180} anchor="center" labelWidth={1400} labelSize={46} />
    <Tag text="закон № 51 · принят 19.06.2026" x={960} y={900} at={160} size={40} dot={NH.jp} anchor="center" />
  </>} />
);

export const SCENES: Record<string, React.FC> = {
  card: Card, shukatsu: Shukatsu, catarm: CatArm, letter: Letter, archive: Archive, count: Count, yokosuka: Yokosuka, yokohama: Yokohama,
  choice: Choice, diet: Diet, hands: Hands, help: Help, by2028: By2028,
};
