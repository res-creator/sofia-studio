import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { BrandBlur } from "../../../lib/bt/BrandBlur";
import { OutlineText } from "../../../lib/OutlineText";
import { AsGrade, ScreenBg } from "../../../lib/as/Grade";
import { Notice } from "../../../lib/as/Chat";
import { TokenHex, TokenMeter } from "../../../lib/as/Meter";
import { Stamp } from "../../../lib/as/Money";
import { AsChapterCard, BigNumber, Caption, Kicker, Tag } from "../../../lib/as/Type";
import { AS, clamp, ease } from "../../../lib/as/theme";
import { FONT } from "../../../lib/theme";
import { ChinaMap, Chip, Darken, TokenSplit } from "../../../lib/as/a/Kit";

// Chapter 1 «ЗАРПЛАТА В ТОКЕНАХ». Frames are shot-local (event = word frame − shot start; see timeline.ts).

const LIT_BEFORE = [{ c: "shanghai", i: 0, at: -40 }, { c: "beijing", i: 0, at: -40 }] as const;

// 1.01 card over our own map world (blurred).
const Card: React.FC = () => <AsChapterCard number="1" title="Зарплата в токенах" size={100}
  tint="rgba(4,8,12,0.3)"
  bg={<><ScreenBg glow={[60, 45]} /><div style={{ position: "absolute", inset: 0, transform: "translate(-700px, -150px) scale(2)", filter: "brightness(1.8) drop-shadow(0 0 10px rgba(63,224,208,.9))" }}>
    <ChinaMap at={-30} hexes={[...LIT_BEFORE, { c: "hefei", i: 0, at: -40 }]} /></div></>} />;{/* editor pass (Dec 1 2026): map was barely visible under the card tint + blur */}

// 1.02 «Это шанхайский университет финансов и экономики.» — Shanghai river at night (real, no building captioned); the university
// goes on a tag, the city in outline.
const Bund: React.FC = () => (
  <AsGrade look="city" id="a102" top={<>
    <Darken side="bottom" a={0.6} />
    <Tag text="ШАНХАЙСКИЙ УНИВЕРСИТЕТ" sub="ФИНАНСОВ И ЭКОНОМИКИ" x={140} y={190} at={4} size={48} dot={AS.token} />
    <OutlineText text="ШАНХАЙ" size={170} x={140} y={860} width={1400} anchor="start" start={10} dur={10} stroke={6} glow={1} />
  </>}>
    <Footage src="as/c1_bund.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-24, 0]]} vignette={0}>
      {/* editor pass (Dec 1 2026): neon brand signs on the skyline (red insurer tower, «震旦», «HI») softened */}
      <BrandBlur keys={[[0, 510, 350, 100, 200, 0], [38, 536, 350, 100, 200, 0], [76, 562, 340, 100, 200, 0], [104, 580, 335, 100, 200, 0]]} blur={14} />
      <BrandBlur keys={[[0, 1690, 480, 150, 310, 0], [38, 1736, 500, 150, 310, 0], [76, 1786, 480, 150, 310, 0], [104, 1820, 475, 150, 310, 0]]} blur={14} />
      <BrandBlur keys={[[0, 1524, 390, 120, 80, 0], [38, 1566, 386, 120, 80, 0], [76, 1596, 380, 120, 80, 0], [104, 1616, 378, 120, 80, 0]]} blur={14} />
    </Footage>
  </AsGrade>
);

// 1.03 «Токены получают все студенты и преподаватели. Вход по студенческому.» — hands with a phone (screen unreadable) + our login card.
const Phone: React.FC = () => (
  <AsGrade look="night" id="a103" top={<>
    <Caption text="ТОКЕНЫ ПОЛУЧАЮТ ВСЕ" x={140} y={130} at={6} size={84} width={1500} hl="ВСЕ" />
    <Kicker text="СТУДЕНТЫ И ПРЕПОДАВАТЕЛИ" x={140} y={240} at={40} size={66} color={AS.token} />
    <Notice x={940} y={640} at={88} title="ВХОД" body="по студенческому" time="08:00" w={840} />
  </>}>
    <Footage src="as/c1_phone.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0}><Darken side="right" a={0.5} /></Footage>
  </AsGrade>
);

// 1.04 «Для вуза они теперь как книги в библиотеке, положены каждому.» — library shelves (real); token hexes drop onto the shelves like books.
const SHELF: [number, number][] = [[1240, 330], [1400, 300], [1560, 270], [1720, 240], [1240, 520], [1400, 510], [1560, 500], [1720, 490], [1240, 700], [1400, 710], [1560, 720], [1720, 730]];
const Shelves: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AsGrade look="campus" id="a104" top={<>
      <Darken side="left" a={0.55} />
      <Kicker text="КАК КНИГИ В БИБЛИОТЕКЕ" x={140} y={150} at={40} size={66} />
      <Caption text="ПОЛОЖЕНЫ КАЖДОМУ" x={140} y={820} at={88} size={96} width={1300} hl="КАЖДОМУ" />
    </>}>
      <Footage src="as/c1_shelves.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0}>
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          {SHELF.map(([x, y], i) => {
            const t0 = 30 + i * 3; const d = interpolate(f, [t0, t0 + 10], [-260, 0], { ...clamp, easing: ease.in }); const o = interpolate(f, [t0, t0 + 3], [0, 1], clamp);
            return <g key={i} transform={`translate(0,${d})`}><TokenHex x={x} y={y} r={44} opacity={o} glow={0.8} /></g>;
          })}
        </svg>
      </Footage>
    </AsGrade>
  );
};

// 1.05 «Кто платит? Часть токенов университету подарила большая китайская интернет-компания,» — server lights (real, no brand plates).
const Servers: React.FC = () => (
  <AsGrade look="night" id="a105" top={<>
    <Caption text="КТО ПЛАТИТ?" x={960} y={420} at={0} size={130} width={1700} anchor="center" out={56} />
    <Caption text="ПОДАРОК" x={140} y={330} at={84} size={130} width={1200} hl="ПОДАРОК" hlColor={AS.rub} />
    <Kicker text="ЧАСТЬ ТОКЕНОВ ОТ КОМПАНИИ" x={140} y={490} at={94} size={66} />
    <Chip text="БОЛЬШАЯ КИТАЙСКАЯ ИНТЕРНЕТ-КОМПАНИЯ" x={140} y={700} at={112} size={48} icon="gift" color={AS.rub} />
  </>}>
    {/* editor pass (Dec 1 2026): the old server clip was near-black with a vendor sticker; a lit network rack instead (Pixabay 14900) */}
    <Footage src="as/c1_servers2.mp4" scale={[1.06, 1.14]} pan={[[0, 0], [-30, 0]]} vignette={0} filter="saturate(0.85)"><Darken side="left" a={0.55} /></Footage>
  </AsGrade>
);

// 1.06 «а вычислительный кластер вуз строил вместе с оператором связи.» — 2D: our plain rack blocks assemble into a cluster, LEDs blink;
// two chips, no names (ВУЗ + ОПЕРАТОР СВЯЗИ).
const Racks: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AsGrade look="screen" id="a106" top={<>
      <Kicker text="ВЫЧИСЛИТЕЛЬНЫЙ КЛАСТЕР" x={140} y={130} at={-6} size={70} />
      <Chip text="ВУЗ" x={140} y={860} at={36} size={56} icon="hex" />
      <Chip text="+ ОПЕРАТОР СВЯЗИ" x={420} y={860} at={74} size={56} icon="antenna" color={AS.token} />
    </>}>
      <ScreenBg glow={[60, 50]} />
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, transform: `scale(${interpolate(f, [0, 118], [1, 1.05], clamp)})`, transformOrigin: "60% 50%" }}>
        {Array.from({ length: 6 }, (_, i) => {
          const x = 560 + i * 200; const t0 = -20 + i * 6 + (i >= 3 ? 50 : 0);
          const k = interpolate(f, [t0, t0 + 10], [0, 1], { ...clamp, easing: ease.back });
          return <g key={i} transform={`translate(${x},${300 + (1 - k) * 120})`} opacity={Math.min(1, k * 2)}>
            <rect width={170} height={480} rx={12} fill="#0E1A22" stroke={i >= 3 ? AS.token : "rgba(255,255,255,.35)"} strokeWidth={3} />
            {Array.from({ length: 9 }, (_, j) => <g key={j}>
              <rect x={14} y={18 + j * 50} width={142} height={38} rx={5} fill="#15242E" />
              <circle cx={34} cy={37 + j * 50} r={6} fill={(Math.floor(f / 4) + i * 3 + j * 7) % 5 === 0 ? AS.burnHot : AS.token} opacity={0.5 + 0.5 * (((f + i * 5 + j * 3) % 9) / 9)} />
              <rect x={56} y={33 + j * 50} width={80} height={8} rx={4} fill="rgba(255,255,255,.12)" />
            </g>)}
          </g>;
        })}
      </svg>
    </AsGrade>
  );
};

/** A thin teal thread of tokens running from the bottom edge into the scene (habit that follows a person). */
const Thread: React.FC<{ pts: [number, number][]; at: number; dur: number; n?: number }> = ({ pts, at, dur, n = 16 }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + dur], [0, 1], { ...clamp, easing: ease.out });
  const at_ = (t: number) => { const s = t * (pts.length - 1); const i = Math.min(pts.length - 2, Math.floor(s)); const u = s - i; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u]; };
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      {Array.from({ length: n }, (_, i) => {
        const t = i / (n - 1); if (t > p) return null; const [x, y] = at_(t); const r = 30 - t * 18;
        return <TokenHex key={i} x={x} y={y + Math.sin(f / 8 + i) * 4} r={r} glow={0.7} opacity={0.4 + 0.6 * (1 - t)} />;
      })}
    </svg>
  );
};

// 1.07 «Подарок понятный. Кто привык к нейросети студентом,» — someone walks away (back) + the token thread follows.
const Walk: React.FC = () => (
  <AsGrade look="campus" id="a107" top={<>
    <Darken side="bottom" a={0.55} />
    <Kicker text="ПОДАРОК ПОНЯТНЫЙ" x={140} y={140} at={2} size={66} color={AS.rub} />
    <Thread pts={[[960, 1100], [930, 900], [960, 700], [950, 520]]} at={8} dur={70} />
    <Caption text="ПРИВЫК СТУДЕНТОМ…" x={140} y={850} at={64} size={84} width={1500} hl="СТУДЕНТОМ" />
  </>}>
    <Footage src="as/c1_walk.mp4" scale={[1.04, 1.12]} vignette={0} />
  </AsGrade>
);

// 1.08 «может остаться с ней и потом.» — hands at a desk later on (real); the thread is still there.
const Desk: React.FC = () => (
  <AsGrade look="paper" id="a108" top={<>
    <Darken side="bottom" a={0.65} />
    <Thread pts={[[200, 1100], [520, 860], [900, 760], [1240, 620]]} at={-40} dur={50} />
    <Caption text="…ОСТАНЕТСЯ С НЕЙ И ПОТОМ" x={140} y={850} at={2} size={84} width={1640} hl="И ПОТОМ" />
  </>}>
    <Footage src="as/c1_desk.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0}>
      <BrandBlur keys={[[0, 130, 1010, 420, 220, -8], [81, 130, 1010, 420, 220, -8]]} blur={16} />{/* book-cover Latin title */}
    </Footage>
  </AsGrade>
);

// 1.09 SP5 «Токеном называют кусочек текста, которым нейросеть читает и пишет. На одно русское слово … почти два токена, у разных
// моделей по-разному.» — over typing hands (real, darkened) the word «стипендия» splits into token chunks; ≈ 1,9 (our measurement).
const Split: React.FC = () => {
  const f = useCurrentFrame();
  const up = interpolate(f, [180, 200], [0, -150], { ...clamp, easing: ease.inOut });
  return (
    <AsGrade look="night" id="a109" top={<>
      <Kicker text="ТОКЕН = КУСОЧЕК ТЕКСТА" x={960} y={110} at={30} size={70} anchor="center" color={AS.token} out={172} />
      <AbsoluteFill style={{ transform: `translateY(${up}px)` }}>
        <TokenSplit chunks={["сти", "пен", "дия"]} x={960} y={440} at={-10} splitAt={32} size={190} />
      </AbsoluteFill>
      <BigNumber n="≈ 1,9" label="токена на русское слово (наш замер)" x={960} y={600} at={203} size={170} anchor="center" labelSize={48} labelWidth={1400} />
      <Tag text="У РАЗНЫХ МОДЕЛЕЙ ПО-РАЗНОМУ" x={960} y={960} at={249} size={44} anchor="center" dot={AS.token} />
    </>}>
      <Footage src="as/c1_keys.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0}><Darken a={0.74} /></Footage>
    </AsGrade>
  );
};

// 1.10 SP4 «Шанхай не первый. Цинхуа, один из главных университетов Китая, с сентября выдаёт» — our map of eastern China.
const MapA: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AsGrade look="screen" id="a110" top={<>
      <Kicker text="ШАНХАЙ НЕ ПЕРВЫЙ" x={140} y={140} at={8} size={70} />
      <Kicker text="ЦИНХУА" x={140} y={480} at={56} size={84} color={AS.token} />
      <Kicker text="ОДИН ИЗ ГЛАВНЫХ" x={140} y={590} at={84} size={50} />
      <Kicker text="ВУЗОВ КИТАЯ" x={140} y={656} at={90} size={50} />
    </>}>
      <ScreenBg glow={[62, 45]} />
      <AbsoluteFill style={{ transform: `scale(${interpolate(f, [0, 170], [1, 1.05], clamp)})`, transformOrigin: "62% 40%" }}>
        <ChinaMap at={-8} hexes={[{ c: "shanghai", i: 0, at: 0 }, { c: "beijing", i: 0, at: 57 }]} labels={[{ c: "shanghai", at: 2 }, { c: "beijing", at: 57 }]} />
      </AbsoluteFill>
    </AsGrade>
  );
};

/** Our own voucher card (no university crest): paper, perforated edge, «1 000 ¥». */
const Voucher: React.FC<{ x: number; y: number; at: number }> = ({ x, y, at }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 12], [0, 1], { ...clamp, easing: ease.back });
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 820, height: 380, opacity: Math.min(1, k * 2), transform: `translateY(${(1 - k) * 80}px) rotate(${-4 + 2 * k}deg)`,
      background: `linear-gradient(160deg, ${AS.paper}, ${AS.paperShade})`, borderRadius: 22, boxShadow: "0 40px 80px rgba(0,0,0,.6)", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 150, background: AS.token, opacity: 0.9 }} />
      <svg width={150} height={380} style={{ position: "absolute", left: 0, top: 0 }}><TokenHex x={75} y={190} r={46} color="#05252A" glow={0} /></svg>
      <div style={{ position: "absolute", left: 150, top: 0, bottom: 0, width: 0, borderLeft: "6px dashed rgba(0,0,0,.25)" }} />
      <div style={{ position: "absolute", left: 200, top: 50, fontFamily: FONT.head, fontWeight: 900, fontSize: 48, color: AS.inkDim, letterSpacing: 8 }}>ВАУЧЕР</div>
      <div style={{ position: "absolute", left: 196, top: 120, fontFamily: FONT.head, fontWeight: 900, fontSize: 124, color: AS.ink, letterSpacing: -2, whiteSpace: "nowrap" }}>1 000 ¥</div>
      <div style={{ position: "absolute", left: 200, top: 290, fontFamily: FONT.head, fontWeight: 800, fontSize: 40, color: AS.inkDim }}>на нейросеть</div>
    </div>
  );
};
// 1.11 «ваучеры на тысячу юаней. Это около 12 тысяч рублей.» — Beijing at dusk (real) + our voucher card; ≈ 12 000 ₽ on «12 тысяч».
const VoucherShot: React.FC = () => (
  <AsGrade look="city" id="a111" top={<>
    <Darken side="left" a={0.55} />
    <Kicker text="С СЕНТЯБРЯ · ЦИНХУА" x={140} y={140} at={2} size={66} />
    <Voucher x={140} y={290} at={6} />
    <BigNumber n="≈ 12 000 ₽" label="около двенадцати тысяч рублей" x={1000} y={720} at={80} size={140} labelSize={44} labelWidth={800} />
  </>}>
    <Footage src="as/c1_beijing.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-24, 0]]} vignette={0} />
  </AsGrade>
);

// 1.12 «Университет Тунцзи даёт до ста миллионов токенов в неделю.» — map: second Shanghai hex + a small weekly meter.
const Tongji: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AsGrade look="screen" id="a112" top={<>
      <Kicker text="ТУНЦЗИ · ШАНХАЙ" x={140} y={140} at={4} size={70} color={AS.token} />
      <TokenMeter x={140} y={640} w={1000} h={90} at={48} keys={[[54, 0], [80, 1]]} prefix="до " label="в неделю" countSize={96} />
    </>}>
      <ScreenBg glow={[62, 45]} />
      <AbsoluteFill style={{ transform: `scale(${interpolate(f, [0, 106], [1.05, 1.1], clamp)})`, transformOrigin: "66% 50%" }}>
        <ChinaMap at={-30} dim={0.85} hexes={[...LIT_BEFORE, { c: "shanghai", i: 1, at: 6 }]} labels={[{ c: "shanghai", at: -20 }, { c: "beijing", at: -20 }]} />
      </AbsoluteFill>
    </AsGrade>
  );
};

// 1.13 «А университет науки и технологий Китая в городе Хэфэй даёт каждому студенту и преподавателю 100 миллионов в день.» — a
// Chinese city at night (real, generic) + tag ХЭФЭЙ; the meter fills to 100 000 000 «в день».
const Hefei: React.FC = () => (
  <AsGrade look="city" id="a113" top={<>
    <Darken side="bottom" a={0.7} />
    <Tag text="УНИВЕРСИТЕТ НАУКИ" sub="И ТЕХНОЛОГИЙ КИТАЯ" x={140} y={190} at={20} size={48} dot={AS.token} />
    <OutlineText text="ХЭФЭЙ" size={150} x={1780} y={210} width={900} anchor="end" start={108} dur={10} stroke={6} glow={1} />
    <Caption text="КАЖДОМУ" x={140} y={480} at={136} size={84} width={900} hl="КАЖДОМУ" />
    <TokenMeter x={140} y={640} w={1400} h={100} at={170} keys={[[180, 0], [204, 1]]} label="токенов" countSize={110} />
    <Stamp text="В ДЕНЬ" x={1500} y={600} at={220} size={90} color={AS.rub} />
  </>}>
    <Footage src="as/c1_hefei.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-24, 0]]} vignette={0} />
  </AsGrade>
);

// 1.14 «В этом году так сделали как минимум 8 китайских вузов.» — all 8 hexes light (SUFE, Тунцзи, ECNU · Цинхуа, Пекинский, BUPT · USTC
// · Хунаньский), ≥ 8 on «8».
const Map8: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AsGrade look="screen" id="a114" top={<>
      <BigNumber n="≥ 8" label="вузов Китая в 2026 году" x={140} y={380} at={66} size={190} labelSize={50} labelWidth={780} />
    </>}>
      <ScreenBg glow={[62, 45]} />
      <AbsoluteFill style={{ transform: `scale(${interpolate(f, [0, 135], [1.02, 1.07], clamp)})`, transformOrigin: "62% 45%" }}>
        <ChinaMap at={-30} hexes={[...LIT_BEFORE, { c: "shanghai", i: 1, at: -40 }, { c: "hefei", i: 0, at: -40 },
          { c: "beijing", i: 1, at: 14 }, { c: "beijing", i: 2, at: 26 }, { c: "shanghai", i: 2, at: 38 }, { c: "changsha", i: 0, at: 50 }]}
          labels={[{ c: "shanghai", at: -20 }, { c: "beijing", at: -20 }, { c: "hefei", at: -20, side: "l" }, { c: "changsha", at: 50 }]} />
      </AbsoluteFill>
    </AsGrade>
  );
};

// 1.15 «Калифорния» — palms against the sky (real, fast plan).
const Palms: React.FC = () => (
  <AsGrade look="campus" id="a115" top={<Tag text="КАЛИФОРНИЯ" x={140} y={180} at={0} size={56} dot={AS.token} />}>
    <Footage src="as/c1_palms.mp4" scale={[1.06, 1.1]} vignette={0} />
  </AsGrade>
);

// 1.16 «и Эстония тоже открыли студентам и школьникам чат-ботов,» — Tallinn roofs from above (real).
const Tallinn: React.FC = () => (
  <AsGrade look="campus" id="a116" top={<>
    <Darken side="bottom" a={0.6} />
    <Tag text="ЭСТОНИЯ" x={140} y={180} at={0} size={56} dot={AS.token} />
    <Caption text="ЧАТ-БОТЫ СТУДЕНТАМ И ШКОЛЬНИКАМ" x={140} y={820} at={48} size={80} width={1640} hl="ЧАТ-БОТЫ" />
  </>}>
    <Footage src="as/c1_tallinn.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} />
  </AsGrade>
);

// 1.17 «но здесь нейросеть выдают почти как стипендию. Каждому по норме.» — a crowd from above (real); our small notices pop over people.
const DOTS: [number, number][] = [[300, 340], [640, 330], [980, 350], [1340, 330], [1660, 360], [420, 540], [800, 590], [1180, 540], [1540, 600], [280, 760], [700, 790], [1360, 780]];
const Crowd: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AsGrade look="campus" id="a117" top={<>
      <Kicker text="ПОЧТИ КАК СТИПЕНДИЯ" x={960} y={90} at={58} size={70} anchor="center" color={AS.rub} />
      <Caption text="КАЖДОМУ · ПО НОРМЕ" x={960} y={900} at={94} size={100} width={1700} anchor="center" hl="ПО НОРМЕ" />
    </>}>
      <Footage src="as/c1_crowd.mp4" scale={[1.04, 1.1]} vignette={0}>
        <Darken a={0.45} />
        {DOTS.map(([x, y], i) => {
          const t = 6 + i * 6; const k = interpolate(f, [t, t + 8], [0, 1], { ...clamp, easing: ease.back }); const o = interpolate(f, [t, t + 3], [0, 1], clamp);
          return <div key={i} style={{ position: "absolute", left: x, top: y, opacity: o, transform: `translate(-50%,-100%) scale(${k})`, transformOrigin: "50% 100%",
            display: "flex", alignItems: "center", gap: 10, background: "rgba(10,18,24,.9)", border: `2px solid ${AS.token}`, borderRadius: 18, padding: "8px 16px 8px 10px" }}>
            <svg width={44} height={44}><TokenHex x={22} y={22} r={18} glow={0} /></svg>
            <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 38, color: AS.token }}>+ норма</div>
          </div>;
        })}
      </Footage>
    </AsGrade>
  );
};

// 1.18 «Только сколько это? 100 миллионов.» — the full meter, 100 000 000 + a giant «?» → П2 flash.
const HowMuch: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AsGrade look="screen" id="a118" top={<>
      <Kicker text="СКОЛЬКО ЭТО?" x={140} y={150} at={6} size={80} />
    </>}>
      <ScreenBg glow={[45, 55]} />
      <AbsoluteFill style={{ transform: `scale(${interpolate(f, [0, 146], [1, 1.06], clamp)})` }}>
        <TokenMeter x={140} y={420} w={1300} at={-12} keys={[[0, 1]]} label="токенов" countSize={130} />
        <OutlineText text="?" size={520} x={1640} y={560} width={500} start={50} dur={10} stroke={10} glow={1} color={AS.token} />
      </AbsoluteFill>
    </AsGrade>
  );
};

export const SCENES: Record<string, React.FC> = {
  card: Card, bund: Bund, phone: Phone, shelves: Shelves, servers: Servers, racks: Racks, walk: Walk, desk: Desk, split: Split, map: MapA,
  voucher: VoucherShot, tongji: Tongji, hefei: Hefei, map8: Map8, palms: Palms, tallinn: Tallinn, crowd: Crowd, howmuch: HowMuch,
};
