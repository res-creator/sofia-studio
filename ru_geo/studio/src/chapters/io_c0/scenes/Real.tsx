import { Footage } from "../../../lib/Footage";
import { IoGrade, Darken } from "../../../lib/io/Grade";
import { IconChip } from "../../../lib/io/Icons";
import { Caption, Kicker, Tag } from "../../../lib/io/Type";
import { IO } from "../../../lib/io/theme";

// 0.01 «Осенью двадцать пятого года некоторые американцы проснулись в кроватях,» — a sleeper in the dark (Pixabay 729, profile in shadow).
// «ОСЕНЬ 2025 · США» on «Осенью» (0.76 → 22); tag «УМНЫЕ КРОВАТИ» on «проснулись» (3.94 → 118). The clip ends on a 7:00 alarm clock (kept for c2).
export const Sleeper: React.FC = () => (
  <IoGrade look="night" id="g01" top={<>
    <Darken side="bottom" a={0.5} />
    <Kicker text="ОСЕНЬ 2025 · США" x={140} y={110} at={20} size={52} color={IO.net} />
    <Tag text="КРОВАТИ С ИНТЕРНЕТОМ" x={140} y={900} at={116} size={50} dot={IO.net} />
  </>}>
    <Footage src="io/c0_sleeper.mp4" scale={[1.06, 1.12]} pan={[[0, 0], [-24, 0]]} vignette={0} filter="brightness(1.35)" />
  </IoGrade>
);

// 0.03 «А сломалось всё в дата-центре, далеко от их спален.» — server racks with LEDs (Pixabay 377880). Caption on «сломалось» (14.02 → 14).
export const Servers: React.FC = () => (
  <IoGrade look="server" id="g03" top={<>
    <Darken side="bottom" a={0.6} />
    <Caption text="СЛОМАЛОСЬ В ДАТА-ЦЕНТРЕ" x={140} y={800} at={12} size={96} width={1650} hl="ДАТА-ЦЕНТРЕ" hlColor={IO.off} />
    <Tag text="ДАЛЕКО ОТ СПАЛЕН" x={140} y={960} at={52} size={46} dot={IO.off} />
  </>}>
    <Footage src="io/c0_servers.mp4" scale={[1.04, 1.12]} pan={[[0, 0], [-30, 0]]} vignette={0} filter="brightness(1.5) contrast(1.05)" />
  </IoGrade>
);

// 0.04 «Теперь представьте: интернет пропал во всей стране. Почему, неважно: авария, ошибка, стихия.» — a night city from above (Pixabay
// 336755, no legible signs). Kicker «МЫСЛЕННЫЙ ЭКСПЕРИМЕНТ» from frame 0; caption on «интернет» (19.22 → 49); three tags on the three words
// (22.96 → 161, 23.76 → 185, 24.52 → 208).
export const Country: React.FC = () => (
  <IoGrade look="night" id="g04" top={<>
    <Darken side="bottom" a={0.65} />
    <Kicker text="МЫСЛЕННЫЙ ЭКСПЕРИМЕНТ" x={140} y={110} at={-6} size={52} color={IO.net} />
    <Tag text="АВАРИЯ" x={140} y={250} at={159} size={46} dot={IO.off} />
    <Tag text="ОШИБКА" x={500} y={250} at={183} size={46} dot={IO.off} />
    <Tag text="СТИХИЯ" x={870} y={250} at={206} size={46} dot={IO.off} />
    <Caption text="ИНТЕРНЕТ ПРОПАЛ ВО ВСЕЙ СТРАНЕ" x={140} y={800} at={46} size={96} width={1650} hl="ВО ВСЕЙ СТРАНЕ" hlColor={IO.off} />
  </>}>
    <Footage src="io/c0_nightcity.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, -10]]} vignette={0} filter="brightness(1.15)" />
  </IoGrade>
);

// 0.06 «А всё, что идёт через интернет, молчит.» — network cables and port LEDs (Pixabay 14906). The wifi chip is struck on «молчит» (32.88 → 63).
export const Silent: React.FC = () => (
  <IoGrade look="server" id="g06" top={<>
    <Darken side="all" a={0.45} />
    <IconChip name="wifi" label="ИНТЕРНЕТ" x={960} y={440} at={-6} size={150} color={IO.net} gone={62} />
    <Caption text="ВСЁ ЧЕРЕЗ ИНТЕРНЕТ МОЛЧИТ" x={960} y={790} at={36} size={92} width={1700} anchor="center" hl="МОЛЧИТ" hlColor={IO.off} />
  </>}>
    <Footage src="io/c0_cables.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-24, 0]]} vignette={0} />
  </IoGrade>
);

// 0.08 «И это не фантастика: однажды в аэропортах посадочные талоны уже выписывали от руки.» — waiting hall in silhouette (Pixabay 10874,
// no signs, no faces). Kicker on «фантастика» (39.84 → 25); ticket+pen chip on «аэропортах» (41.48 → 74); caption on «талоны» (42.74 → 112).
export const Airport: React.FC = () => (
  <IoGrade look="day" id="g08" top={<>
    <Darken side="bottom" a={0.75} />
    <IconChip name="ticket" x={1640} y={480} at={72} size={120} color={IO.works} />
    <IconChip name="pen" x={1640} y={680} at={80} size={90} color={IO.works} />
    <Kicker text="ЭТО НЕ ФАНТАСТИКА" x={140} y={740} at={22} size={52} color={IO.works} />
    <Caption text="ПОСАДОЧНЫЕ ТАЛОНЫ — ОТ РУКИ" x={140} y={830} at={108} size={80} width={1700} hl="ОТ РУКИ" hlColor={IO.works} />
  </>}>
    <Footage src="io/c0_airport.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-30, 0]]} vignette={0} />
  </IoGrade>
);
