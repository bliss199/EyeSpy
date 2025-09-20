import { useMemo, useState } from "react";
import { Dimensions, View } from "react-native";
import { DepthWatcher } from "./DepthWatcher";
import { Text } from "react-native-paper";

export function EyeSpyMoveCue() {
  const [currentDistanceMeters, setCurrentDistance] = useState(0);

  const windowWidth = Dimensions.get("window").width;
  const windowHeight = Dimensions.get("window").height;

  const targetDistance = 0.5; // FIXME

  const buffer = 0.3;

  const tintHex = useMemo(() => {
    const targetDelta = targetDistance - currentDistanceMeters;

    // Linearly increase opacity of tint the further away from the target the user is (max opacity if outside buffer)
    const opacity = Math.floor(
      (Math.min(1, Math.abs(targetDelta) / buffer) * 255) / 2
    );

    const colour = targetDelta > 0 ? "#FF0000" : "#0000FF";

    return `${colour}${opacity.toString(16).padStart(2, "0").toUpperCase()}`;
  }, [currentDistanceMeters]);

  return (
    <>
      <DepthWatcher
        onDepthUpdate={setCurrentDistance}
      />

      <View
        style={{
          width: windowWidth,
          backgroundColor: tintHex,
          height: windowHeight,
          position: "absolute",
        }}
        pointerEvents="none"
      />

      <Text>{currentDistanceMeters.toFixed(2)} meters</Text>
      {currentDistanceMeters > targetDistance + 0.1 ? <Text>Move forwards!</Text> : undefined}
      {currentDistanceMeters < targetDistance - 0.1 ? <Text>Move back!</Text> : undefined}
      <Text>Target: {targetDistance} meters</Text>
    </>
  );
}
