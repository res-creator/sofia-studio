import { S303VortexTop, S312Slices, S307Pendulum, S322Arcs, S334FormBall, S311Quote } from "./Wind2D";
import { S300Card, S304SwayBeat, S313Split, S309YPlan, S310Setbacks, S315Tunnel, S316TunnelShake, S321DamperCut, S329DamperCalm, S332Wall, S336RopeStop, S337Scales, S339Ruler } from "./Wind3D";
import { S301Top, S302Karman, S305Tacoma, S306Swing, S308BurjOrbit, S317Taipei, S319LookUp, S314NasaTunnel, S318Map, S320DamperPhoto, S324Window, S325Coffee, S326Splash, S327Deck, S328Head, S330Visitors, S331Phone, S333Night, S335DroneUp, S338CraneWorker } from "./Real";

// shot name (timeline.ts) -> scene component. Each scene runs from its own frame 0.
export const SCENES: Record<string, React.FC> = {
  card: S300Card, top: S301Top, karman: S302Karman, vortexTop: S303VortexTop, swayBeat: S304SwayBeat, tacoma: S305Tacoma, swing: S306Swing,
  pendulum: S307Pendulum, burjOrbit: S308BurjOrbit, yPlan: S309YPlan, setbacks: S310Setbacks, quote: S311Quote, slices: S312Slices, split: S313Split,
  nasaTunnel: S314NasaTunnel, tunnel: S315Tunnel, tunnelShake: S316TunnelShake, taipei: S317Taipei, mapTaipei: S318Map, lookUp: S319LookUp,
  damperPhoto: S320DamperPhoto, damperCut: S321DamperCut, arcs: S322Arcs, window: S324Window, coffee: S325Coffee, splash: S326Splash, deck: S327Deck,
  head: S328Head, damperCalm: S329DamperCalm, visitors: S330Visitors, phone: S331Phone, wall: S332Wall, night: S333Night, formBall: S334FormBall,
  droneUp: S335DroneUp, ropeStop: S336RopeStop, scales: S337Scales, craneWorker: S338CraneWorker, ruler: S339Ruler,
};
