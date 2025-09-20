import { useMemo } from "react";
import { View } from "react-native";
import { Button, Icon, Text } from "react-native-paper";

export enum EyeSpyPreTestWhichTest {
  Left = "Left",
  Right = "Right",
}

interface Props {
  currentTest: EyeSpyPreTestWhichTest;
  onReady: () => void;
}

export function EyeSpyPreTest(props: Props) {
  const configFromCurrentTest = useMemo(() => {
    return {
      showRemoveGlasses: props.currentTest === EyeSpyPreTestWhichTest.Left,
      coverWhichEye:
        props.currentTest === EyeSpyPreTestWhichTest.Left ? "Right" : "Left",
      iconScaleString:
        props.currentTest === EyeSpyPreTestWhichTest.Left
          ? "scale(1)"
          : "scaleX(-1)",

      headerText: `Get ready for the ${
        props.currentTest === EyeSpyPreTestWhichTest.Left ? "first" : "next"
      } test`,
    };
  }, [props.currentTest]);

  return (
    <>
      <Text variant="headlineLarge" style={{ marginBottom: 30 }}>
        {configFromCurrentTest.headerText}
      </Text>

      <View
        style={{
          transform: configFromCurrentTest.iconScaleString,
          marginBottom: 20,
        }}
      >
        <Icon source="emoticon-wink-outline" size={80} color="grey" />
      </View>

      <Text variant="titleLarge" style={{ marginBottom: 30 }}>
        Please
        {configFromCurrentTest.showRemoveGlasses
          ? " remove your glasses/contacts and"
          : undefined}{" "}
        cover your {configFromCurrentTest.coverWhichEye} eye
      </Text>
      <Button mode="contained" onPress={props.onReady}>
        Begin Test
      </Button>
    </>
  );
}
