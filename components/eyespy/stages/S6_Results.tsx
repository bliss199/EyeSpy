import { Avatar, Card, Text } from "react-native-paper";
import { OnCompleteResponse } from "../SnellenTest";
import { Dimensions, View, StyleSheet } from "react-native";

interface Props {
  leftEyeResults: OnCompleteResponse | undefined;
  rightEyeResults: OnCompleteResponse | undefined;
}

const iconContent = (props: any) => <Avatar.Icon {...props} icon="eye" />;

export function EyeSpyResults(props: Props) {
  return (
    <View style={styles.container}>
      <Card style={styles.headerCard}>
        <Card.Content>
          <Text variant="headlineLarge" style={styles.headerText}>
            Test Results
          </Text>
        </Card.Content>
      </Card>

      <View style={styles.row}>
        <Card style={styles.resultCard}>
          <Card.Title title="Left Eye" left={iconContent} />
          <Card.Content>
            <Text variant="bodyMedium">
              {props.leftEyeResults
                ? props.leftEyeResults.finalRowReached
                : "Test Incomplete"}
            </Text>
          </Card.Content>
        </Card>
        <Card style={styles.resultCard}>
          <Card.Title title="Right Eye" left={iconContent} />
          <Card.Content>
            <Text variant="bodyMedium">
              {props.rightEyeResults
                ? props.rightEyeResults.finalRowReached
                : "Test Incomplete"}
            </Text>
          </Card.Content>
        </Card>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#6A0DAD", // Purple background
    padding: 20,
    width: Dimensions.get("window").width,
  },
  headerCard: {
    marginBottom: 30,
    width: 460,
    backgroundColor: "#FFFFFF", // White background for header card
    borderRadius: 10,
  },
  headerText: {
    textAlign: "center",
    fontWeight: "bold",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    maxWidth: 460,
  },
  resultCard: {
    width: 200,
    backgroundColor: "#FFFFFF", // White background for result cards
    borderRadius: 10,
  },
});
