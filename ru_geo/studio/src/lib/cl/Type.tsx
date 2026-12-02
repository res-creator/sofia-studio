// cl type kit: read-only re-export of the io/nd/fb/ws pieces (Kicker, Strike, Counter, BigNumber, ClockPlate, Tag, Leader, rollInt, thin,
// CitationCard, Plate, OutlineText) + ClChapterCard. Digits ROLL in clean columns (Counter, integers only) or appear whole (BigNumber).
// NO split-flap. Caption accent = CARD blue; pass hlColor={CL.cash} for наличные, CL.off for сбой/отказ, CL.ok for «работает/плюс»,
// CL.fee for комиссия.
export { Kicker, Strike, Counter, BigNumber, ClockPlate, Tag, Leader, rollInt, thin, CitationCard, Plate, OutlineText } from "../io/Type";
export { IoChapterCard as ClChapterCard } from "../io/Type";
import React from "react";
import { Caption as FbCaption } from "../fb/Type";
import { CL } from "./theme";
export const Caption: React.FC<React.ComponentProps<typeof FbCaption>> = (p) => <FbCaption hlColor={CL.card} {...p} />;
