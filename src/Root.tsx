import "./index.css";
import { Composition } from "remotion";
import { MotionLab } from "./Composition";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MotionLab"
        component={MotionLab}
        durationInFrames={180}
        fps={30}
        width={1280}
        height={720}
      />
    </>
  );
};
