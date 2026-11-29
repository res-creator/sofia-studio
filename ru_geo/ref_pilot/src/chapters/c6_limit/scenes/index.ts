import { S600Card, S602SpaceElevator, S606TowerToSky, S608TetherDown, S609SteelVsOrbit, S614TetherSnap, S624Counterweight, S626DebrisHit, S629ThreadHolds, S652SpaceFinal } from "./Space";
import { S601NasaArt, S616Lab, S617Yarn, S620Plans, S622Dawn, S623Tired, S625DebrisPhoto, S628Thread, S631BurjBase, S633DamperPhoto, S635RopeDrum, S639ShaftWord, S641Pour, S643Carbon, S647DoorsTop, S648ShaftStop, S653Empire, S653bBurjNight, S654Suburbs } from "./FootageShots";
import { S605Tsiolkovsky, S607Artsutanov, S612CalcSheet, S613Materials, S618Review, S621Pedestal, S630CircleIntro, S632CirclePile, S634CircleWind, S636CircleRope, S656EndCard } from "./Graphics";
import { S615Nanotube, S619ShortPieces, S640DamperBall, S644HeightRuler, S649Section, S650Promised, S651JeddahClock } from "./Models";
import { S637RopeMacro, S638IndicatorUp, S642Scales, S655IndicatorDown } from "./Callbacks";

// shot name (timeline.ts) -> scene component. Each scene runs from its own frame 0.
export const SCENES: Record<string, React.FC> = {
  card: S600Card, nasaArt: S601NasaArt, spaceElevator: S602SpaceElevator, tsiolkovsky: S605Tsiolkovsky, towerToSky: S606TowerToSky,
  artsutanov: S607Artsutanov, tetherDown: S608TetherDown, steelVsOrbit: S609SteelVsOrbit, calcSheet: S612CalcSheet, materials: S613Materials,
  tetherSnap: S614TetherSnap, nanotube: S615Nanotube, lab: S616Lab, yarn: S617Yarn, review: S618Review, shortPieces: S619ShortPieces,
  plans: S620Plans, pedestal: S621Pedestal, dawn: S622Dawn, tired: S623Tired, counterweight: S624Counterweight, debrisPhoto: S625DebrisPhoto,
  debrisHit: S626DebrisHit, thread: S628Thread, threadHolds: S629ThreadHolds, circleIntro: S630CircleIntro, burjBase: S631BurjBase,
  circlePile: S632CirclePile, damperPhoto: S633DamperPhoto, circleWind: S634CircleWind, ropeDrum: S635RopeDrum, circleRope: S636CircleRope,
  ropeMacro: S637RopeMacro, indicatorUp: S638IndicatorUp, shaftWord: S639ShaftWord, damperBall: S640DamperBall, pour: S641Pour,
  scales: S642Scales, carbon: S643Carbon, heightRuler: S644HeightRuler, doorsTop: S647DoorsTop, shaftStop: S648ShaftStop, section: S649Section,
  promised: S650Promised, jeddahClock: S651JeddahClock, spaceFinal: S652SpaceFinal, empire: S653Empire, burjNight: S653bBurjNight,
  suburbs: S654Suburbs, indicatorDown: S655IndicatorDown, endCard: S656EndCard,
};
