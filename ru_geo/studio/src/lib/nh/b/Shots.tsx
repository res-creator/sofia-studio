// Builder B shot helpers: footage / 2.5D shots with the film's grade and overlays (same recipe as nh_c0/scenes/Real.tsx).
import React from "react";
import { AbsoluteFill } from "remotion";
import { Footage } from "../../Footage";
import { NhGrade, NhLook } from "../Grade";
import { Depth25 } from "../Depth25";

export const TopShade: React.FC = () => <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(6,6,8,.62) 0%, rgba(6,6,8,.25) 26%, rgba(0,0,0,0) 40%)" }} />;

/** Real clip, graded, slow drift. `top` = overlays (type, plates, Darken). */
export const Real: React.FC<{ id: string; look: NhLook; src: string; top?: React.ReactNode; scale?: [number, number]; pan?: [[number, number], [number, number]];
  children?: React.ReactNode }> = ({ id, look, src, top, scale = [1.04, 1.1], pan = [[0, 0], [-20, 0]], children }) => (
  <NhGrade look={look} id={id} top={top}>
    <Footage src={src} scale={scale} pan={pan} vignette={0} />
    {children /* editor pass (Dec 1 2026): BrandBlur patches, under the grade */}
  </NhGrade>
);

/** 2.5D photo (Depth25 CSS layers), graded. */
export const Photo: React.FC<{ id: string; look: NhLook; name: string; top?: React.ReactNode; push?: number; slide?: number; lift?: number }> = ({
  id, look, name, top, push = 0.08, slide = 30, lift = -8,
}) => (
  <NhGrade look={look} id={id} top={top}>
    <Depth25 name={name} push={push} slide={slide} lift={lift} />
  </NhGrade>
);
