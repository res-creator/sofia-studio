// as type kit: read-only re-export of the fb pieces (Kicker, Strike, Caption ≥ 65 px, Counter, BigNumber, ClockPlate, Tag, Leader,
// rollInt, thin — digits ROLL in clean columns, no split-flap) + Caption default accent = token teal.
export { Kicker, Strike, Counter, BigNumber, ClockPlate, Tag, Leader, rollInt, thin } from "../fb/Type";
import React from "react";
import { Caption as FbCaption } from "../fb/Type";
import { AS } from "./theme";
export const Caption: React.FC<React.ComponentProps<typeof FbCaption>> = (p) => <FbCaption hlColor={AS.token} {...p} />;
export { CitationCard, Plate } from "../fb/Cards";
export { FbChapterCard as AsChapterCard } from "../fb/ChapterCard";
