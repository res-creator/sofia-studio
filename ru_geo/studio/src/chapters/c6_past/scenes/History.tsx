import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { ChapterCardV2 } from "../../../lib/ChapterCardV2";
import { DepthPhoto } from "../../../lib/b4/DepthPhoto";
import { Eyepiece } from "../../../lib/Eyepiece";
import { WorldGrade } from "../../../lib/Grade";
import { TrackedLabel } from "../../../lib/race/TrackedLabel";
import { SourceCredit } from "../../../lib/Type";
import { Desk, Dust, RollNumber, Sheet } from "../../../lib/b4/Paper";
import { clamp, ramp } from "../../../lib/b4/util";
import { C, FONT, PAPER, ease } from "../../../lib/theme";

/** Warm caption used across the history world: kicker (amber caps) + big white line, wipes in. */
export const HistCaption: React.FC<{ kicker?: string; text: string; x: number; y: number; start: number; size?: number; align?: "left" | "right"; width?: number }> = ({
  kicker, text, x, y, start, size = 64, align = "left", width = 900,
}) => {
  const f = useCurrentFrame();
  const k = ramp(f, start, 12), r = ramp(f, start + 4, 12);
  return (
    <div style={{ position: "absolute", left: align === "left" ? x : x - width, top: y, width, textAlign: align, fontFamily: FONT.head, filter: "drop-shadow(0 6px 18px rgba(0,0,0,.7))" }}>
      <div style={{ position: "absolute", left: -90, top: -60, width: Math.min(width, text.length * size * 0.62) + 180, height: size * 1.2 + 170, opacity: 0.75 * k,
        background: "radial-gradient(ellipse 50% 50% at 50% 50%, rgba(12,7,3,.85) 0%, rgba(12,7,3,.5) 55%, rgba(12,7,3,0) 100%)", filter: "blur(8px)" }} />
      <div style={{ position: "relative" }}>
      {kicker && <div style={{ fontWeight: 800, fontSize: 38, letterSpacing: 5, color: PAPER.warm, opacity: k, marginBottom: 10 }}>{kicker}</div>}
      <div style={{ display: "inline-block", height: 8, width: 160 * k, background: C.lime, marginBottom: 16 }} />
      <div style={{ fontWeight: 900, fontSize: size, lineHeight: 1.02, color: "#fff", clipPath: align === "left" ? `inset(-20% ${(1 - r) * 100}% -20% 0)` : `inset(-20% 0 -20% ${(1 - r) * 100}%)` }}>{text}</div>
      </div>
    </div>
  );
};

// 6.01 card — number + title over Vermeer's Delft, defocused (the chapter's own world).
export const Card: React.FC = () => (
  <ChapterCardV2 number="6" title="Взгляд в прошлое" tint="rgba(20,10,4,0.5)"
    bg={<Img src={staticFile("img/b4/delft169.jpg")} style={{ width: 1920, height: 1080, objectFit: "cover", filter: "sepia(.35)" }} />} />
);

// 6.02 «В 1677 году голландский торговец тканями» — the card's blurred painting comes into focus and opens in depth;
// a brass odometer rolls the year back from now to 1677 (time travel as a physical counter).
export const Delft: React.FC = () => {
  const f = useCurrentFrame();
  const focus = interpolate(f, [0, 10], [12, 0], clamp);
  const pin = ramp(f, 34, 12, ease.back);
  return (
    <WorldGrade world="paper" amount={0.45} id="c6b" top={<>
      <div style={{ position: "absolute", left: 110, top: 96, opacity: ramp(f, 0, 6) }}>
        <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 38, letterSpacing: 6, color: PAPER.light, marginBottom: 14, textShadow: "0 3px 10px rgba(0,0,0,.7)" }}>ГОД</div>
        <RollNumber from={2026} to={1677} a={0} d={26} x={0} y={0} size={150} />
      </div>
      <div style={{ position: "absolute", left: 1080, top: 640, transform: `translate(-50%,-100%) scale(${pin})`, transformOrigin: "50% 100%", textAlign: "center" }}>
        <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 44, color: "#1A0E06", background: PAPER.light, padding: "10px 22px", borderRadius: 6, boxShadow: "0 10px 26px rgba(0,0,0,.5)", whiteSpace: "nowrap" }}>
          ДЕЛФТ <span style={{ color: PAPER.red }}>·</span> НИДЕРЛАНДЫ</div>
        <div style={{ width: 4, height: 60, background: PAPER.light, margin: "0 auto" }} />
        <div style={{ width: 16, height: 16, borderRadius: 8, background: C.lime, margin: "-4px auto 0", boxShadow: "0 0 0 6px rgba(215,224,18,.3)" }} />
      </div>
      <SourceCredit text="Ян Вермеер, «Вид Делфта», ок. 1660 · общественное достояние" />
    </>}>
      <AbsoluteFill style={{ filter: focus > 0.3 ? `blur(${focus}px)` : undefined }}>
        <DepthPhoto src="img/b4/delft169.jpg" depth="img/b4/delft169_depth.png" aspect={1920 / 1080} amount={0.32} move={{ from: [-0.08, 0.02, 0.05], to: [0.12, -0.02, -0.32] }} />
      </AbsoluteFill>
      <Dust n={40} seed="d1" opacity={0.45} />
    </WorldGrade>
  );
};

// 6.03 «Антони ван Левенгук вместе со студентом-медиком Хамом» — Verkolje's portrait in depth; he gets the SAME race-bib
// name plate as Гоша (the film's label language), then a second plate for his co-observer.
export const Portrait: React.FC = () => {
  const f = useCurrentFrame();
  const ham = ramp(f, 72, 10, ease.out);
  return (
    <WorldGrade world="paper" amount={0.5} id="c6c" top={<>
      <TrackedLabel at={{ x: 845 + f * 0.25, y: 420 + f * 0.05 }} box={[300, 360]} name="ЛЕВЕНГУК" sub="торговец тканями · Делфт" side="right" lead={[300, -40]} start={2} size={76} />
      <div style={{ position: "absolute", left: 1150, top: 640, opacity: ham, transform: `translateX(${(1 - ham) * 40}px)`, filter: "drop-shadow(0 10px 22px rgba(0,0,0,.5))" }}>
        <div style={{ display: "flex", alignItems: "stretch" }}>
          <div style={{ background: C.lime, color: "#0B0F14", fontFamily: FONT.head, fontWeight: 900, fontSize: 44, display: "flex", alignItems: "center", padding: "0 18px" }}>+</div>
          <div style={{ background: "#fff", color: "#0B0F14", fontFamily: FONT.head, fontWeight: 900, fontSize: 64, lineHeight: 1, padding: "12px 22px 8px" }}>ХАМ</div>
        </div>
        <div style={{ background: "rgba(8,12,18,.82)", color: "#fff", fontFamily: FONT.head, fontWeight: 700, fontSize: 38, padding: "8px 22px" }}>студент-медик</div>
      </div>
      <SourceCredit text="Ян Верколье, портрет Левенгука, 1680-е · общественное достояние" />
    </>}>
      <DepthPhoto src="img/b4/portrait169.jpg" depth="img/b4/portrait169_depth.png" aspect={1600 / 900} amount={0.4} move={{ from: [0.1, 0.02, 0.0], to: [-0.06, 0.0, -0.3] }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 50% 60% at 40% 35%, rgba(255,200,130,.16), rgba(0,0,0,0) 70%)" }} />
      <Dust n={30} seed="d2" opacity={0.35} />
    </WorldGrade>
  );
};

// 6.04 «увидел в микроскоп крошечных существ с хвостами.» — we look through HIS lens: the portrait closes into an eyepiece
// (history → micro, reverse of the cold open) and opens on the drawings his draughtsman made of what he saw.
export const Drawing: React.FC = () => {
  const f = useCurrentFrame();
  const a = (
    <WorldGrade world="paper" amount={0.5} id="c6d1">
      <DepthPhoto src="img/b4/portrait169.jpg" depth="img/b4/portrait169_depth.png" aspect={1600 / 900} amount={0.4} move={{ from: [-0.06, 0.0, -0.3], to: [-0.1, 0.0, -0.45] }} />
    </WorldGrade>
  );
  const push = interpolate(f, [20, 95], [1.0, 1.12], clamp);
  const tail = ramp(f, 44, 14, ease.inOut);
  // drawing page coordinates: figure «Fig. 1» (third from right) sits around x≈0.70, the tails run down to y≈0.9
  const b = (
    <WorldGrade world="paper" amount={0.35} id="c6d2" top={<>
      <div style={{ position: "absolute", left: 110, top: 900, opacity: tail, fontFamily: FONT.head, fontWeight: 900, fontSize: 64, color: "#fff", textShadow: "0 4px 16px rgba(0,0,0,.85)", transform: `translateY(${(1 - tail) * 20}px)` }}>
        С <span style={{ color: C.lime }}>ХВОСТАМИ</span></div>
      <SourceCredit text="Наблюдения Левенгука, 1670-е · Wellcome Collection, CC BY 4.0" />
    </>}>
      <Desk light={[40, 30]} />
      <AbsoluteFill style={{ transform: `scale(${push})`, transformOrigin: "62% 40%" }}>
        <Sheet src="img/b4/lw_drawing.jpg" x={960} y={560} w={1500} h={1338} rx={8} ry={-6} border={26} imgFilter="sepia(.3) contrast(1.15)">
        </Sheet>
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          <path d="M1351 339 C 1320 470, 1332 560, 1360 700 S 1410 900, 1447 996" fill="none" stroke={C.lime} strokeWidth={8} strokeLinecap="round"
            pathLength={1000} strokeDasharray="1000" strokeDashoffset={1000 * (1 - tail)} style={{ filter: "drop-shadow(0 0 8px rgba(215,224,18,.7))" }} />
        </svg>
      </AbsoluteFill>
      <Dust n={30} seed="d3" opacity={0.4} />
    </WorldGrade>
  );
  return <Eyepiece a={a} b={b} at={0} dur={34} cx={820} cy={430} ring="rgba(255,214,150,.9)" />;
};

// 6.05 «Тема казалась ему неприличной, и написал он о ней сдержанно.» — the real 1677 letter (Philosophical Transactions);
// the camera slides along the Latin; one modest line gets a soft pencil underline, nothing more.
export const Letter: React.FC = () => {
  const f = useCurrentFrame();
  const u = ramp(f, 66, 22, ease.inOut);
  return (
    <WorldGrade world="paper" amount={0.4} id="c6e" top={<>
      <HistCaption kicker="ПИСЬМО · 1677" text="написал сдержанно" x={110} y={800} start={64} size={84} width={1300} />
      <SourceCredit text="Левенгук, письмо в Philosophical Transactions, 1677 · общественное достояние" />
    </>}>
      <Desk light={[70, 20]} />
      <Sheet src="img/b4/lw_letter.jpg" x={900 - f * 0.5} y={500 + f * 0.25} w={1480} h={1035} rx={18} ry={-10} rz={-3} border={20} scale={1.0 + f * 0.0012} imgFilter="sepia(.35) contrast(1.15)">
        <div style={{ position: "absolute", left: 187, top: 222, width: 1170 * u, height: 9, background: "rgba(255,181,71,.8)", borderRadius: 4, boxShadow: "0 0 14px rgba(255,181,71,.6)" }} />
      </Sheet>
      <Dust n={36} seed="d4" opacity={0.5} />
    </WorldGrade>
  );
};
