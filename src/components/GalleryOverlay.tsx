import { Image, Pressable, Text, View, StyleSheet } from "react-native";
import { useState } from "react";

type Props = {
  photos: string[];
  onClose: () => void;
};

export default function GalleryOverlay({ photos, onClose }: Props) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const toggle = (selectedPhoto: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(selectedPhoto)) next.delete(selectedPhoto);
      else next.add(selectedPhoto);
      return next;
    });
  };

  return (
    <View style={styles.overlay}>
      <View style={styles.header}>
        <Pressable onPress={onClose}>
          <Text style={styles.counter}>X</Text>
        </Pressable>
        <Text style={styles.counter}>
          {index + 1} / {photos.length}
        </Text>
      </View>

      <View style={styles.main}>
        <Image
          style={styles.big}
          source={{ uri: photos[index] }}
          resizeMode="contain"
        />
      </View>

      <View style={styles.carossel}>
        {photos.map((uri, i) => (
          <Pressable key={i} onPress={() => setIndex(i)}>
            <Image
              style={[styles.chip, i === index && styles.chipActive]}
              source={{ uri: uri }}
            />
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "#000",
    zIndex: 100000,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 60,
    paddingHorizontal: 18,
  },
  main: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  counter: {
    color: "#f5f5f7",
    fontSize: 14,
    fontWeight: "600",
  },
  big: {
    width: "100%",
    height: "100%",
    borderRadius: 12,
  },
  carossel: { flexDirection: "row", gap: 8, padding: 16 },
  chip: {
    width: 56,
    height: 56,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "transparent",
  },
  chipActive: { borderColor: "#ffd60a" },
});
