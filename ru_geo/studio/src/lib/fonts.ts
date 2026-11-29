import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

// Montserrat & Golos Text are variable fonts (SIL OFL 1.1), Cyrillic + Latin subsets.
const faces = [
  ["Montserrat", "Montserrat-cyr.woff2", "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116"],
  ["Montserrat", "Montserrat-lat.woff2", "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD"],
  ["Golos Text", "GolosText-cyr.woff2", "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116"],
  ["Golos Text", "GolosText-lat.woff2", "U+0000-00FF, U+2000-206F, U+2212"],
] as const;

export const fontsReady = Promise.all(
  faces.map(([family, file, unicodeRange]) =>
    loadFont({ family, url: staticFile(`fonts/${file}`), weight: "100 900", unicodeRange, format: "woff2" }),
  ),
);
