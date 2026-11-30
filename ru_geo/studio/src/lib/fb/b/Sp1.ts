// The SP1 network of the cold open (fb_c0/scenes/Graphic.tsx): same DORMS + seed 2022, so c4/c6 show THE SAME 196 people.
import { makeNet } from "../Network";
export const DORMS: [number, number, number, number, number][] = [[1080, 430, 230, 205, 66], [1545, 335, 215, 190, 65], [1400, 800, 280, 165, 65]];
export const SP1 = makeNet({ seed: 2022, clusters: DORMS, k: 3, minDist: 33, maxLen: 260 });
/** index of the node closest to (x, y) */
export const nearest = (x: number, y: number) => SP1.nodes.reduce((b, n, i) => (Math.hypot(n.x - x, n.y - y) < Math.hypot(SP1.nodes[b].x - x, SP1.nodes[b].y - y) ? i : b), 0);
