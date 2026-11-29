import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Footage, Plate } from "../../../lib/Footage";
import { Word3D } from "../../../lib/Word3D";
import { Callout } from "../../../lib/Type";
import { MapSatellite, MapPin } from "../../../lib/MapSatellite";
import { Vignette, Grain } from "../../../lib/Backgrounds";
import { SourceCredit } from "../../../lib/Type";
import { io } from "../../../lib/c/Stage";
import { C, FONT, ease } from "../../../lib/theme";
import tw from "../../../data/c3_taiwan_map.json";

// Real footage / photos of chapter 3. Every clip graded by tools/prep_footage.sh; CC items carry a credit (§9 rule 9).

export const S301Top: React.FC = () => <Footage src="c3_01_top.mp4" scale={[1.04, 1.12]} pan={[[0, 20], [0, -10]]} />;

/** 3.02 «Он обтекает башню…» — NASA satellite: Kármán vortex street behind Rishiri island; label along the chain. */
export const S302Karman: React.FC = () => {
  const f = useCurrentFrame();
  const t = io(f, [6, 18], [0, 1], ease.out);
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}>
      <AbsoluteFill style={{ transform: `rotate(-32deg) scale(${2.35 + f * 0.004}) translate(${-60 + f * 1.2}px, ${-40 + f * 0.6}px)` }}>
        <Img src={staticFile("img/c/karman.jpg")} style={{ position: "absolute", left: 420, top: 0, width: 1080, height: 1080, filter: "contrast(1.08) saturate(1.05)" }} />
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 640, top: 600, transform: `rotate(-14deg) translateX(${(1 - t) * -40}px)`, opacity: t, fontFamily: FONT.head, fontWeight: 900, fontSize: 92, color: "#fff", letterSpacing: 8, textShadow: "0 4px 18px rgba(0,0,0,.75)" }}>вихри</div>
      <Vignette strength={0.35} />
      <SourceCredit text="Снимок: NASA" />
    </AbsoluteFill>
  );
};

/** 3.05 «…она раскачивается всё сильнее.» — Tacoma Narrows 1940 (PD archive, 4:3 in the middle, grain). */
export const S305Tacoma: React.FC = () => (
  <Footage src="c3_05_tacoma.mp4" scale={[1.0, 1.04]} vignette={0.3} credit="Хроника: Tacoma Narrows, 1940 (PD)" />
);

/** 3.06 «Это резонанс,…» — playground swings + Г5 big extruded word «РЕЗОНАНС» standing behind the swing frame. */
export const S306Swing: React.FC = () => (
  <Footage src="c3_06_swing.mp4" scale={[1.06, 1.12]} pan={[[0, 30], [-20, 30]]}>
    <Word3D text="РЕЗОНАНС" x={1010} y={300} size={190} start={4} revealDur={12} rotX={8} rotY={-14} perspective={1500} depth={0.07}
      extrudeDir={[0.3, 1]} shadow={{ dx: 20, dy: 60, blur: 22, opacity: 0.35, scaleY: 0.5 }} />
  </Footage>
);

export const S308BurjOrbit: React.FC = () => <Footage src="c3_08_burj.mp4" scale={[1.08, 1.16]} pan={[[0, 0], [-40, 10]]} />;
export const S317Taipei: React.FC = () => <Footage src="c3_17_taipei.mp4" scale={[1.18, 1.26]} pan={[[-90, 140], [-90, 60]]} />;
export const S319LookUp: React.FC = () => <Footage src="c3_19_lookup.mp4" scale={[1.05, 1.13]} pan={[[0, 40], [0, -30]]} />;

/** 3.14 «Форму проверяли в аэродинамической трубе,…» — NASA Ames 80×120 ft wind tunnel, smoke wand (PD). Push into the tunnel. */
export const S314NasaTunnel: React.FC = () => (
  <Plate src="img/c/nasa_tunnel.jpg" scale={[1.08, 1.2]} pan={[[180, 60], [240, 90]]} credit="Фото: NASA Ames" />
);

/** 3.18 Г12 flight to Taiwan, pin «Тайбэй». */
export const S318Map: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames: D } = useVideoConfig();
  const p = io(f, [0, D], [0, 1], ease.inOut);
  const [tx, ty] = tw.pins.taipei as number[];
  const cam = { cx: interpolate(p, [0, 1], [1700, tx - 60]), cy: interpolate(p, [0, 1], [1150, ty + 120]), zoom: interpolate(p, [0, 1], [1.05, 2.4]) };
  const screenScale = (1920 / tw.w) * cam.zoom;
  return (
    <MapSatellite src="img/c/taiwan_s2.jpg" w={tw.w} h={tw.h} cam={cam} tiltDeg={6} credit="Снимок: Sentinel-2 cloudless 2016, EOX, CC BY 4.0">
      <MapPin x={tx} y={ty} text="Тайбэй" start={14} screenScale={screenScale} />
    </MapSatellite>
  );
};

/** 3.20 «…стальной шар в шестьсот шестьдесят тонн.» — photo of the damper; the ball layer sways gently; Г2 callout «660 т». */
export const S320DamperPhoto: React.FC = () => {
  const f = useCurrentFrame();
  const sw = Math.sin(f / 16) * 0.8;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ transform: `rotate(${sw}deg) scale(1.03)`, transformOrigin: "50% 0%" }}>
        <Plate src="img/c/damper_gallery.jpg" scale={[1.12, 1.18]} pan={[[0, 30], [0, 10]]} />
      </AbsoluteFill>
      <SourceCredit text="Фото: Armand du Plessis, CC BY 3.0" />
      <Callout from={{ x: 1180, y: 470 }} rise={110} shelf={300} dir={1} start={22} text="660 т" size={104} />
    </AbsoluteFill>
  );
};

export const S324Window: React.FC = () => <Footage src="c3_24_window.mp4" scale={[1.02, 1.07]} />;

/** 3.25 coffee mug from above; concentric ripples run across the coffee surface (drawn, clipped to the cup's inside). */
export const S325Coffee: React.FC = () => {
  const f = useCurrentFrame();
  const cx = 1010, cy = 500, R = 360;
  return (
    <AbsoluteFill>
      <Footage src="c3_25_coffee.mp4" scale={[1.12, 1.2]} pan={[[-60, 0], [-60, 0]]} />
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <defs><clipPath id="cup325"><circle cx={cx} cy={cy} r={R} /></clipPath><filter id="rb325"><feGaussianBlur stdDeviation="4" /></filter></defs>
        <g clipPath="url(#cup325)" filter="url(#rb325)">
          {Array.from({ length: 7 }, (_, k) => {
            const r = ((f * 4 + k * 60) % 420); const o = 0.11 * Math.sin((r / 420) * Math.PI);
            return <ellipse key={k} cx={cx + 30} cy={cy + 10} rx={r} ry={r * 0.93} fill="none" stroke="#fff6e8" strokeWidth={9} opacity={o} />;
          })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const S326Splash: React.FC = () => <Footage src="c3_26_splash.mp4" scale={[1.0, 1.06]} />;

/** 3.27 ship deck, horizon rolls (added camera roll = sea sickness). */
export const S327Deck: React.FC = () => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ transform: `rotate(${Math.sin(f / 14) * 3.2}deg) scale(1.08)` }}><Footage src="c3_27_deck.mp4" scale={[1.1, 1.12]} /></AbsoluteFill>;
};
export const S328Head: React.FC = () => <Footage src="c3_28_head.mp4" scale={[1.05, 1.1]} />;

/** 3.30 «Шар открыт для посетителей,…» — photo from the visitors' gallery, 2.5D: slight parallax + push. */
export const S330Visitors: React.FC = () => (
  <Plate src="img/c/damper_above.jpg" scale={[1.06, 1.16]} pan={[[60, 0], [-50, 20]]} credit="Фото: eugene_o, CC BY 2.0" />
);
export const S331Phone: React.FC = () => <Footage src="c3_31_phone.mp4" scale={[1.02, 1.08]} />;
export const S333Night: React.FC = () => <Footage src="c3_33_night.mp4" scale={[1.2, 1.25]} pan={[[-60, 120], [-60, 100]]} />;
export const S335DroneUp: React.FC = () => <Footage src="c3_35_up.mp4" scale={[1.04, 1.12]} pan={[[0, 60], [0, -40]]} />;
export const S338CraneWorker: React.FC = () => <Footage src="c3_38_crane.mp4" scale={[1.08, 1.14]} />;
