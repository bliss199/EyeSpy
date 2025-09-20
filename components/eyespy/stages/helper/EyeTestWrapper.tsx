import { StyleSheet, View } from "react-native";
import { EyeSpyPreTest, EyeSpyPreTestWhichTest } from "../../Intermession";
import { Text } from "react-native-paper";
import { OnCompleteResponse, SnellenTest } from "../../SnellenTest";
import { useState } from "react";

interface Props {
  whichTest: EyeSpyPreTestWhichTest;
  nextStage: (results: OnCompleteResponse) => void; // Pass results to the next stage
}

export function EyeTestWrapper({ whichTest, nextStage }: Props) {
  const [ready, setReady] = useState(false);

  return (
    <>
      {!ready ? (
        <EyeSpyPreTest currentTest={whichTest} onReady={() => setReady(true)} />
      ) : (
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.title}>{whichTest} Eye Test</Text>
          </View>
          <View style={styles.content}>
            <SnellenTest onComplete={nextStage} />
          </View>
        </View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-start", // Ensures content stacks from the top
    alignItems: "center",
    padding: 20,
  },
  header: {
    width: "100%", // Full width for alignment
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10, // Add spacing below the title
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
  content: {
    flex: 1, // Takes up the remaining space for SnellenTest
    flexWrap: "nowrap",
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
  },
});
