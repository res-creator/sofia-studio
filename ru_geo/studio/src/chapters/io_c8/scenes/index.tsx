import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { IoBg, IoGrade, Darken } from "../../../lib/io/Grade";
import { Wallet as WalletChip } from "../../../lib/io/Hud";
import { AskLink } from "../../../lib/io/Links";
import { NoNet, NotifyFlood, Phone } from "../../../lib/io/Phone";
import { BigNumber, Caption, IoChapterCard, Kicker, Tag } from "../../../lib/io/Type";
import { IO, clamp, ease } from "../../../lib/io/theme";
import { XRow, atOf } from "../../../lib/io/b/Kit";
import { SHOTS, FILM_FROM } from "../timeline";

const T = (id: string) => atOf(SHOTS, FILM_FROM, id);

// 8.00 card over our phone flooding with notifications (blurred). The HUD clock jumps to 24:00 and stays there to the end.
const Card: React.FC = () => <IoChapterCard number="8" title="24:00 · СЕТЬ ВЕРНУЛАСЬ" size={84}
  bg={<AbsoluteFill><IoBg glow={[60, 50]} /><Phone x={1260} y={560} h={820}><NotifyFlood at={-60} count={40} dur={60} /></Phone></AbsoluteFill>} />;

// 8.01 «Полночь. Телефон оживает и вибрирует без остановки. Сто сообщений сразу.» — SP20: our phone; it buzzes from «вибрирует» (583.90); the
// flood starts on «оживает» (583.30) and the badge rolls to 100 by «Сто» (585.64), where «100» lands big on the left.
const Flood: React.FC = () => {
  const t = T("8.01"); const f = useCurrentFrame();
  const a = t(583.3), b = t(585.6);
  const buzz = interpolate(f, [t(583.85), t(584.0), t(586.6), t(587.4)], [0, 1, 1, 0.3], clamp);
  return (
    <IoGrade look="ui" id="g801">
      <IoBg glow={[60, 50]} />
      <Phone x={1300} y={590} h={820} tilt={3} at={-12} buzz={buzz} glow={`${IO.net}55`}>{f < a + 2 && <NoNet at={-10} text="Нет подключения" />}<NotifyFlood at={a} count={100} dur={b - a} /></Phone>
      <Kicker text="ПОЛНОЧЬ" x={140} y={150} at={-12} size={64} color={IO.net} />
      <Caption text="СЕТЬ ВЕРНУЛАСЬ" x={140} y={250} at={t(582.85)} size={96} width={900} hl="ВЕРНУЛАСЬ" hlColor={IO.works} />
      <BigNumber n="100" x={140} y={470} at={b} size={220} label="сообщений сразу" labelSize={48} labelWidth={800} />
    </IoGrade>
  );
};

// 8.02 «Так что сломалось первым? Не телефон и не свет.» — lit windows at night (Pixabay 9400, other trim of 6.01). Caption from frame 0;
// phone ✓ on «телефон» (589.64) and light ✓ on «свет» (590.52).
const First: React.FC = () => {
  const t = T("8.02"); const a = [t(589.55), t(590.45)];
  return (
    <IoGrade look="night" id="g802" top={<>
      <Darken side="all" a={0.5} />
      <Caption text="ЧТО СЛОМАЛОСЬ ПЕРВЫМ?" x={140} y={130} at={-12} size={100} width={1300} hl="ПЕРВЫМ?" hlColor={IO.off} />
      <XRow y={640} at={a} names={["phone", "bulb"]} labels={["НЕ ТЕЛЕФОН", "НЕ СВЕТ"]} gap={560} size={140} colors={[IO.works, IO.works]} ok={a.map((x) => x + 6)} labelSize={46} />
    </>}>
      <Footage src="io/c6_windows.mp4" startFrom={150} scale={[1.08, 1.14]} pan={[[0, 0], [24, 0]]} vignette={0} />
    </IoGrade>
  );
};

// 8.03 «Первым ломается всё, что должно спросить разрешения у кого-то далеко. Терминал спрашивает банк. Такси спрашивает водителя. Кровать
// спрашивает облако.» — SP21 THE RULE: caption on «Первым» (591.20); three lines light up while «спросить разрешения у кого-то
// далеко» is said (591.5–592.5, packets run) and SNAP one by one at the end of each sentence (596.45 банк, 598.35 водителя, 600.15 облако). The third is the c0 bed → far-away line: the loop closes.
const Rule: React.FC = () => {
  const t = T("8.03"); const f = useCurrentFrame();
  const rows: { y: number; a: "terminal" | "taxi" | "bed"; b: "bank" | "person" | "cloud"; la: string; lb: string; at: number; br: number }[] = [
    { y: 400, a: "terminal", b: "bank", la: "ТЕРМИНАЛ", lb: "БАНК", at: t(591.5), br: t(596.45) },
    { y: 620, a: "taxi", b: "person", la: "ТАКСИ", lb: "ВОДИТЕЛЬ", at: t(592.0), br: t(598.35) },
    { y: 840, a: "bed", b: "cloud", la: "КРОВАТЬ", lb: "ОБЛАКО", at: t(592.5), br: t(600.15) },
  ];
  return (
    <IoGrade look="ui" id="g803">
      <IoBg glow={[50, 55]} />
      <Caption text="ПЕРВЫМ ЛОМАЕТСЯ ТО, ЧТО СПРАШИВАЕТ КОГО-ТО ДАЛЕКО" x={140} y={100} at={-12} size={70} width={1320} hl="СПРАШИВАЕТ" />
      <AbsoluteFill style={{ transform: `scale(${interpolate(f, [0, 288], [1, 1.03], clamp)})`, transformOrigin: "50% 65%" }}>
        {rows.map((r, i) => <AskLink key={i} from={[420, r.y]} to={[1420, r.y]} a={r.a} b={r.b} la={r.la} lb={r.lb} at={r.at - 6} breakAt={r.br} size={100} curve={-50} />)}
      </AbsoluteFill>
    </IoGrade>
  );
};

// 8.04 «А то, что ни у кого не спрашивает, просто работает: радио. Спутник. Наличные. Бумага.» — the broadcast tower (5.11 source, other trim),
// darkened; caption on «А» (600.90); the green row ticks on the four words (604.10, 604.80, 605.76, 606.70).
const JustWorks: React.FC = () => {
  const t = T("8.04"); const a = [t(604.0), t(604.7), t(605.65), t(606.6)];
  return (
    <IoGrade look="day" id="g804" top={<>
      <Darken side="all" a={0.6} />
      <Caption text="А ТО, ЧТО НИ У КОГО НЕ СПРАШИВАЕТ, ПРОСТО РАБОТАЕТ" x={140} y={110} at={t(600.85)} size={72} width={1300} hl="ПРОСТО РАБОТАЕТ" hlColor={IO.works} />
      <XRow y={660} at={a} names={["radio", "satellite", "cash", "paper"]} labels={["РАДИО", "СПУТНИК", "НАЛИЧНЫЕ", "БУМАГА"]} gap={400} size={130}
        colors={[IO.works, IO.works, IO.works, IO.works]} ok={a.map((x) => x + 6)} labelSize={44} />
    </>}>
      <Footage src="io/c5_tower.mp4" startFrom={120} scale={[1.1, 1.16]} pan={[[0, 0], [30, 0]]} vignette={0} />
    </IoGrade>
  );
};

// 8.05 «Экономисты Банка Испании после блэкаута предложили напоминать людям: держите дома немного наличных.» — cash slipped into an envelope
// (Pixabay 50621, blurred so no print is legible). Kicker from frame 0; caption on «Держите» (612.66).
const Envelope: React.FC = () => {
  const t = T("8.05");
  return (
    <IoGrade look="day" id="g805" top={<>
      <Darken side="bottom" a={0.72} />
      <Kicker text="ЭКОНОМИСТЫ БАНКА ИСПАНИИ" x={140} y={120} at={-12} size={56} color={IO.cash} />
      <Tag text="СОВЕТ ПОСЛЕ БЛЭКАУТА" x={140} y={240} at={t(609.9)} size={46} dot={IO.cash} />
      <Caption text="ДЕРЖИТЕ ДОМА НЕМНОГО НАЛИЧНЫХ" x={140} y={820} at={t(612.6)} size={92} width={1650} hl="НАЛИЧНЫХ" hlColor={IO.cash} />
    </>}>
      <Footage src="io/c8_envelope.mp4" scale={[1.06, 1.12]} pan={[[0, 0], [-24, 0]]} vignette={0} filter="blur(6px)" />
    </IoGrade>
  );
};

// 8.06 «Мы бы добавили бумажку с главными номерами.» — a hand writing in a notebook (Pixabay 34258, nothing legible). Caption from frame 0.
const Paper: React.FC = () => (
  <IoGrade look="day" id="g806" top={<>
    <Darken side="bottom" a={0.72} />
    <Caption text="+ БУМАЖКА С ГЛАВНЫМИ НОМЕРАМИ" x={140} y={820} at={-12} size={92} width={1650} hl="БУМАЖКА" hlColor={IO.works} />
  </>}>
    <Footage src="io/c8_write.mp4" scale={[1.06, 1.12]} pan={[[0, 0], [-20, 0]]} vignette={0} />
  </IoGrade>
);

// 8.07 «Попробуйте прямо сейчас вспомнить наизусть хоть один, кроме своего.» — a hand on an open notebook (Pixabay 43869). Kicker from frame 0;
// caption on «вспомнить» (619.02); tag on «кроме» (620.92).
const Recall: React.FC = () => {
  const t = T("8.07");
  return (
    <IoGrade look="day" id="g807" top={<>
      <Darken side="bottom" a={0.72} />
      <Kicker text="ПОПРОБУЙТЕ ПРЯМО СЕЙЧАС" x={140} y={120} at={-12} size={56} color={IO.net} />
      <Caption text="ВСПОМНИТЕ НАИЗУСТЬ ХОТЬ ОДИН НОМЕР" x={140} y={700} at={t(618.95)} size={88} width={1650} hl="НАИЗУСТЬ" />
      <Tag text="КРОМЕ СВОЕГО" x={140} y={960} at={t(620.85)} size={50} dot={IO.net} />
    </>}>
      <Footage src="io/c8_journal.mp4" scale={[1.06, 1.12]} pan={[[0, 0], [-20, 0]]} vignette={0} filter="blur(2px)" />
    </IoGrade>
  );
};

// 8.08 FINAL «Сколько наличных у вас в кошельке прямо сейчас? Напишите цифру в комментариях. Посмотрим, сколько из нас продержится до полуночи.»
// — the big wallet (c0 0.07 layout) from frame 0, glowing on «кошельке» (624.26, same beat as the HUD glow); the HUD reads 24:00. Question on
// «Сколько» (622.74), «НАПИШИТЕ ЦИФРУ…» on «Напишите» (626.00), «КТО ПРОДЕРЖИТСЯ ДО ПОЛУНОЧИ?» on «Посмотрим» (627.84). All three stay to the
// last frame (631.37); no flash.
const Final: React.FC = () => {
  const t = T("8.08"); const f = useCurrentFrame();
  const g0 = t(624.2);
  const glow = interpolate(f, [g0, g0 + 5, g0 + 40], [0.15, 1, 0.55], clamp) + 0.1 * Math.sin(f / 9) * (f > g0 + 40 ? 1 : 0);
  const s = interpolate(f, [0, 269], [2.3, 2.45], { ...clamp, easing: ease.inOut });
  return (
    <IoGrade look="ui" id="g808">
      <IoBg glow={[50, 48]} />
      <div style={{ position: "absolute", left: 1330, top: 360, transform: `scale(${s})`, transformOrigin: "100% 0" }}>
        <WalletChip x={0} y={0} glow={glow} />
      </div>
      <Caption text="СКОЛЬКО НАЛИЧНЫХ У ВАС В КОШЕЛЬКЕ?" x={140} y={100} at={t(622.7)} size={78} width={1320} hl="У ВАС" hlColor={IO.cash} />
      <Caption text="НАПИШИТЕ ЦИФРУ В КОММЕНТАРИЯХ" x={960} y={680} at={t(625.95)} size={72} width={1700} anchor="center" hl="ЦИФРУ" hlColor={IO.cash} />
      <Caption text="КТО ПРОДЕРЖИТСЯ ДО ПОЛУНОЧИ?" x={960} y={810} at={t(627.8)} size={80} width={1760} anchor="center" hl="ДО ПОЛУНОЧИ?" hlColor={IO.cash} />
    </IoGrade>
  );
};

export const SCENES: Record<string, React.FC> = {
  card: Card, flood: Flood, first: First, rule: Rule, justworks: JustWorks, envelope: Envelope, paper: Paper, recall: Recall, final: Final,
};
