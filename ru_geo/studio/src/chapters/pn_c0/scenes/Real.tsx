import { AbsoluteFill } from "remotion";
import { Footage } from "../../../lib/Footage";
import { PnGrade, Darken } from "../../../lib/pn/Grade";
import { FreezeFx, StopClock } from "../../../lib/pn/Clock";
import { BigNumber, Caption, Kicker, Tag } from "../../../lib/pn/Type";
import { PN } from "../../../lib/pn/theme";

// 0.01 «Прямо сейчас над вашей головой летит целая Эстония.» — a wing above a towering cloud (real, frame 0 already in the air).
// «ПРЯМО СЕЙЧАС» on «сейчас» (1.40 s → 38); caption on «летит» (2.70 → 78), ЭСТОНИЯ in sky cyan.
export const Wing: React.FC = () => (
  <PnGrade look="sky" id="g01" top={<>
    <Darken side="bottom" a={0.55} />
    <Kicker text="ПРЯМО СЕЙЧАС" x={140} y={740} at={36} size={52} color={PN.sky} />
    <Caption text="НАД ВАМИ ЛЕТИТ ЦЕЛАЯ ЭСТОНИЯ" x={140} y={810} at={76} size={92} width={1650} hl="ЭСТОНИЯ" />
  </>}>
    <Footage src="pn/c0_wing.mp4" scale={[1.04, 1.12]} pan={[[0, 0], [-30, 6]]} vignette={0} />
  </PnGrade>
);

// 0.02 «Примерно миллион триста тысяч человек сидят в креслах самолётов, большинство выше облаков.» — a passenger at a dark cabin window
// (real, back/silhouette only). ≈ 1,3 млн lands on «миллион» (5.14 → local 16); tag on «облаков» (9.34 → 142). SCRIPT big: «в среднем в декабре».
export const Air: React.FC = () => (
  <PnGrade look="sky" id="g02" top={<>
    <Darken side="right" a={0.7} />
    <BigNumber n="≈ 1,3 млн" x={1780} y={300} at={14} size={190} anchor="right" label="человек в воздухе, в среднем в декабре (наш расчёт по данным ИАТА)" labelSize={40} labelWidth={760} />
    <Tag text="БОЛЬШИНСТВО ВЫШЕ ОБЛАКОВ" x={1780} y={760} at={136} size={50} dot={PN.sky} anchor="right" />
  </>}>
    <Footage src="pn/c0_passenger.mp4" scale={[1.4, 1.46]} pan={[[-230, 0], [-200, 0]]} vignette={0} filter="brightness(1.9) contrast(1.05) saturate(1.1)" />
  </PnGrade>
);

// 0.04 «Давайте остановим время. Обычная декабрьская среда, ровно двенадцать часов по Москве.» — a crowd from above walks, then FREEZES on
// «время» (15.06 → local 34): remotion <Freeze>, colour drains, white pulse. Stop clock pops on «среда» (17.04 → 93), its second hand stops
// on «двенадцать» (18.18 → 127) with the pause badge; label «СРЕДА · 12:00 ПО МОСКВЕ».
export const Freeze: React.FC = () => (
  <PnGrade look="day" id="g04" top={<>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 46% 62% at 50% 52%, rgba(4,8,16,.82), rgba(4,8,16,.35) 70%, rgba(0,0,0,0))" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(4,8,16,.7) 0%, rgba(4,8,16,0) 26%)" }} />
    <Kicker text="СТОП-КАДР" x={960} y={110} at={34} size={72} color={PN.care} anchor="center" />
    <StopClock x={960} y={560} at={90} stopAt={127} size={400} />
  </>}>
    <FreezeFx at={34}>
      <Footage src="pn/c0_crowd.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [0, -16]]} vignette={0} />
    </FreezeFx>
  </PnGrade>
);

// 0.07 «Кажется, что сейчас спит треть человечества.» — night apartment blocks, a few windows lit (real). Caption on «треть» (31.80 → 60).
export const Third: React.FC = () => (
  <PnGrade look="night" id="g07" top={<>
    <Darken side="bottom" a={0.6} />
    <Caption text="СПИТ ТРЕТЬ ЧЕЛОВЕЧЕСТВА?" x={960} y={820} at={54} size={100} width={1760} anchor="center" hl="ТРЕТЬ" />
  </>}>
    <Footage src="pn/c0_nightcity.mp4" scale={[1.05, 1.12]} pan={[[0, 0], [-20, 0]]} vignette={0} />
  </PnGrade>
);

// 0.09 «Где сейчас больше людей, в небе или под землёй?» — split frame: clouds above (real) / a metro tunnel run below (real), a thin line
// between. «В НЕБЕ?» on «небе» (40.88 → 59), «ПОД ЗЕМЛЁЙ?» on «под землёй» (41.60 → 81). Both halves on screen from frame 0.
export const SkyUnder: React.FC = () => (
  <PnGrade look="map" id="g09" top={<>
    <div style={{ position: "absolute", left: 0, top: 538, width: 1920, height: 4, background: "rgba(255,255,255,.85)", boxShadow: "0 0 18px rgba(255,255,255,.6)" }} />
    <Caption text="В НЕБЕ?" x={140} y={320} at={56} size={110} width={900} hl="В НЕБЕ?" />
    <Caption text="ПОД ЗЕМЛЁЙ?" x={140} y={860} at={78} size={110} width={1100} hl="ПОД ЗЕМЛЁЙ?" hlColor={PN.under} />
  </>}>
    <AbsoluteFill style={{ clipPath: "inset(0 0 50% 0)" }}>
      <AbsoluteFill style={{ transform: "translateY(-240px)" }}>
        <Footage src="pn/c0_clouds.mp4" scale={[1.02, 1.08]} pan={[[0, 0], [-30, 0]]} vignette={0} />
      </AbsoluteFill>
    </AbsoluteFill>
    <AbsoluteFill style={{ clipPath: "inset(50% 0 0 0)" }}>
      <AbsoluteFill style={{ transform: "translateY(270px)", filter: "sepia(0.35) saturate(1.3)" }}>
        <Footage src="pn/c0_metro.mp4" scale={[1.02, 1.08]} pan={[[0, 0], [0, 0]]} vignette={0} />
      </AbsoluteFill>
    </AbsoluteFill>
  </PnGrade>
);
