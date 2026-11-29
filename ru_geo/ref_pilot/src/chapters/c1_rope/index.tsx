import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ChapterEdit } from "../../lib/Edit";
import { WhiteFlash } from "../../lib/Transitions";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

// The chapter ends on the П2 white flash that leads into chapter 2's card (its window starts at film 181.9 s).
export const Rope: React.FC = () => (
  <AbsoluteFill>
    <ChapterEdit id="c1" shots={SHOTS} scenes={SCENES} />
    <WhiteFlash at={TOTAL - 3} hold={3} decay={1} />
  </AbsoluteFill>
);
export const chapter = { id: "C1-Rope", slug: "c1_rope", component: Rope, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
