import React from "react";
import { Composition } from "remotion";
import { MindsetFrameco } from "./MindsetFrameco";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="MindsetFrameco"
      component={MindsetFrameco}
      durationInFrames={592}
      fps={60}
      width={720}
      height={1280}
    />
  );
};
