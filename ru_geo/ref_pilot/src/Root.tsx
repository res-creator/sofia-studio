import { Composition } from "remotion";
import { TestRope } from "./scenes/TestRope";
import { fontsReady } from "./lib/fonts";

fontsReady;
export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="TestRope" component={TestRope} durationInFrames={60} fps={30} width={1920} height={1080} />
  </>
);
