// Canvas text needs the web fonts loaded BEFORE drawing (canvas does not re-draw when a font arrives). useFontGate() blocks the
// frame (delayRender) until Montserrat + Golos Text (Cyrillic and Latin subsets) are decoded, then returns true.
import { useEffect, useState } from "react";
import { continueRender, delayRender } from "remotion";
import { fontsReady } from "../fonts";
let done = false;
const all = () => fontsReady.then(() => Promise.all([
  "900 60px Montserrat", "800 60px Montserrat", "700 60px Montserrat", "600 60px \"Golos Text\"",
].map((f) => document.fonts.load(f, "КВИТАНЦИЯ ВЫДУМАНО 0123456789 ABC")))).then(() => { done = true; });
export function useFontGate() {
  const [ok, setOk] = useState(done);
  const [h] = useState(() => (done ? null : delayRender("bt fonts", { timeoutInMilliseconds: 60000 })));
  useEffect(() => { if (done) { if (h !== null) continueRender(h); return; }
    all().then(() => { setOk(true); requestAnimationFrame(() => { if (h !== null) continueRender(h); }); }).catch(() => { setOk(true); if (h !== null) continueRender(h); }); }, []);
  return ok;
}
