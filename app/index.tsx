import {
  OnCompleteResponse,
} from "@/components/eyespy/SnellenTest";
import { EyeSpyLandingPage } from "@/components/eyespy/stages/S1_LandingPage";
import { EyeSpyInstructions } from "@/components/eyespy/stages/S2_Instructions";
import { EyeSpyLeftEye } from "@/components/eyespy/stages/S3_LeftEye";
import { EyeSpyRightEye } from "@/components/eyespy/stages/S4_RightEye";
import { EyeSpyResults } from "@/components/eyespy/stages/S6_Results";
import { useMemo, useState } from "react";
import { View } from "react-native";
import { Button, Text } from "react-native-paper";

export enum EyeSpyStage {
  Landing = 0,
  Instructions = 1,
  LeftEye = 2,
  RightEye = 3,
  Results = 4,
}

export default function Index() {
  const [stage, setStage] = useState(EyeSpyStage.Landing);

  const [leftEyeResults, setLeftEyeResults] = useState<
    OnCompleteResponse | undefined
  >(undefined);
  const [rightEyeResults, setRightEyeResults] = useState<
    OnCompleteResponse | undefined
  >(undefined);

  const resetButtonColour = useMemo(() => {
    return [EyeSpyStage.Landing, EyeSpyStage.Instructions, EyeSpyStage.Results].includes(stage)
    ? "#EEF1F3"
    : "#4B0082"
  }, [stage])

  return (
    <>
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {/* Navigation Logic */}
        {stage === EyeSpyStage.Landing && (
          <EyeSpyLandingPage
            onStartTest={() => setStage(EyeSpyStage.Instructions)}
          />
        )}
        {stage === EyeSpyStage.Instructions && (
          <EyeSpyInstructions onContinue={() => setStage(EyeSpyStage.LeftEye)} />
        )}
        {stage === EyeSpyStage.LeftEye && (
          <EyeSpyLeftEye
            nextStage={(results) => {
              console.log("Left Eye Results:", results);
              setLeftEyeResults(results);
              setStage(EyeSpyStage.RightEye); // Move to the next stage
            }}
          />
        )}
        {stage === EyeSpyStage.RightEye && (
          <EyeSpyRightEye
            nextStage={(results) => {
              console.log("Right Eye Results:", results);
              setRightEyeResults(results);
              setStage(EyeSpyStage.Results);
            }} // Move to results after RightEye
          />
        )}
        {stage === EyeSpyStage.Results && (
          <EyeSpyResults
            leftEyeResults={leftEyeResults}
            rightEyeResults={rightEyeResults}
          />
        )}
      </View>
      {/* Debugging Reset Button */}
      {stage !== EyeSpyStage.Landing && (
        <Button
          onPress={() => {
            setLeftEyeResults(undefined);
            setRightEyeResults(undefined);
            setStage(EyeSpyStage.Landing);
          }}
          style={{ position: "absolute", left: 0, bottom: 0, zIndex: 100 }}
          textColor={resetButtonColour}
        >
          Reset
        </Button>
      )}
    </>
  );
}
