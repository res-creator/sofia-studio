// pn type kit: read-only re-export of the nd/fb/ws pieces (Kicker, Strike, Caption, Counter, BigNumber, ClockPlate, Tag, Leader, rollInt,
// thin, CitationCard, Plate, OutlineText) + PnChapterCard. Digits ROLL in clean columns (no split-flap). Caption accent here = SKY cyan.
export { Kicker, Strike, Counter, BigNumber, ClockPlate, Tag, Leader, rollInt, thin, CitationCard, Plate, OutlineText } from "../nd/Type";
export { NdChapterCard as PnChapterCard } from "../nd/Type";
import React from "react";
import { Caption as FbCaption } from "../fb/Type";
import { PN } from "./theme";
export const Caption: React.FC<React.ComponentProps<typeof FbCaption>> = (p) => <FbCaption hlColor={PN.sky} {...p} />;
