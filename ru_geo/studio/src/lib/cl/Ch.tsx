// cl chapter helpers (from lib/io/a/Ch.tsx).
//   at(SHOTS, FILM_FROM)(name)(filmFrame) → frame local to that shot (write events as FILM frames from cashless/words.json).
//   Real — one footage shot: ClGrade look + Footage (slow push/pan, own exposure filter) + overlays in `top`.
//   Card — the chapter card (ClChapterCard) over the chapter's own world, blurred (first ~1.0 s of every chapter).
import React from "react";
import { AbsoluteFill } from "remotion";
import { Footage } from "../Footage";
import { ClGrade, ClLook } from "./Grade";
import { ClChapterCard } from "./Type";
import type { Shot } from "../Edit";

export const at = (shots: Shot[], filmFrom: number) => (name: string) => {
  const s = shots.find((x) => x.name === name)!;
  return (F: number) => F - filmFrom - s.from;
};
export const Real: React.FC<{ id: string; look: ClLook; src: string; filter?: string; scale?: [number, number]; pan?: [[number, number], [number, number]];
  top?: React.ReactNode; rate?: number; startFrom?: number }> = ({ id, look, src, filter, scale = [1.04, 1.1], pan = [[0, 0], [-24, 0]], top, rate, startFrom }) => (
  <ClGrade look={look} id={id} top={top}>
    <Footage src={src} scale={scale} pan={pan} vignette={0} filter={filter} rate={rate} startFrom={startFrom} />
  </ClGrade>
);
/** Chapter card over a blurred footage clip of the chapter's own world. */
export const Card: React.FC<{ number: string; title: string; src: string; filter?: string; size?: number }> = ({ number, title, src, filter, size = 84 }) => (
  <ClChapterCard number={number} title={title} size={size} bg={<AbsoluteFill style={{ filter: "blur(14px)" }}><Footage src={src} scale={[1.12, 1.16]} vignette={0} filter={filter} /></AbsoluteFill>} />
);
