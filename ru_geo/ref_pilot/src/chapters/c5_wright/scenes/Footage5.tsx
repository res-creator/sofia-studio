import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { GraphiteBackground, Grain, Vignette } from "../../../lib/Backgrounds";
import { SourceCredit } from "../../../lib/Type";
import { SilverPlaque } from "../../../lib/b/Overlays";
import { FONT, ease } from "../../../lib/theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
// Р2 archive: American Engineer (1956, Prelinger Archives, public domain), graded near-B&W, 4:3 with side bars, grain (prep vf).

// 5.01 «Идея километра не новая.» — a 1950s American city skyline (archive).
export const S5City: React.FC = () => <Footage src="b5_01_city1956.mp4" scale={[1.0, 1.04]} vignette={0.25} />;

// 5.02 «В середине прошлого века…» — Г11 silver plaque over blurred, darkened archive street.
export const S5MidCentury: React.FC = () => (
  <Footage src="b5_02_street1956.mp4" scale={[1.08, 1.1]} filter="blur(8px) brightness(0.42)" vignette={0.4}
    overlay={<SilverPlaque text="середина XX века" x={960} y={530} size={92} start={2} seed="mid" />} />
);

// 5.03 «…американский архитектор Фрэнк Ллойд Райт…» — PD portrait (NYWT&S, Library of Congress) as a tilted card on graphite.
export const S5Portrait: React.FC = () => {
  const f = useCurrentFrame();
  const k = interpolate(f, [0, 9], [0, 1], { ...clamp, easing: ease.out });
  const push = interpolate(f, [0, 87], [1, 1.05], clamp);
  const name = "Фрэнк Ллойд Райт";
  const n = Math.max(0, Math.min(name.length, Math.floor((f - 12) / 1.2)));
  return (
    <AbsoluteFill>
      <GraphiteBackground />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <div style={{ position: "absolute", left: 300 - (1 - k) * 500, top: 150, width: 560, height: 690, transform: `rotate(${-2.5 + (1 - k) * -6}deg)`, opacity: k,
          background: "#f2f0ea", padding: 14, boxShadow: "0 30px 60px rgba(0,0,0,.6), 0 6px 14px rgba(0,0,0,.4)" }}>
          <Img src={staticFile("img/b/wright_1950s.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 20%", filter: "grayscale(1) contrast(1.08)" }} />
        </div>
        <div style={{ position: "absolute", left: 930, top: 430, fontFamily: FONT.head, fontWeight: 800, fontSize: 76, color: "#fff", whiteSpace: "pre", textShadow: "0 6px 18px rgba(0,0,0,.7)" }}>
          {name.slice(0, n)}<span style={{ opacity: 0 }}>{name.slice(n)}</span>
        </div>
        <div style={{ position: "absolute", left: 934, top: 535, fontFamily: FONT.small, fontWeight: 600, fontSize: 40, color: "rgba(255,255,255,.85)",
          opacity: interpolate(f, [34, 42], [0, 1], clamp), transform: `translateY(${interpolate(f, [34, 42], [12, 0], clamp)}px)` }}>американский архитектор</div>
        <div style={{ position: "absolute", left: 934, top: 600, width: interpolate(f, [26, 40], [0, 520], { ...clamp, easing: ease.out }), height: 5, background: "#D7E012", borderRadius: 3 }} />
      </AbsoluteFill>
      <Vignette strength={0.5} />
      <Grain id="s503" />
      <SourceCredit text="Фото: NYWT&S, Библиотека Конгресса (PD)" />
    </AbsoluteFill>
  );
};

// 5.06 «Её так и не построили,…» — Chicago skyline today (the needle was planned for Chicago).
export const S5Chicago: React.FC = () => <Footage src="b5_06_chicago.mp4" scale={[1.06, 1.12]} pan={[[-40, 0], [40, 0]]} />;
// 5.10 «…Райт придумал для неё…» — archive: looking up through a splayed steel lattice tower (a derrick, 1956).
export const S5Derrick: React.FC = () => <Footage src="b5_10_derrick1956.mp4" scale={[1.0, 1.06]} vignette={0.25} />;
// 5.12a «Рисунок красивый,…» — archive: an engineer drawing at his desk (1956).
export const S5Desk: React.FC = () => <Footage src="b5_12_desk1956.mp4" scale={[1.0, 1.05]} vignette={0.25} />;
// 5.12b «…но проверить его было нечем:» — archive: an engineer at the blackboard (1956).
export const S5Board: React.FC = () => <Footage src="b5_12b_board1956.mp4" scale={[1.02, 1.06]} vignette={0.25} />;
// 5.13 «ни лифтов,…» — archive: a 1950s office tower from below.
export const S5Tower1956: React.FC = () => <Footage src="b5_13_tower1956.mp4" scale={[1.0, 1.06]} vignette={0.25} />;
// 5.15 «Тимур слезает с крыши и спрашивает:…» — a man walking on a metal roof (no face).
export const S5Roof: React.FC = () => <Footage src="b5_15_roof.mp4" scale={[1.04, 1.1]} />;
// 5.16 «…где потолок вообще?» — looking up into the sky, clouds; tilt up.
export const S5Sky: React.FC = () => <Footage src="b5_16_sky.mp4" scale={[1.08, 1.16]} pan={[[0, -40], [0, 40]]} easing={ease.inOut} />;
// 5.17 «Есть высота, после которой…» — Earth's limb from the ISS (NASA HDEV).
export const S5Limb: React.FC = () => <Footage src="b5_17_limb.mp4" scale={[1.04, 1.1]} credit="Видео: NASA" />;
// 5.20 «И там снова всё упирается в трос,…» — Earth from orbit (NASA HDEV).
export const S5Orbit: React.FC = () => <Footage src="b5_20_orbit.mp4" scale={[1.04, 1.1]} credit="Видео: NASA" />;
