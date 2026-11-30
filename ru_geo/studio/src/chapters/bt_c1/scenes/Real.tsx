import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { OutlineText } from "../../../lib/OutlineText";
import { Word3D } from "../../../lib/Word3D";
import { CardA } from "../../../lib/bt/a/CardA";
import { BtGrade } from "../../../lib/bt/Grade";
import { BigNumber, ClockPlate, Kicker, Tag } from "../../../lib/bt/Type";
import { Thermometer } from "../../../lib/bt/Objects";
import { InvoiceCard } from "../../../lib/bt/Invoice";
import { Wisps2D } from "../../../lib/bt/a/Puffs";
import { RemainBars } from "../../../lib/bt/a/Graphics";
import { BT, C, clamp, ease } from "../../../lib/bt/theme";

const at = (s: number, s0: number) => Math.round((s - s0) * 30);

// 1.01 chapter card over the blurred street-level feet (the chapter's world: people breathing in a city).
export const Card: React.FC = () => <CardA number="1" title="Выдох человечества" bg={<Footage src="bt/c1_walkers.mp4" startFrom={60} vignette={0} />} />;

// 1.03 «Но вы делаете так около 20 000 раз в сутки,» — a busy promenade (real); the counter rolls up to 20 000 on «20 тысяч».
export const Count: React.FC = () => {
  const S0 = 65.98;
  return (
    <BtGrade look="air" id="g103" top={<ClockPlate from="≈ 00 000" to="≈ 20 000" at={2} roll={[at(67.4, S0), at(68.6, S0)]} x={960} y={420} size={150} caption="выдохов в сутки" />}>
      <Footage src="bt/c1_street.mp4" scale={[1.06, 1.12]} pan={[[0, 0], [-30, 0]]} vignette={0} filter="brightness(0.85)">
        <Wisps2D points={[[420, 760], [980, 720], [1500, 770]]} rate={0.35} size={120} opacity={0.22} seed="c13" />
      </Footage>
    </BtGrade>
  );
};

// 1.04 «даже во сне.» — a sleeper in the dark (real); slow warm wisps leave his face.
export const Sleep: React.FC = () => (
  <BtGrade look="air" id="g104" top={<Kicker text="ДАЖЕ ВО СНЕ" x={1810} y={880} at={4} size={64} anchor="right" />}>
    <Footage src="bt/c1_sleep.mp4" scale={[1.08, 1.12]} vignette={0} filter="brightness(1.25)">
      <Wisps2D points={[[300, 360]]} rate={0.8} dir={[140, -190]} size={170} opacity={0.5} seed="s14" />
    </Footage>
  </BtGrade>
);

// 1.05 «Как сложить это для всего человечества?» — a huge crossing from above (real); few large soft wisps rise from it.
export const Mankind: React.FC = () => (
  <BtGrade look="air" id="g105" top={<OutlineText text="ВСЁ ЧЕЛОВЕЧЕСТВО?" size={130} x={960} y={190} width={1700} start={8} dur={10} stroke={6} glow={1} />}>
    <Footage src="bt/c1_crowd.mp4" scale={[1.04, 1.12]} vignette={0}>
      <Wisps2D points={[[520, 820], [900, 760], [1300, 840], [1650, 780], [700, 950]]} rate={0.35} size={190} opacity={0.34} seed="m15" />
    </Footage>
  </BtGrade>
);

// 1.06 «Учёные взяли тысячи настоящих измерений.» — racks of sample tubes, a gloved hand (real).
export const Lab: React.FC = () => (
  <BtGrade look="air" id="g106" top={<Kicker text="ТЫСЯЧИ ИЗМЕРЕНИЙ" x={110} y={880} at={at(74.6, 73.5)} size={64} />}>
    <Footage src="bt/c1_lab.mp4" scale={[1.06, 1.12]} pan={[[20, 0], [-20, 0]]} vignette={0} />
  </BtGrade>
);

// 1.07 «От младенцев до стариков.» — an incubator (no face), then old hands (real).
export const Ages: React.FC = () => (
  <BtGrade look="air" id="g107">
    <Sequence durationInFrames={33}>
      <Footage src="bt/c1_baby.mp4" scale={[1.08, 1.14]} vignette={0} />
      <AbsoluteFill><Kicker text="ОТ МЛАДЕНЦЕВ" x={110} y={880} at={0} size={72} /></AbsoluteFill>
    </Sequence>
    <Sequence from={33}>
      <Footage src="bt/c1_oldhands.mp4" scale={[1.08, 1.14]} vignette={0} />
      <AbsoluteFill><Kicker text="…ДО СТАРИКОВ" x={110} y={880} at={0} size={72} /></AbsoluteFill>
    </Sequence>
  </BtGrade>
);

// 1.08 «Добровольцы пили воду с безопасными метками, редкими атомами кислорода и водорода.» — water poured into a glass (real); on
// «метками» glowing tagged atoms appear inside the water: orange = кислород-18, teal = водород-2.
const Atoms: React.FC<{ s0: number }> = ({ s0 }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at(81.0, s0), at(81.0, s0) + 12], [0, 1], { ...clamp, easing: ease.out });
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
      {Array.from({ length: 12 }, (_, i) => {
        const teal = i % 2 === 0, x = 905 + ((i * 53) % 150) + Math.sin(f / 14 + i) * 8, y = 700 + ((i * 37) % 130) + Math.cos(f / 17 + i * 2) * 8;
        const col = teal ? BT.breathTint : BT.fossil;
        return <circle key={i} cx={x} cy={y} r={11 * k} fill={col} opacity={k} style={{ filter: `drop-shadow(0 0 10px ${col})` }} />;
      })}
    </svg>
  );
};
export const Water: React.FC = () => {
  const S0 = 78.7;
  return (
    <BtGrade look="air" id="g108" top={<>
      <Kicker text="ВОДА С МЕТКАМИ" x={110} y={110} at={at(79.9, S0)} size={58} />
      <Tag text="КИСЛОРОД-18" x={1340} y={560} at={at(82.8, S0)} size={46} dot={BT.fossil} />
      <Tag text="ВОДОРОД-2" x={1340} y={680} at={at(83.7, S0)} size={46} dot={BT.breathTint} />
    </>}>
      <Footage src="bt/c1_water.mp4" scale={[1.04, 1.04]} vignette={0}>
        <Atoms s0={S0} />
      </Footage>
    </BtGrade>
  );
};

// 1.10 «По разнице за пару недель видно, сколько газа человек выдохнул.» — a lab flask (real, darkened); two bars of «what is left»
// fall over two weeks, the orange one faster; the gap = «выдохнутый CO2» on «выдохнул».
export const Difference: React.FC = () => {
  const S0 = 90.0;
  return (
    <BtGrade look="data" id="g110" top={<>
      <Kicker text="ЗА ПАРУ НЕДЕЛЬ" x={110} y={110} at={at(91.1, S0)} size={58} />
      <RemainBars x={300} y={330} at={6} gapAt={at(92.9, S0)} h={460} />
    </>}>
      <Footage src="bt/c1_flask.mp4" scale={[1.06, 1.1]} vignette={0} filter="brightness(0.45) saturate(0.8) blur(2px)" />
    </BtGrade>
  );
};

// 1.12 «…уже два миллиарда. Мы стали больше дышать?» — the promenade again (other trim); 2,05 млрд т lands on «два».
export const TwoBillion: React.FC = () => {
  const S0 = 101.95;
  return (
    <BtGrade look="air" id="g112" top={<>
      <BigNumber n="≈ 2,05 млрд т" label="выдох человечества за год, 2015" x={110} y={110} at={at(102.3, S0)} size={150} labelSize={40} labelWidth={1000} />
      <Kicker text="МЫ СТАЛИ БОЛЬШЕ ДЫШАТЬ?" x={110} y={880} at={at(103.9, S0)} size={64} color={C.lime} />
    </>}>
      <Footage src="bt/c1_street2.mp4" scale={[1.08, 1.14]} pan={[[0, 0], [30, 0]]} vignette={0} filter="brightness(0.85)" />
    </BtGrade>
  );
};

// 1.14 «Больше 60 % роста дало другое: нас просто стало больше.» — newborns in incubators (real, no faces); «> 60 %» on «60».
export const MoreOfUs: React.FC = () => {
  const S0 = 109.3;
  return (
    <BtGrade look="air" id="g114" top={<>
      <BigNumber n="> 60 %" label="роста выдоха дал рост населения" x={110} y={110} at={at(109.9, S0)} size={160} labelSize={42} labelWidth={1000} />
      <Kicker text="НАС ПРОСТО СТАЛО БОЛЬШЕ" x={110} y={880} at={at(112.5, S0)} size={64} />
    </>}>
      <Footage src="bt/c1_baby2.mp4" scale={[1.06, 1.14]} pan={[[0, 0], [-30, 0]]} vignette={0} />
    </BtGrade>
  );
};

// 1.15 «А теперь представьте, что выдох человечества стал отдельной страной.» — chimneys against a low sun (real); a 3D word
// «СТРАНА ВЫДОХА» stands in the sky.
export const Country: React.FC = () => (
  <BtGrade look="fossil" id="g115">
    <Footage src="bt/c1_chimney.mp4" scale={[1.05, 1.12]} pan={[[0, 0], [-20, 0]]} vignette={0}>
      <Word3D text="СТРАНА ВЫДОХА" x={960} y={250} size={140} start={at(116.3, 114.6)} revealDur={12} depth={0.06} shadow={{ dx: 0, dy: 18, blur: 22, opacity: 0.5 }} />
    </Footage>
  </BtGrade>
);

// 1.17 «По тоннам, но не по градусам. К этому мы вернёмся.» — the big crossing again (other trim); breath wisps rise, a thermometer
// stands in the frame and does not move.
export const NotDegrees: React.FC = () => {
  const f = useCurrentFrame(), S0 = 129.4;
  return (
    <BtGrade look="air" id="g117" top={<>
      <Kicker text="ПО ТОННАМ — ДА" x={110} y={110} at={2} size={64} color={C.lime} />
      <Kicker text="ПО ГРАДУСАМ — НЕТ" x={110} y={200} at={at(130.6, S0)} size={64} />
      <Thermometer x={1560} y={250} h={520} level={0.2 + 0.008 * Math.sin(f / 9)} at={at(130.6, S0)} />
    </>}>
      <Footage src="bt/c1_crowd2.mp4" scale={[1.12, 1.18]} vignette={0} filter="brightness(0.85)">
        <Wisps2D points={[[560, 820], [980, 760], [1240, 900]]} rate={0.3} size={180} opacity={0.24} seed="n17" />
      </Footage>
    </BtGrade>
  );
};

// 1.18 «Но с кого в этой стране брать налог?» — feet of passers-by at street level (real); our invoice slides in with «Плательщик: ?».
export const WhoPays: React.FC = () => {
  const S0 = 133.0;
  return (
    <BtGrade look="paper" id="g118" top={<>
      <Kicker text="С КОГО БРАТЬ НАЛОГ?" x={110} y={880} at={at(133.9, S0)} size={64} color={C.lime} />
      <InvoiceCard x={1180} y={130} w={540} at={4} rowsAt={10} rowEvery={6} rows={[["Плательщик", "?"], ["За что", "выдох (углекислый газ)"], ["Период", "за год"], ["Тариф", "цена тонны CO2 в Европе"]]} />
    </>}>
      <Footage src="bt/c1_walkers.mp4" scale={[1.05, 1.1]} vignette={0} filter="brightness(0.8)" />
    </BtGrade>
  );
};
