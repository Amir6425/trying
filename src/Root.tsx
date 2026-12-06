import "./index.css";
import "./fonts";
import { RebuiltFilm } from "./v04/Film";
import { Composition } from "remotion";
import { SimpleOpening } from "./v03/SimpleOpening";
import { SimpleComplete } from "./v03/Complete";
import { PremiumOpening } from "./v02/Opening";
import { PremiumComplete } from "./v02/Complete";
import { Demo, demoSchema } from "./demo/Demo";
import { SaddamRecreation, CharacterSheet } from "./v01/SaddamRecreation";

// Every video = one <Composition>. Add yours below (import it, give it an id, size, fps and length).
export const RemotionRoot: React.FC = () => (
  <>
    {/* Vertical reel 1080x1920, 30fps, 8 s */}
    <Composition id="Demo" component={Demo} width={1080} height={1920} fps={30} durationInFrames={240}
      defaultProps={demoSchema} />
    {/* Same scene, horizontal 1920x1080 (YouTube) */}
    <Composition id="Demo-Wide" component={Demo} width={1920} height={1080} fps={30} durationInFrames={240}
      defaultProps={demoSchema} />
    <Composition id="Saddam-Rebuilt-v04" component={RebuiltFilm} width={1080} height={1920} fps={30} durationInFrames={2100} />
    <Composition id="Saddam-Simple-Full" component={SimpleComplete} width={1080} height={1920} fps={30} durationInFrames={2100} />
    <Composition id="Saddam-Simple-Opening" component={SimpleOpening} width={1080} height={1920} fps={30} durationInFrames={323} />
    <Composition id="Saddam-Premium-Full" component={PremiumComplete} width={1080} height={1920} fps={30} durationInFrames={2100} />
    <Composition id="Saddam-Premium-Opening" component={PremiumOpening} width={1080} height={1920} fps={30} durationInFrames={323} />
    <Composition id="Saddam-Recreation" component={SaddamRecreation} width={1080} height={1920} fps={30} durationInFrames={2100} />
    <Composition id="Saddam-Characters" component={CharacterSheet} width={1440} height={1080} fps={30} durationInFrames={1} />
  </>
);
