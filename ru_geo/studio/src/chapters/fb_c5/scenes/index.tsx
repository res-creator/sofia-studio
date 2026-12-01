// Chapter 5 «САМОПРОВЕРКА» scenes (Builder B). Frames are shot-local; «word»@frame from friend_breakup/words.json.
// The self-check is always labelled «САМОПРОВЕРКА, НЕ ПРОГНОЗ»; the score scale is always tagged «шкалу придумали мы, она не проверена».
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { BrandBlur } from "../../../lib/bt/BrandBlur";
import { FbGrade } from "../../../lib/fb/Grade";
import { FbChapterCard } from "../../../lib/fb/ChapterCard";
import { NetBg, NetGraph, NetEdge, NetNode } from "../../../lib/fb/Network";
import { SelfCheckCard, SilhouettePair } from "../../../lib/fb/Cards";
import { BigNumber, Caption, Kicker, Strike, Tag } from "../../../lib/fb/Type";
import { FB, clamp } from "../../../lib/fb/theme";
import { Depth25 } from "../../../lib/fb/b/Depth25";
import { HourBar } from "../../../lib/fb/b/HourBar";
import { Bands, Bubble, Heart, PauseIcon, QHead, Stamp, Sticker, TickBox } from "../../../lib/fb/b/Bits";

const ITEMS = ["Общие друзья", "Взгляд со стороны", "Часы вместе", "Взаимность"];
const Darken: React.FC<{ c?: string }> = ({ c = "rgba(18,40,78,0.62)" }) => <AbsoluteFill style={{ background: c, mixBlendMode: "multiply" }} />;
const LeftShade: React.FC<{ a?: number; to?: number }> = ({ a = 0.78, to = 55 }) =>
  <AbsoluteFill style={{ background: `linear-gradient(90deg, rgba(4,8,14,${a}) 0%, rgba(4,8,14,${a * 0.6}) ${to * 0.6}%, rgba(0,0,0,0) ${to}%)` }} />;
const Fade: React.FC<{ out: number; children: React.ReactNode }> = ({ out, children }) => {
  const f = useCurrentFrame(); return <AbsoluteFill style={{ opacity: interpolate(f, [out, out + 10], [1, 0], clamp) }}>{children}</AbsoluteFill>;
};
const SCALE_TAG = <Tag text="шкалу придумали мы, она не проверена" x={110} y={975} at={-20} size={40} dot={FB.broken} />;
const BANDS = [
  { score: "0–1", text: "у дружбы есть опоры", color: FB.made },
  { score: "2", text: "повод написать первым", color: FB.oneway },
  { score: "3–4", text: "сейчас мало опор", color: FB.broken },
];

// 5.01 chapter card over the self-check world (the paper card on ink), blurred.
const Card: React.FC = () => (
  <FbChapterCard number="5" title="Самопроверка" size={84} bg={<AbsoluteFill><NetBg />
    <SelfCheckCard x={900} y={200} at={-30} items={ITEMS} rows={[-30, -30, -30, -30]} sub="" /></AbsoluteFill>} />
);

// 5.02 «Это самопроверка@8, а не прогноз@53. 4@80 вопроса по мотивам@114 этих исследований.» — notebook (hands) + the c0 card returns with
// its four rows named; «САМОПРОВЕРКА / НЕ ПРОГНОЗ» big on the left.
const Intro: React.FC = () => (
  <FbGrade look="paper" id="g502" top={<>
    <LeftShade a={0.8} to={52} />
    <Kicker text="САМОПРОВЕРКА," x={110} y={230} at={6} size={72} />
    <Kicker text="НЕ ПРОГНОЗ" x={110} y={340} at={50} size={72} color={FB.broken} />
    <SelfCheckCard x={960} y={190} at={-10} w={840} items={ITEMS} rows={[80, 86, 92, 98]} sub="" />
    <Tag text="по мотивам исследований" x={110} y={960} at={112} size={42} dot={FB.made} />
  </>}>
    <Footage src="fb/c5_notebook.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-30, 0]]} vignette={0} />
    <BrandBlur keys={[[0, 1846, 226, 240, 180, -18], [167, 1834, 226, 240, 180, -18]]} blur={22} />{/* laptop lid logo (editor pass, Dec 1 2026) */}
  </FbGrade>
);

// 5.03 «Вспомните одного друга@4–30, можно поставить видео на паузу@54–95. За каждый тревожный ответ@138 ставьте себе галочку@195.»
const Pause: React.FC = () => (
  <FbGrade look="window" id="g503" top={<>
    <LeftShade a={0.6} to={60} />
    <Caption text="ВСПОМНИТЕ ОДНОГО ДРУГА" x={110} y={130} at={2} size={80} width={1500} hl="ОДНОГО" />
    <Fade out={118}>
      <PauseIcon x={1450} y={480} at={52} size={230} />
      <Tag text="можно поставить на паузу" x={1450} y={680} at={62} size={44} anchor="center" dot={FB.ghost} />
    </Fade>
    <TickBox x={960} y={720} at={128} tick={192} size={160} label="ТРЕВОЖНЫЙ ОТВЕТ = ГАЛОЧКА" labelAt={138} />
  </>}>
    <Footage src="fb/c5_coffee.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-30, 0]]} vignette={0} />
  </FbGrade>
);

// 5.04 Q1 «Первый@9. Сколько у вас общих друзей@57–73? Если ни одного@108–113, галочка@133.» — «ВЫ» and a friend, each with their own
// people, NOT ONE shared node; «0 общих»; the thread between them shivers; the box gets its tick.
const Q1: React.FC = () => {
  const f = useCurrentFrame();
  const sh = f > 108 ? 0.45 + 0.55 * Math.abs(Math.sin(f * 0.35)) : 1;
  const nodes: NetNode[] = [
    { x: 720, y: 620, r: 18, color: FB.you, label: "ВЫ", at: -20 }, { x: 1200, y: 620, r: 18, label: "ДРУГ", at: -20 },
    { x: 470, y: 470, at: -18 }, { x: 440, y: 760, at: -16 }, { x: 610, y: 860, at: -14 },
    { x: 1450, y: 470, at: -18 }, { x: 1480, y: 760, at: -16 }, { x: 1310, y: 860, at: -14 },
  ];
  const edges: NetEdge[] = [
    { a: 0, b: 1, kind: "mutual", at: -20, width: 5, opacity: sh },
    ...[2, 3, 4].map((b) => ({ a: 0, b, kind: "mutual" as const, at: -20, width: 3 })), { a: 2, b: 3, kind: "mutual", at: -20, width: 3 },
    ...[5, 6, 7].map((b) => ({ a: 1, b, kind: "mutual" as const, at: -20, width: 3 })), { a: 6, b: 7, kind: "mutual", at: -20, width: 3 },
  ];
  return (
    <FbGrade look="network" id="g504" top={<>
      <QHead n="1" title="ОБЩИЕ ДРУЗЬЯ" at={-6} />
      <BigNumber n="0" label="общих друзей" x={960} y={300} at={106} size={130} labelSize={44} anchor="center" labelWidth={600} />
      <TickBox x={1720} y={880} at={110} tick={133} size={130} />
    </>}>
      <NetBg glow={[50, 55]} />
      <NetGraph nodes={nodes} edges={edges} labelSize={50} />
    </FbGrade>
  );
};

// 5.05 «это не приговор@13, у многих самый близкий друг из другой жизни@86–116.» — 2.5D old photos and an album (parallax layers).
const Photos: React.FC = () => (
  <FbGrade look="paper" id="g505" top={<>
    <LeftShade a={0.75} to={55} />
    <Kicker text="ЭТО НЕ ПРИГОВОР" x={110} y={150} at={10} size={70} />
    <Caption text="ДРУГ ИЗ ДРУГОЙ ЖИЗНИ" x={110} y={820} at={84} size={84} width={1500} hl="ДРУГОЙ ЖИЗНИ" />
  </>}>
    <Depth25 name="img/fb/c5_photos" push={0.07} slide={34} lift={10} />
  </FbGrade>
);

// 5.06 SP8 callback «Просто у первокурсников@22 именно мало общих друзей@61–92, сильнее всего было связано с распадом@160.» — left: a pair
// inside triangles (shared friends) stands firm; right: a pair with no shared friends shivers and snaps on «распадом».
const FirstYear: React.FC = () => {
  const f = useCurrentFrame();
  const sh = f > 90 ? 0.4 + 0.6 * Math.abs(Math.sin(f * 0.4)) : 1;
  const nodes: NetNode[] = [
    { x: 500, y: 580, at: -20, r: 12 }, { x: 760, y: 580, at: -20, r: 12 }, { x: 630, y: 410, at: -20 }, { x: 630, y: 750, at: -20 },
    { x: 1250, y: 580, at: -20, r: 12 }, { x: 1510, y: 580, at: -20, r: 12 }, { x: 1130, y: 420, at: -20 }, { x: 1120, y: 740, at: -20 }, { x: 1640, y: 420, at: -20 }, { x: 1650, y: 740, at: -20 },
  ];
  const edges: NetEdge[] = [
    { a: 0, b: 1, kind: "mutual", at: -20, width: 6 }, ...[[0, 2], [1, 2], [0, 3], [1, 3]].map(([a, b]) => ({ a, b, kind: "mutual" as const, at: -20, width: 3 })),
    { a: 4, b: 5, kind: "broken", at: -20, width: 6, breakAt: 160, opacity: f < 150 ? sh : 1 },
    ...[[4, 6], [4, 7], [5, 8], [5, 9]].map(([a, b]) => ({ a, b, kind: "mutual" as const, at: -20, width: 3 })),
  ];
  return (
    <FbGrade look="network" id="g506" top={<>
      <Kicker text="У ПЕРВОКУРСНИКОВ" x={110} y={110} at={16} size={56} color={FB.nodeGlow} />
      <Caption text="МАЛО ОБЩИХ ДРУЗЕЙ" x={110} y={190} at={58} size={84} width={1500} hl="МАЛО ОБЩИХ" hlColor={FB.broken} />
      <Kicker text="ЕСТЬ ОБЩИЕ" x={630} y={850} at={20} size={48} anchor="center" color={FB.made} />
      <Kicker text="НЕТ ОБЩИХ" x={1385} y={850} at={60} size={48} anchor="center" color={FB.broken} />
      <Kicker text="→ ЧАЩЕ РАСПАД" x={1385} y={920} at={158} size={48} anchor="center" color="#fff" />
      <Tag text="Xia и др., 2026" x={110} y={975} at={110} size={40} dot={FB.ghost} />
    </>}>
      <NetBg glow={[55, 60]} />
      <NetGraph nodes={nodes} edges={edges} />
    </FbGrade>
  );
};

// 5.07 Q2 «Второй@7. В опыте чужие пары оценивали со стороны@83–107, поэтому этот вопрос не вам@159–167, а вашему общему знакомому@188–218.»
// Three friends far away on a hill: two of them = «ВЫ» + друг, the third = the observer; cyan «look» lines from him to the pair.
const kf = (f: number, keys: [number, number, number][]): [number, number] =>
  [interpolate(f, keys.map((k) => k[0]), keys.map((k) => k[1]), clamp), interpolate(f, keys.map((k) => k[0]), keys.map((k) => k[2]), clamp)];
const Q2: React.FC = () => {
  const f = useCurrentFrame();
  const A = kf(f, [[0, 705, 330], [120, 735, 300], [242, 660, 315]]), B = kf(f, [[0, 924, 350], [120, 1011, 365], [242, 888, 350]]),
    O = kf(f, [[0, 1134, 300], [120, 1221, 290], [242, 1146, 295]]);
  const nodes: NetNode[] = [{ x: A[0], y: A[1], r: 13, color: FB.you, label: "ВЫ", at: 0 }, { x: B[0], y: B[1], r: 13, at: 2 }, { x: O[0], y: O[1], r: 13, label: "ЗНАКОМЫЙ", at: 140 }];
  const edges: NetEdge[] = [{ a: 0, b: 1, kind: "mutual", at: 4, width: 5 }, { a: 2, b: 1, kind: "ghost", at: 84, width: 4 }, { a: 2, b: 0, kind: "ghost", at: 92, width: 4 }];
  return (
    <FbGrade look="dusk" id="g507" top={<>
      <AbsoluteFill style={{ background: "linear-gradient(0deg, rgba(4,8,14,.75) 0%, rgba(4,8,14,.3) 30%, rgba(0,0,0,0) 45%)" }} />
      <QHead n="2" title="ВЗГЛЯД СО СТОРОНЫ" at={-6} />
      <Caption text="ВОПРОС НЕ ВАМ, А ОБЩЕМУ ЗНАКОМОМУ" x={110} y={860} at={158} size={70} width={1750} hl="ОБЩЕМУ ЗНАКОМОМУ" hlColor={FB.ghost} />
    </>}>
      <Footage src="fb/c5_glade.mp4" scale={[1.02, 1.02]} vignette={0}>
        <NetGraph nodes={nodes} edges={edges} labelSize={42} />
      </Footage>
    </FbGrade>
  );
};

// 5.08 «Если бы его спросили, дружите ли вы@46–63, что бы он ответил@92? Если бы замялся@136, галочка@153,» — the observer above the pair,
// cyan look lines; his bubble «Ну… не знаю»; the tick.
const Q2b: React.FC = () => {
  const nodes: NetNode[] = [{ x: 720, y: 720, r: 18, color: FB.you, label: "ВЫ", at: -20 }, { x: 1200, y: 720, r: 18, label: "ДРУГ", at: -20 }, { x: 960, y: 380, r: 18, label: "ЗНАКОМЫЙ", at: -20 }];
  const edges: NetEdge[] = [{ a: 0, b: 1, kind: "ghost", at: -20, width: 6 }, { a: 2, b: 0, kind: "ghost", at: -20, width: 3, opacity: 0.6 }, { a: 2, b: 1, kind: "ghost", at: -20, width: 3, opacity: 0.6 }];
  return (
    <FbGrade look="network" id="g508" top={<>
      <Caption text="«ДРУЖАТ ЛИ ОНИ?»" x={110} y={110} at={40} size={80} width={1200} />
      <Bubble x={1420} y={260} at={132} text="Ну… не знаю" size={54} w={460} tail="left" color="#3B4A63" />
      <TickBox x={1700} y={880} at={130} tick={153} size={140} />
    </>}>
      <NetBg glow={[50, 55]} />
      <NetGraph nodes={nodes} edges={edges} labelSize={46} />
    </FbGrade>
  );
};

// 5.09 «для вашей пары это никто не проверял@43–57, это просто повод посмотреть на неё со стороны@99–151.» — three friends from behind
// (cropped above a waistband print; BrandBlur as a safety net).
const NoCheck: React.FC = () => (
  <FbGrade look="dusk" id="g509" top={<>
    <AbsoluteFill style={{ background: "linear-gradient(0deg, rgba(4,8,14,.8) 0%, rgba(4,8,14,.35) 25%, rgba(0,0,0,0) 40%)" }} />
    <Stamp text="НАША АДАПТАЦИЯ" x={110} y={110} at={4} size={56} />
    <Caption text="НИКТО НЕ ПРОВЕРЯЛ" x={110} y={250} at={42} size={84} width={1300} />
    <Kicker text="ПРОСТО ПОВОД ПОСМОТРЕТЬ СО СТОРОНЫ" x={960} y={930} at={98} size={56} anchor="center" color={FB.ghost} />
  </>}>
    <Footage src="fb/c5_hug.mp4" scale={[1.42, 1.46]} pan={[[0, 205], [-20, 205]]} vignette={0}>
      <BrandBlur keys={[[0, 1200, 925, 400, 170, 0], [45, 1080, 915, 400, 170, 0], [90, 935, 960, 400, 190, 0], [135, 865, 810, 400, 170, 0], [178, 870, 800, 400, 170, 0]]} blur={24} />
    </Footage>
  </FbGrade>
);

// 5.10 Q3 «Третий@9. Сколько часов за последний месяц@59–81 вы провели вместе, вживую@143 или в долгом разговоре@171–182? Если меньше
// двух@214–223, галочка@242.» — a month bar fills a little and stops short of the coral «2 ч» line; tick.
const Q3: React.FC = () => (
  <FbGrade look="network" id="g510" top={<>
    <QHead n="3" title="ЧАСЫ ВМЕСТЕ" at={-6} />
    <Kicker text="ЗА ПОСЛЕДНИЙ МЕСЯЦ" x={110} y={300} at={58} size={56} color={FB.nodeGlow} />
    <Tag text="вживую" x={110} y={450} at={140} size={50} dot={FB.made} />
    <Tag text="или долгий разговор" x={110} y={550} at={168} size={50} dot={FB.made} />
    <HourBar x={110} y={760} w={1500} max={10} keys={[[60, 0], [215, 1.5]]} at={-10} showValue={false} limit={{ h: 2, label: "2 ч", at: 212 }} />
    <TickBox x={1500} y={460} at={214} tick={242} size={150} label="МЕНЬШЕ 2 Ч" />
  </>}>
    <NetBg glow={[40, 60]} />
  </FbGrade>
);

// 5.11 «лайки@3 не считаются@17, стикеры@44 тоже@58. И надо как-нибудь встретиться@88–118 тоже@136.» — phone in hands at dusk (screen
// not readable) + OUR icons, each struck coral.
const Likes: React.FC = () => (
  <FbGrade look="window" id="g511" top={<>
    <Caption text="НЕ СЧИТАЮТСЯ" x={110} y={120} at={16} size={84} width={1200} hl="НЕ" hlColor={FB.broken} />
    <Heart x={480} y={560} at={2} size={210} /><Strike x={350} y={550} w={260} at={18} thick={22} rot={-12} />
    <Sticker x={900} y={560} at={42} size={210} /><Strike x={770} y={550} w={260} at={58} thick={22} rot={-12} />
    <Bubble x={1450} y={560} at={86} text="Надо как-нибудь встретиться!" size={50} w={560} tail="right" />
    <Strike x={1170} y={560} w={570} at={130} thick={22} rot={-6} />
  </>}>
    <Footage src="fb/c5_phone_scroll.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} filter="blur(3px) brightness(0.8)" />
  </FbGrade>
);

// 5.12 Q4, SILHOUETTES 3/3 «Четвёртый@10. Вы уверены, что он назвал бы другом вас@76–102? Вспомните про ту половину@150, если не уверены,
// галочка@202.» — amber one-way arrow from «ВЫ» to the friend, a «?» over the friend, «≈ половина взаимны», tick.
const Q4: React.FC = () => (
  <FbGrade look="dusk" id="g512" top={<>
    <QHead n="4" title="ВЗАИМНОСТЬ" at={-6} />
    <Kicker text="ВЫ" x={560} y={470} at={20} size={60} anchor="center" color={FB.you} />
    <Kicker text="?" x={1360} y={420} at={76} size={150} anchor="center" color={FB.oneway} />
    <BigNumber n="≈ 1/2" label="дружб оказываются взаимными" x={960} y={250} at={148} size={110} labelSize={42} anchor="center" labelWidth={760} />
    <TickBox x={1720} y={830} at={180} tick={202} size={130} />
  </>}>
    <NetBg glow={[50, 70]} tint="#3A2A35" />
    <SilhouettePair at={-14} kind="oneway" ax={560} bx={1360} y={1000} h={460} edgeAt={36} />
  </FbGrade>
);

// 5.13 «Теперь считаем@5–19. Шкалу мы придумали сами@43–70, и её никто не проверял@98–111.» — notebook (other trim) + stamp.
const Scale: React.FC = () => (
  <FbGrade look="paper" id="g513" top={<>
    <LeftShade a={0.8} to={60} />
    <Caption text="ТЕПЕРЬ СЧИТАЕМ" x={110} y={150} at={4} size={88} width={1200} />
    <Stamp text="ШКАЛА НАША, НЕ ПРОВЕРЕНА" x={110} y={360} at={42} size={58} />
  </>}>
    <Footage src="fb/c5_notebook_b.mp4" scale={[1.06, 1.12]} pan={[[0, 0], [-30, 0]]} vignette={0} />
    <BrandBlur keys={[[0, 1846, 222, 240, 180, -18], [131, 1832, 222, 240, 180, -18]]} blur={22} />{/* laptop lid logo (editor pass, Dec 1 2026) */}
  </FbGrade>
);

// 5.14 «Ноль или одна галочка@6–33. У дружбы есть опоры@63–86, о которых говорят исследования@137.» — band 0–1 + a firm little triangle.
const Band01: React.FC = () => (
  <FbGrade look="network" id="g514" top={<>
    <Kicker text="САМОПРОВЕРКА · НЕ ПРОГНОЗ" x={110} y={110} at={-20} size={46} color={FB.broken} />
    <Bands x={110} y={260} rows={[{ ...BANDS[0], at: 4 }]} w={1100} />
    {SCALE_TAG}
  </>}>
    <NetBg glow={[70, 55]} />
    <NetGraph nodes={[{ x: 1450, y: 480, r: 14, color: FB.you, at: -10 }, { x: 1650, y: 520, r: 14, at: -8 }, { x: 1530, y: 700, at: -6 }, { x: 1330, y: 660, at: -4 }]}
      edges={[{ a: 0, b: 1, kind: "made", at: 2, width: 6 }, { a: 0, b: 2, kind: "mutual", at: 6, width: 4 }, { a: 1, b: 2, kind: "mutual", at: 10, width: 4 },
        { a: 0, b: 3, kind: "mutual", at: 14, width: 4 }, { a: 3, b: 2, kind: "mutual", at: 18, width: 4 }]} />{/* editor pass: content from frame 1 */}
  </FbGrade>
);

// 5.15 «Две@6. Просто повод написать первым@26–65.» — hands on a phone (warm; screen not readable) + band 2.
const Write: React.FC = () => (
  <FbGrade look="dusk" id="g515" top={<>
    <LeftShade a={0.75} to={75} />
    <Bands x={110} y={420} rows={[{ ...BANDS[1], at: 2 }]} w={1250} />
    {SCALE_TAG}
  </>}>
    <Footage src="fb/c5_phone_type.mp4" scale={[1.06, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} filter="blur(2px)" />
  </FbGrade>
);

// 5.16 «Три или четыре@5–25. Это не значит, что друг уйдёт@47–83. Это значит, что у дружбы сейчас мало опор@133–176: общих людей@191–211
// и общего времени@235–248.» — all three bands, 3–4 lit; «ДРУГ УЙДЁТ» struck; «МАЛО ОПОР: ОБЩИХ ЛЮДЕЙ · ОБЩЕГО ВРЕМЕНИ» → П2 flash.
const Band34: React.FC = () => (
  <FbGrade look="network" id="g516" top={<>
    <Kicker text="САМОПРОВЕРКА · НЕ ПРОГНОЗ" x={110} y={110} at={-20} size={46} color={FB.broken} />
    <Bands x={110} y={230} rows={[{ ...BANDS[0], at: -30 }, { ...BANDS[1], at: -30 }, { ...BANDS[2], at: 3 }]} active={2} activeAt={6} w={1080} />
    <Kicker text="ЭТО НЕ ЗНАЧИТ, ЧТО" x={1290} y={250} at={46} size={42} color={FB.nodeGlow} />
    <Caption text="ДРУГ УЙДЁТ" x={1290} y={335} at={56} size={76} width={560} />
    <Strike x={1280} y={377} w={490} at={84} thick={18} />
    <Kicker text="МАЛО ОПОР:" x={1290} y={520} at={160} size={52} color={FB.broken} />
    <Tag text="ОБЩИХ ЛЮДЕЙ" x={1290} y={650} at={190} size={46} dot={FB.made} />
    <Tag text="ОБЩЕГО ВРЕМЕНИ" x={1290} y={750} at={234} size={46} dot={FB.oneway} />
    {SCALE_TAG}
  </>}>
    <NetBg glow={[40, 50]} />
  </FbGrade>
);

export const SCENES: Record<string, React.FC> = {
  card: Card, intro: Intro, pause: Pause, q1: Q1, photos: Photos, firstYear: FirstYear, q2: Q2, q2b: Q2b, noCheck: NoCheck, q3: Q3, likes: Likes,
  q4: Q4, scale: Scale, band01: Band01, write: Write, band34: Band34,
};
