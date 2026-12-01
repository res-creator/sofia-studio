import { AbsoluteFill } from "remotion";
import { Footage } from "../../../lib/Footage";
import { NhGrade, Darken } from "../../../lib/nh/Grade";
import { Depth25 } from "../../../lib/nh/Depth25";
import { Inventory } from "../../../lib/nh/Icons";
import { YenRubTag } from "../../../lib/nh/Money";
import { Caption, Kicker, OutlineText, Tag } from "../../../lib/nh/Type";
import { NH } from "../../../lib/nh/theme";

// The film's motif row «КЛЮЧИ · ДЕНЬГИ · КОТ · МОГИЛА»: one chip per narrated word, carried across shots 0.01–0.04 (same place, same size).
export const ROW = { y: 170, size: 96, gap: 270, names: ["key", "ruble", "cat", "grave"] as const };
const Row: React.FC<{ at: number[] }> = ({ at }) => <Inventory y={ROW.y} at={at} size={ROW.size} gap={ROW.gap} names={[...ROW.names]} />;
const Top: React.FC = () => <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(6,6,8,.62) 0%, rgba(6,6,8,.25) 26%, rgba(0,0,0,0) 40%)" }} />;

// 0.01 «У вас есть ключи от квартиры, немного денег на счёте,» — keys on a wooden table in 2.5D (Depth25, real photo; brand text blurred).
// Chips land on the words: КЛЮЧИ «ключи» (f51), ДЕНЬГИ «денег» (f98).
export const Keys: React.FC = () => (
  <NhGrade look="home" id="g01" top={<><Top /><Row at={[51, 98, 999, 999]} /></>}>
    <Depth25 name="img/nh/c0_keys" push={0.09} slide={40} lift={-12} />
  </NhGrade>
);

// 0.02 «кот и» — a cat at a dark window (real). Chip КОТ on «кот» (film 4.64 → local 6).
export const Cat: React.FC = () => (
  <NhGrade look="home" id="g02" top={<><Top /><Row at={[-20, -20, 6, 999]} /></>}>
    <Footage src="nh/c0_cat_window.mp4" scale={[1.06, 1.1]} pan={[[0, 0], [-16, 0]]} vignette={0} />
  </NhGrade>
);

// 0.03 «место в семейной могиле.» — graves and stone lanterns under cedars (Koyasan, 2.5D; far, no readable names). Chip МОГИЛА (local 11).
export const Grave: React.FC = () => (
  <NhGrade look="temple" id="g03" top={<><Top /><Row at={[-20, -20, -20, 11]} /></>}>
    <Depth25 name="img/nh/c0_graves" push={0.08} slide={30} lift={-8} />
  </NhGrade>
);

// 0.05 «Кому всё достанется?» — apartment blocks at dusk, windows lighting up (real).
export const Who: React.FC = () => (
  <NhGrade look="dusk" id="g05" top={<>
    <Darken side="bottom" a={0.6} />
    <Caption text="КОМУ ВСЁ ДОСТАНЕТСЯ?" x={960} y={800} at={4} size={96} width={1700} anchor="center" hl="ДОСТАНЕТСЯ?" />
  </>}>
    <Footage src="nh/c0_blocks_dusk.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} />
  </NhGrade>
);

// 0.06 «В Японии на этот вопрос есть точный ответ, и цифра у него рекордная.» — Tokyo at sunset from above (real). ЯПОНИЯ on «Японии»
// (local 12), the caption on «цифра … рекордная» (local 105).
export const Tokyo: React.FC = () => (
  <NhGrade look="dusk" id="g06" top={<>
    <Darken side="bottom" a={0.55} />
    <Tag text="ЯПОНИЯ" x={140} y={150} at={10} size={56} dot={NH.jp} />
    <Caption text="ЦИФРА РЕКОРДНАЯ" x={140} y={840} at={102} size={96} width={1500} hl="РЕКОРДНАЯ" />
  </>}>
    <Footage src="nh/c0_tokyo.mp4" scale={[1.03, 1.1]} pan={[[0, 10], [-24, 0]]} vignette={0} />
  </NhGrade>
);

// 0.08 «Если пересчитать по курсу ЦБ на конец ноября 26 года, это почти 67 миллиардов рублей.» — Tokyo Station at night
// (real, Pixabay 20851, slowed 0.75; replaced an AI clip Dec 1 2026). The yen tag is there from frame 0; the ruble line slides in on «это почти 67» (local 160).
export const Rub: React.FC = () => (
  <NhGrade look="dusk" id="g08" top={<>
    <Darken side="left" a={0.7} />
    <Kicker text="ЕСЛИ ПЕРЕСЧИТАТЬ ПО КУРСУ ЦБ…" x={140} y={140} at={32} size={56} color={NH.rub} />
    <YenRubTag x={140} y={290} at={-12} yen="¥129 млрд" rub="≈ 67 млрд ₽" convertAt={158} kicker="по курсу ЦБ РФ" size={124} />
  </>}>
    <Footage src="nh/c0_station_night.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-24, 0]]} vignette={0} />
  </NhGrade>
);

// 0.10 «Но до казны долгий путь.» — an empty rainy road with street lamps at night (real, Pixabay 153978; replaced an AI clip Dec 1 2026).
export const Road: React.FC = () => (
  <NhGrade look="dusk" id="g10" top={<>
    <Darken side="bottom" a={0.6} />
    <Caption text="ДО КАЗНЫ ДОЛГИЙ ПУТЬ" x={960} y={820} at={18} size={92} width={1700} anchor="center" hl="ДОЛГИЙ ПУТЬ" />
  </>}>
    <Footage src="nh/c0_night_road.mp4" scale={[1.05, 1.12]} pan={[[0, 0], [0, -14]]} vignette={0} />
  </NhGrade>
);

// 0.12 «А сложнее всего, как ни странно, с котом.» — a white cat looks up at the window (real).
export const CatLook: React.FC = () => (
  <NhGrade look="home" id="g12" top={<>
    <Darken side="bottom" a={0.6} />
    <Caption text="СЛОЖНЕЕ ВСЕГО С КОТОМ" x={960} y={830} at={10} size={92} width={1700} anchor="center" hl="С КОТОМ" />
  </>}>
    <Footage src="nh/c0_cat_look.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [0, -12]]} vignette={0} />
  </NhGrade>
);

// 0.13 (no voice) title over apartment blocks at dusk → П2 flash into the ch.1 card.
export const Title: React.FC = () => (
  <NhGrade look="dusk" id="g13" top={<>
    <AbsoluteFill style={{ background: "rgba(6,6,10,.48)" }} />
    <OutlineText text="НАСЛЕДНИКОВ НЕТ." size={100} x={960} y={330} width={1760} start={-6} dur={8} stroke={5} glow={1} />
    <OutlineText text="КОМУ ДОСТАНУТСЯ" size={100} x={960} y={470} width={1760} start={-3} dur={8} stroke={5} glow={1} />
    <OutlineText text="КВАРТИРА И КОТ?" size={100} x={960} y={610} width={1760} start={0} dur={8} stroke={5} glow={1} color={NH.kin} />
  </>}>
    <Footage src="nh/c0_blocks_title.mp4" scale={[1.04, 1.1]} vignette={0} />
  </NhGrade>
);
