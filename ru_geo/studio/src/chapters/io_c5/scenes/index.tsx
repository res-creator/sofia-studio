import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { IoBg, IoGrade, Darken } from "../../../lib/io/Grade";
import { IconChip } from "../../../lib/io/Icons";
import { AskLink } from "../../../lib/io/Links";
import { Phone, Spinner } from "../../../lib/io/Phone";
import { BigNumber, Caption, IoChapterCard, Kicker, Tag } from "../../../lib/io/Type";
import { IO, clamp } from "../../../lib/io/theme";
import { HalfBed, XChip, XRow, atOf } from "../../../lib/io/b/Kit";
import { SHOTS, FILM_FROM } from "../timeline";

const T = (id: string) => atOf(SHOTS, FILM_FROM, id);

// 5.00 card over the office laptop (blurred). The HUD clock jumps to 14:00 here (clock.ts).
const Card: React.FC = () => <IoChapterCard number="5" title="14:00 · ОБЛАКО УПАЛО" size={84}
  bg={<Footage src="io/c5_laptop.mp4" startFrom={150} scale={[1.1, 1.12]} vignette={0} />} />;

// 5.01 «Почта, документы, рабочие чаты живут не в вашем компьютере,» — hands on a laptop (Pixabay 197). Three tags on the three words
// («Почта» 350.22 → from frame 0, «документы» 351.16, «чаты» 352.10); caption on «живут» (352.90).
const Mail: React.FC = () => {
  const t = T("5.01");
  return (
    <IoGrade look="day" id="g501" top={<>
      <Darken side="bottom" a={0.7} />
      <Tag text="ПОЧТА" x={140} y={360} at={-8} size={50} dot={IO.net} />
      <Tag text="ДОКУМЕНТЫ" x={440} y={360} at={t(351.1)} size={50} dot={IO.net} />
      <Tag text="РАБОЧИЕ ЧАТЫ" x={880} y={360} at={t(352.05)} size={50} dot={IO.net} />
      <Caption text="ЖИВУТ НЕ В ВАШЕМ КОМПЬЮТЕРЕ" x={140} y={820} at={t(352.85)} size={88} width={1650} hl="НЕ В ВАШЕМ" />
    </>}>
      <Footage src="io/c5_laptop.mp4" startFrom={140} scale={[1.04, 1.12]} pan={[[0, 0], [-30, 0]]} vignette={0} />
    </IoGrade>
  );
};

// 5.02 «а в чужих дата-центрах. Это и есть облако.» — network ports and cables (Pixabay 14900). Caption from frame 0; cloud chip + kicker on «Это» (356.30).
const Dc: React.FC = () => {
  const t = T("5.02");
  return (
    <IoGrade look="server" id="g502" top={<>
      <Darken side="all" a={0.45} />
      <Caption text="А В ЧУЖИХ ДАТА-ЦЕНТРАХ" x={140} y={790} at={-12} size={92} width={1650} hl="ЧУЖИХ" />
      <IconChip name="cloud" label="ОБЛАКО" x={960} y={420} at={t(356.25)} size={150} color={IO.net} />
      <Kicker text="ЭТО И ЕСТЬ ОБЛАКО" x={140} y={940} at={t(356.3)} size={48} color={IO.net} />
    </>}>
      <Footage src="io/c5_ports.mp4" scale={[1.04, 1.12]} pan={[[0, 0], [-26, 0]]} vignette={0} />
    </IoGrade>
  );
};

// 5.03 «Вы открываете ноутбук, а работа осталась где-то там.» — the laptop again (other trim) with OUR line laptop → cloud over it (alive from
// frame 0, packets run); three document chips by the laptop; the line SNAPS on «осталась» (360.18), the documents go grey.
const Cloud: React.FC = () => {
  const t = T("5.03"); const br = t(360.1);
  return (
    <IoGrade look="day" id="g503" top={<>
      <Darken side="all" a={0.62} />
      <AskLink from={[420, 560]} to={[1340, 470]} a="laptop" b="cloud" la="НОУТБУК" lb="ОБЛАКО" at={-24} breakAt={br} size={120} curve={-200} />
      <XRow y={830} at={[-12, -9, -6]} names={["mail", "doc", "bubble"]} cx={420} gap={170} size={70} gone={[br + 4, br + 7, br + 10]} />
      <Caption text="РАБОТА ОСТАЛАСЬ ГДЕ-ТО ТАМ" x={1780} y={830} at={t(359.65)} size={76} width={900} anchor="right" hl="ГДЕ-ТО ТАМ" hlColor={IO.off} />
    </>}>
      <Footage src="io/c5_laptop.mp4" startFrom={45} scale={[1.1, 1.16]} pan={[[0, 0], [24, 0]]} vignette={0} />
    </IoGrade>
  );
};

// 5.04 «Помните кровати из начала? В октябре 25-го у самого крупного облачного провайдера мира сломался один регион в Америке.» — THE c0
// CALLBACK: the same bed chip and line (c0 0.02 layout), far end = the cloud; packets run from frame 0; tags on «октябре» (364.10) and
// «облачного» (366.72); the line SNAPS on «сломался» (368.12); tag «ОДИН РЕГИОН В США» on «один» (368.96).
const BedLink: React.FC = () => {
  const t = T("5.04"); const f = useCurrentFrame();
  return (
    <IoGrade look="ui" id="g504">
      <IoBg glow={[40, 50]} />
      <AbsoluteFill style={{ transform: `scale(${interpolate(f, [0, 268], [1, 1.04], clamp)})` }}>
        <AskLink from={[380, 560]} to={[1440, 460]} a="bed" b="cloud" la="КРОВАТЬ" lb="ОБЛАКО" at={-24} breakAt={t(368.1)} size={130} curve={-160} />
      </AbsoluteFill>
      <Kicker text="ПОМНИТЕ КРОВАТИ ИЗ НАЧАЛА?" x={140} y={110} at={-14} size={60} color={IO.net} />
      <Tag text="ОКТЯБРЬ 2025" x={140} y={770} at={t(364.05)} size={50} dot={IO.net} />
      <Tag text="КРУПНЕЙШИЙ ОБЛАЧНЫЙ ПРОВАЙДЕР" x={140} y={865} at={t(366.65)} size={50} dot={IO.net} />
      <Tag text="СЛОМАЛСЯ ОДИН РЕГИОН В США" x={140} y={960} at={t(368.9)} size={50} dot={IO.off} />
    </IoGrade>
  );
};

// 5.05 «Последствия тянулись почти 15 часов.» — a town from day into night (timelapse, Pixabay 13441). «≈ 15 часов» on «почти» (371.96).
const Hours: React.FC = () => {
  const t = T("5.05");
  return (
    <IoGrade look="night" id="g505" top={<>
      <Darken side="left" a={0.7} />
      <Kicker text="ПОСЛЕДСТВИЯ ТЯНУЛИСЬ" x={140} y={260} at={-12} size={56} color={IO.net} />
      <BigNumber n="≈ 15 часов" x={140} y={360} at={t(371.9)} size={190} label="сбой облака с последствиями, 20.10.2025" labelSize={44} labelWidth={1100} />
    </>}>
      <Footage src="io/c5_timelapse.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} />
    </IoGrade>
  );
};

// 5.06 «Сбоили игры, мессенджеры, банковские приложения.» — three chips pop on the three words and are struck at once (374.06, 374.96, 375.78).
const Apps: React.FC = () => {
  const t = T("5.06"); const a = [t(373.98), t(374.9), t(375.7)];
  return (
    <IoGrade look="ui" id="g506">
      <IoBg glow={[50, 50]} />
      <Caption text="СБОИЛИ" x={960} y={180} at={-12} size={110} width={1400} anchor="center" hl="СБОИЛИ" hlColor={IO.off} />
      <XRow y={560} at={a} names={["game", "bubble", "bank"]} labels={["ИГРЫ", "МЕССЕНДЖЕРЫ", "БАНКИ В ТЕЛЕФОНЕ"]} gap={520} size={150} labelSize={42}
        gone={a.map((x) => x + 10)} />
    </IoGrade>
  );
};

// 5.07 «И кровати. По жалобам владельцев, они застревали в одном положении и не меняли температуру.» — a rumpled bed (Pixabay 363408). Kicker
// from frame 0; tag on «по жалобам» (378.30); caption on «застревали» (380.00); tag on «не меняли» (381.92).
const Bed: React.FC = () => {
  const t = T("5.07");
  return (
    <IoGrade look="night" id="g507" top={<>
      <Darken side="bottom" a={0.72} />
      <Kicker text="И КРОВАТИ" x={140} y={120} at={-12} size={64} color={IO.net} />
      <Tag text="ПО ЖАЛОБАМ ВЛАДЕЛЬЦЕВ" x={140} y={250} at={t(378.25)} size={46} dot={IO.net} />
      <Caption text="ЗАСТРЕВАЛИ В ОДНОМ ПОЛОЖЕНИИ" x={140} y={700} at={t(379.95)} size={84} width={1650} hl="ЗАСТРЕВАЛИ" hlColor={IO.off} />
      <Tag text="НЕ МЕНЯЛИ ТЕМПЕРАТУРУ" x={140} y={960} at={t(381.9)} size={48} dot={IO.off} />
    </>}>
      <Footage src="io/c5_bed.mp4" scale={[1.04, 1.12]} pan={[[0, 0], [-24, 0]]} vignette={0} filter="brightness(1.15)" />
    </IoGrade>
  );
};

// 5.08 «Потом фирма научила кровати слушаться и без облака. Но в тот день будущее наступило. И застряло полусидя.» — the GAG: our drawn bed,
// the cloud chip far right. «слушаться» (385.74): bed ✓ green, «без облака» (386.74): the cloud ✕. Caption swap on «будущее» (388.46); the
// backrest rises on «наступило» (389.04 → 389.9) and STICKS half-sitting on «застряло» (390.02) — red, jittering; caption «И ЗАСТРЯЛО ПОЛУСИДЯ».
const Stuck: React.FC = () => {
  const t = T("5.08");
  const sw = t(388.35);
  return (
    <IoGrade look="ui" id="g508">
      <IoBg glow={[45, 55]} />
      <HalfBed x={260} y={430} w={820} rise={[[0, 0], [t(389.0), 0], [t(389.95), 34]]} stickAt={t(389.95)} ok={t(385.7)} />
      <IconChip name="cloud" label="ОБЛАКО" x={1450} y={560} at={-8} size={120} color={IO.net} gone={t(386.7)} />
      <Caption text="КРОВАТИ СЛУШАЮТСЯ И БЕЗ ОБЛАКА" x={140} y={130} at={t(384.7)} size={78} width={1300} hl="БЕЗ ОБЛАКА" hlColor={IO.works} out={sw} />
      <Caption text="НО В ТОТ ДЕНЬ БУДУЩЕЕ НАСТУПИЛО" x={140} y={130} at={sw + 6} size={78} width={1300} hl="БУДУЩЕЕ" />
      <Caption text="И ЗАСТРЯЛО ПОЛУСИДЯ" x={960} y={880} at={t(389.98)} size={100} width={1700} anchor="center" hl="ПОЛУСИДЯ" hlColor={IO.off} />
    </IoGrade>
  );
};

// 5.09 «В школе урок пройдёт: мел интернета не просит.» — a teacher's hand writing with chalk (Pixabay 11854, cropped to the lower-left of the
// frame so the teacher's face never enters). Kicker from frame 0;
// chalk chip ✓ + caption on «мел» (393.88).
const Chalk: React.FC = () => {
  const t = T("5.09");
  return (
    <IoGrade look="day" id="g509" top={<>
      <Darken side="bottom" a={0.72} />
      <Kicker text="В ШКОЛЕ УРОК ПРОЙДЁТ" x={140} y={120} at={-12} size={58} color={IO.works} />
      <IconChip name="chalk" label="МЕЛ" x={1640} y={520} at={t(393.8)} size={120} color={IO.works} ok={t(394.6)} />
      <Caption text="МЕЛ ИНТЕРНЕТА НЕ ПРОСИТ" x={140} y={830} at={t(393.8)} size={92} width={1650} hl="НЕ ПРОСИТ" hlColor={IO.works} />
    </>}>
      <Footage src="io/c5_chalk.mp4" startFrom={30} scale={[1.5, 1.55]} pan={[[480, -270], [450, -290]]} vignette={0} />
    </IoGrade>
  );
};

// 5.10 «А вот электронный дневник и домашка подождут.» — our phone with a spinner from frame 0; e-diary chip (396.10 «электронный») and
// homework chip (397.44 «домашка») are struck; caption «ПОДОЖДУТ» on «подождут» (397.92).
const Diary: React.FC = () => {
  const t = T("5.10");
  return (
    <IoGrade look="ui" id="g510">
      <IoBg glow={[30, 50]} />
      <Phone x={480} y={560} h={780} tilt={-4} at={-12}><Spinner text="Загрузка…" /></Phone>
      <XChip name="diary" label="ЭЛЕКТРОННЫЙ ДНЕВНИК" x={1120} y={440} at={t(396.05)} size={120} gone={t(396.8)} labelSize={40} />
      <XChip name="homework" label="ДОМАШКА" x={1620} y={440} at={t(397.4)} size={120} gone={t(397.9)} labelSize={40} />
      <Caption text="ПОДОЖДУТ" x={1370} y={760} at={t(397.85)} size={110} width={900} anchor="center" hl="ПОДОЖДУТ" hlColor={IO.off} />
    </IoGrade>
  );
};

// 5.11 «Но кое-что в этот день будет работать как обычно.» — a broadcast tower on a hill (Pixabay 199377). Caption on «Но» (399.16).
const Tower: React.FC = () => {
  const t = T("5.11");
  return (
    <IoGrade look="day" id="g511" top={<>
      <Darken side="bottom" a={0.7} />
      <Caption text="КОЕ-ЧТО БУДЕТ РАБОТАТЬ КАК ОБЫЧНО" x={140} y={790} at={t(399.1)} size={88} width={1650} hl="КАК ОБЫЧНО" hlColor={IO.works} />
    </>}>
      <Footage src="io/c5_tower.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-24, 0]]} vignette={0} />
    </IoGrade>
  );
};

// 5.12 MUSIC PAUSE (402.13–405.36, no voice, NO text): a warm radio on a table in a lamp-lit room (Pixabay 173336), slow push → П2 flash.
const RadioHold: React.FC = () => (
  <IoGrade look="evening" id="g512">
    <Footage src="io/c5_radioroom.mp4" scale={[1.04, 1.14]} pan={[[0, 0], [-20, -6]]} vignette={0} />
  </IoGrade>
);

export const SCENES: Record<string, React.FC> = {
  card: Card, mail: Mail, dc: Dc, cloud: Cloud, bedlink: BedLink, hours: Hours, apps: Apps, bed: Bed, stuck: Stuck, chalk: Chalk, diary: Diary,
  tower: Tower, radiohold: RadioHold,
};
