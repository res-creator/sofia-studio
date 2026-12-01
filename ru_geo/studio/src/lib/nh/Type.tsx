// nh type kit: read-only re-export of the fb/ws pieces (Kicker, Strike, Counter, BigNumber, ClockPlate, Tag, Leader, rollInt, thin — digits
// ROLL in clean columns, no split-flap) + Caption (≥ 65 px) with the warm KIN accent by default, CitationCard/Plate, chapter card.
export { Kicker, Strike, Counter, BigNumber, ClockPlate, Tag, Leader, rollInt, thin } from "../fb/Type";
import React from "react";
import { Caption as FbCaption } from "../fb/Type";
import { CitationCard as FbCitation } from "../fb/Cards";
import { NH } from "./theme";
export const Caption: React.FC<React.ComponentProps<typeof FbCaption>> = (p) => <FbCaption hlColor={NH.kin} {...p} />;
/** Paper source card (our design, no logos/mastheads). Default kicker «ИСТОЧНИК». */
export const CitationCard: React.FC<React.ComponentProps<typeof FbCitation>> = (p) => <FbCitation kicker="ИСТОЧНИК" {...p} />;
export { Plate } from "../fb/Cards";
export { FbChapterCard as NhChapterCard } from "../fb/ChapterCard";
export { OutlineText } from "../OutlineText";
