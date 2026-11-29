import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { PixelFilter, WhiteFlash } from "./Transitions";

/** One storyboard shot on a chapter timeline (frames local to the chapter). `out` = transition into the NEXT shot. */
export type Shot = { id: string; from: number; to: number; name: string; out?: "cut" | "pixel" | "flash" };

/**
 * Generic chapter edit: mounts each scene in its own <Sequence> and applies the outgoing transitions
 * (П0 hard cut by default, П1 pixel mosaic 0.25 s around the cut, П2 white flash). Reused by every chapter.
 */
export const ChapterEdit: React.FC<{ shots: Shot[]; scenes: Record<string, React.FC>; id: string }> = ({ shots, scenes, id }) => {
  const f = useCurrentFrame();
  let block = 0;
  shots.forEach((s) => {
    if (s.out !== "pixel") return;
    const cut = s.to, half = 5;
    if (f >= cut - half && f < cut + half + 1) block = Math.max(block, 1 + 60 * Math.pow(1 - Math.abs(f - cut + 0.5) / (half + 0.5), 0.8));
  });
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <PixelFilter id={`px-${id}`} block={block} />
      <AbsoluteFill style={{ filter: block > 1.5 ? `url(#px-${id})` : undefined }}>
        {shots.map((s) => {
          const C = scenes[s.name];
          return C ? <Sequence key={s.id} from={s.from} durationInFrames={s.to - s.from} name={`${s.id} ${s.name}`}><C /></Sequence> : null;
        })}
      </AbsoluteFill>
      {shots.filter((s) => s.out === "flash").map((s) => <WhiteFlash key={s.id} at={s.to - 1} hold={2} decay={7} />)}
    </AbsoluteFill>
  );
};
