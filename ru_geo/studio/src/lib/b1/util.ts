import { interpolate } from "remotion";
import { ease } from "../theme";

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
/** 0→1 ramp from frame a over d frames (ease-out by default). */
export const ramp = (f: number, a: number, d = 10, e: (t: number) => number = ease.out) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: e });
export type V3 = [number, number, number];
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const lerp3 = (a: V3, b: V3, k: number): V3 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
export const dist3 = (a: V3, b: V3) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
/** decaying spring overshoot for settles: 0 at t=0 … settles to 1 */
export const spring = (t: number, freq = 0.35, decay = 0.16) => (t <= 0 ? 0 : 1 - Math.exp(-decay * t) * Math.cos(freq * t));
