// Stylised rim-lit silhouettes for the episode's FICTIONAL characters (never stock faces). SVG, viewBox 200×420, feet at y≈410.
//   <Silhouette kind="elder" tint={PERSONA.zhao} height={360} />
import React from "react";

export type SilKind = "elder" | "young" | "man" | "elderMan";

const SHAPES: Record<SilKind, React.ReactNode> = {
  // бабушка: slight stoop, headscarf knot, long coat, paper bag in the right hand
  elder: (
    <>
      <path d="M70 62 C68 34 88 24 104 28 C122 32 128 52 122 72 C126 80 128 86 120 90 C110 96 84 96 74 88 C68 82 68 72 70 62 Z" />
      <path d="M112 84 C122 92 128 98 124 104 L114 98 Z" />
      <path d="M66 104 C76 94 112 92 126 102 C138 112 144 150 146 196 L150 300 C150 306 144 310 136 310 L56 310 C48 310 44 304 46 296 L52 190 C54 150 56 118 66 104 Z" />
      <path d="M128 132 C138 150 144 180 144 214 L136 216 C134 186 130 162 124 146 Z" />
      <path d="M128 214 h40 a4 4 0 0 1 4 4 v52 a4 4 0 0 1 -4 4 h-40 a4 4 0 0 1 -4 -4 v-52 a4 4 0 0 1 4 -4 Z M136 214 c0 -16 24 -16 24 0 h-5 c0 -10 -14 -10 -14 0 Z" />
      <path d="M70 306 h20 l-2 92 h-16 Z M100 306 h20 l2 92 h-16 Z" />
      <path d="M66 396 h26 c4 0 6 8 0 10 h-30 c-4 -2 -2 -10 4 -10 Z M104 396 h24 c8 0 10 10 2 10 h-26 Z" />
    </>
  ),
  // внучка: upright, ponytail, short jacket with a lanyard badge, trousers
  young: (
    <>
      <circle cx="100" cy="58" r="25" />
      <path d="M118 44 C140 46 146 70 136 92 C132 80 128 70 120 64 Z" />
      <path d="M92 80 h16 v16 h-16 Z" />
      <path d="M68 104 C80 92 120 92 132 104 C140 114 144 150 144 200 L140 236 L60 236 L56 200 C56 150 60 114 68 104 Z" />
      <path d="M134 116 C144 140 148 180 146 214 L138 214 C138 184 134 150 128 128 Z M66 116 C56 140 52 180 54 214 L62 214 C62 184 66 150 72 128 Z" />
      <path d="M64 232 h34 l-4 166 h-22 Z M102 232 h34 l-6 166 h-22 Z" />
      <path d="M66 396 h30 c4 0 6 10 -2 10 h-30 c-4 -2 -2 -10 2 -10 Z M106 396 h28 c8 0 10 10 2 10 h-28 c-6 0 -6 -10 -2 -10 Z" />
    </>
  ),
  // сын: broad shoulders, short hair, jacket open, phone in the hand
  man: (
    <>
      <circle cx="100" cy="56" r="27" />
      <path d="M90 80 h20 v18 h-20 Z" />
      <path d="M56 106 C70 92 130 92 144 106 C154 118 156 160 154 214 L148 250 L52 250 L46 214 C44 160 46 118 56 106 Z" />
      <path d="M146 118 C158 144 162 184 158 226 L150 226 C150 190 146 156 140 132 Z M54 118 C42 144 38 184 42 226 L50 226 C50 190 54 156 60 132 Z" />
      <path d="M150 222 h14 a3 3 0 0 1 3 3 v26 a3 3 0 0 1 -3 3 h-14 a3 3 0 0 1 -3 -3 v-26 a3 3 0 0 1 3 -3 Z" />
      <path d="M58 246 h40 l-4 152 h-26 Z M102 246 h40 l-6 152 h-26 Z" />
      <path d="M62 396 h34 c4 0 6 10 -2 10 h-34 c-4 -2 -2 -10 2 -10 Z M106 396 h32 c8 0 10 10 2 10 h-32 c-6 0 -6 -10 -2 -10 Z" />
    </>
  ),
  // дедушка: cap, stoop, cane
  elderMan: (
    <>
      <circle cx="96" cy="64" r="25" />
      <path d="M68 56 C70 32 120 30 124 54 L132 58 L70 62 Z" />
      <path d="M64 108 C76 96 116 94 128 106 C138 118 142 160 142 210 L138 260 L58 260 L54 210 C54 160 56 120 64 108 Z" />
      <path d="M130 120 C142 146 148 182 146 220 L138 220 C138 188 134 156 126 134 Z" />
      <path d="M142 216 h5 l10 190 h-5 Z" />
      <path d="M62 256 h34 l-4 142 h-22 Z M100 256 h34 l-4 142 h-22 Z" />
      <path d="M62 396 h30 c4 0 6 10 -2 10 h-30 c-4 -2 -2 -10 2 -10 Z M100 396 h30 c8 0 10 10 2 10 h-30 c-6 0 -6 -10 -2 -10 Z" />
    </>
  ),
};

/** Rim-lit silhouette: dark graphite body, a coloured rim on the lit (left/top) edge, soft ground shadow. */
export const Silhouette: React.FC<{ kind: SilKind; tint?: string; height?: number; style?: React.CSSProperties; flip?: boolean; body?: string; shadow?: boolean }> = ({
  kind, tint = "#ffffff", height = 300, style, flip = false, body = "#161B22", shadow = true,
}) => {
  const id = `sil${kind}${tint.replace(/[^a-z0-9]/gi, "")}`;
  return (
    <svg viewBox="0 0 200 420" width={(height * 200) / 420} height={height} style={{ overflow: "visible", transform: flip ? "scaleX(-1)" : undefined, ...style }}>
      <defs>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2A323D" /><stop offset="0.55" stopColor={body} /><stop offset="1" stopColor="#07090C" />
        </linearGradient>
      </defs>
      {shadow && <ellipse cx="100" cy="408" rx="74" ry="9" fill="rgba(0,0,0,0.35)" />}
      <g fill={tint} transform="translate(-3.5 -2.5)" opacity={0.95}>{SHAPES[kind]}</g>
      <g fill={`url(#${id}b)`}>{SHAPES[kind]}</g>
    </svg>
  );
};
