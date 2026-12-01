// io type kit: read-only re-export of the nd/fb/ws pieces (Kicker, Strike, Counter, BigNumber, ClockPlate, Tag, Leader, rollInt, thin,
// CitationCard, Plate, OutlineText) + IoChapterCard. Digits ROLL in clean columns or appear whole (no split-flap). Caption accent = NET cyan;
// pass hlColor={IO.off} for «нет связи», IO.works for «работает», IO.cash for the 500 ₽.
export { Kicker, Strike, Counter, BigNumber, ClockPlate, Tag, Leader, rollInt, thin, CitationCard, Plate, OutlineText } from "../nd/Type";
export { NdChapterCard as IoChapterCard } from "../nd/Type";
import React from "react";
import { Caption as FbCaption } from "../fb/Type";
import { IO } from "./theme";
export const Caption: React.FC<React.ComponentProps<typeof FbCaption>> = (p) => <FbCaption hlColor={IO.net} {...p} />;
