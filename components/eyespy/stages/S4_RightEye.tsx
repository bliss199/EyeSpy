import React from "react";
import { OnCompleteResponse } from "../SnellenTest";
import { EyeTestWrapper } from "./helper/EyeTestWrapper";
import { EyeSpyPreTestWhichTest } from "../Intermession";

interface Props {
  nextStage: (results: OnCompleteResponse) => void; // Pass results to the next stage
}

export function EyeSpyRightEye({ nextStage }: Props) {
  return (
    <EyeTestWrapper
      whichTest={EyeSpyPreTestWhichTest.Right}
      nextStage={nextStage}
    />
  );
}
