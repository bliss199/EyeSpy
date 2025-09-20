import { View, StyleSheet } from "react-native";

import { Button, Icon, Text } from "react-native-paper";

interface Props {
  onStartTest: () => void;
}

export function EyeSpyLandingPage(props: Props) {
  return (
    <>
      <View style={styles.container}>
        <View style={{marginBottom: 30}}>
          <Icon source="emoticon-cool-outline" size={40} color="#888" />
        </View>
        <Text variant="displayLarge" style={{ marginBottom: 60, color: '#CCC' }}>
          EyeSpy
        </Text>

        <Button icon="glasses" mode="contained" onPress={props.onStartTest}>
          Take The Test
        </Button>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#4B0082",
    width: "100%",
    padding: 20,
  },
});
