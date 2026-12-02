// io builder A: chapter helpers.
//   at(SHOTS, FILM_FROM)(name)(filmFrame) → frame local to that shot (events are written as FILM frames from internet_off/words.json).
//   Real — one footage shot: IoGrade look + Footage (slow push/pan, own exposure filter) + overlays in `top`.
//   Card — the chapter card (IoChapterCard) over the chapter's own world, blurred.
import React from "react";
import { Footage } from "../../Footage";
import { IoGrade, IoLook } from "../Grade";
import { IoChapterCard } from "../Type";
import type { Shot } from "../../Edit";

export const at = (shots: Shot[], filmFrom: number) => (name: string) => {
  const s = shots.find((x) => x.name === name)!;
  return (F: number) => F - filmFrom - s.from;
};
export const Real: React.FC<{ id: string; look: IoLook; src: string; filter?: string; scale?: [number, number]; pan?: [[number, number], [number, number]]; top?: React.ReactNode; rate?: number; startFrom?: number }> = ({
  id, look, src, filter, scale = [1.04, 1.1], pan = [[0, 0], [-24, 0]], top, rate, startFrom }) => (
  <IoGrade look={look} id={id} top={top}>
    <Footage src={src} scale={scale} pan={pan} vignette={0} filter={filter} rate={rate} startFrom={startFrom} />
  </IoGrade>
);
export const Card: React.FC<{ n: string; title: string; src: string; filter?: string }> = ({ n, title, src, filter }) => (
  <IoChapterCard number={n} title={title} size={84} bg={<Footage src={src} scale={[1.05, 1.08]} vignette={0} filter={filter} />} />
);
