import { R01Turn, R03Gpa, R04Mm2, R05Weight, R07Segments, R09Question, R10LoadBars, R13TopSnap, R14Fall, R40TwoRopes } from "./RopeShots";
import { RulerA, RulerB } from "./Ruler";
import { T30Limit, T31SkyLobby, T37Carbon, T54Void, T49Xray, T50DoubleDeck } from "./TowerShots";
import { D19Calc, D38Press, B24Ten, S26Sections, S36Scales, O44Otis, A41Palace, A42Year, A43Otis } from "./MiscShots";
import { F02Sparks, F06ShaftDown, F08Hoist, F15Spool, F21ShaftRide, F23GlassLift, F28Atrium, F32Doors, F33WalkIn, F34Floor, F35Carbon, F39Lab, F47Operator, F48Burj, F52Walk, F53Lookdown, F55BurjTilt } from "./FootageShots";
import { C12Sheave, C20Frayed, C22Tech, C27Making, C29Cables } from "./CommonsShots";

// shot name (timeline.ts) -> scene component
export const SCENES: Record<string, React.FC> = {
  ropeTurn: R01Turn, sparks: F02Sparks, gpa: R03Gpa, mm2: R04Mm2, weight: R05Weight, shaftDown: F06ShaftDown, segments: R07Segments,
  hoist: F08Hoist, ropeQ: R09Question, loadBars: R10LoadBars, sheave: C12Sheave, topSnap: R13TopSnap, ropeFall: R14Fall, spool: F15Spool,
  rulerA: RulerA, docCalc: D19Calc, frayed: C20Frayed, shaftRide: F21ShaftRide, tech: C22Tech, glassLift: F23GlassLift, ten: B24Ten,
  rulerB: RulerB, sections: S26Sections, ropeMaking: C27Making, atrium: F28Atrium, cables: C29Cables, limit: T30Limit, skyLobby: T31SkyLobby,
  doors: F32Doors, walkIn: F33WalkIn, floorPick: F34Floor, carbon: F35Carbon, scales5: S36Scales, carbon1km: T37Carbon, press: D38Press,
  lab: F39Lab, twoRopes: R40TwoRopes, palace: A41Palace, year: A42Year, otisEngr: A43Otis, otis3d: O44Otis, operator: F47Operator,
  burjFacade: F48Burj, xray: T49Xray, doubleDeck: T50DoubleDeck, walkLobby: F52Walk, lookdown: F53Lookdown, void: T54Void, burjTilt: F55BurjTilt,
};
