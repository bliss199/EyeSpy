import { Text } from "react-native-paper";

interface Props {
  nextStage: (results: unknown) => void;
}

export function EyeSpyBothEyes(props: Props) {
  return (
    <Text variant="displayLarge">Both Eyes</Text>
  )
}