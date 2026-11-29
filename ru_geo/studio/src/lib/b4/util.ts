// b4 kit (chapters «ВЗГЛЯД В ПРОШЛОЕ» c6_past and «ИТОГ» c7_result): small shared helpers.
import { interpolate } from "remotion";
import { ease } from "../theme";

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
/** 0→1 ramp between local frames a and a+d with an easing (default ease.out). */
export const ramp = (f: number, a: number, d: number, e: (t: number) => number = ease.out) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: e });
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export type V3 = [number, number, number];
export const lerp3 = (a: V3, b: V3, k: number): V3 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
/** Film-second → local frame helper for a chapter that starts at film frame `from`. */
export const at = (filmFrom: number) => (t: number) => Math.round(t * 30) - filmFrom;
