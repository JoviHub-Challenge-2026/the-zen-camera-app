import { Button, Pressable, StyleSheet, Text, View, Image } from "react-native";

type Props = {
  onRequest: () => void;
};

export default function PermissionGate({ onRequest }: Props) {
  return (
    <View style={styles.centered}>
      <Text>Zen Camera needs access to your camera.</Text>
      <Button title="Allow camera" onPress={onRequest} />
    </View>
  );
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
});
