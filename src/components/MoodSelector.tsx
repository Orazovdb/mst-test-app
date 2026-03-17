import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import type { Mood } from "../utils/ai";

type Props = {
  value: Mood | null;
  onChange: (mood: Mood) => void;
};

const MOODS: { key: Mood; label: string; emoji: string }[] = [
  { key: "positive", label: "Спокойно", emoji: "😊" },
  { key: "neutral", label: "Нормально", emoji: "😌" },
  { key: "stressed", label: "Напряжённо", emoji: "😵" },
];

export const MoodSelector: React.FC<Props> = ({ value, onChange }) => {
  return (
    <View style={styles.container}>
      {MOODS.map((mood) => {
        const isActive = value === mood.key;
        return (
          <Pressable
            key={mood.key}
            onPress={() => onChange(mood.key)}
            style={({ pressed }) => [
              styles.chip,
              isActive && styles.chipActive,
              pressed && styles.chipPressed,
            ]}
          >
            <Text style={styles.emoji}>{mood.emoji}</Text>
            <Text style={[styles.label, isActive && styles.labelActive]}>
              {mood.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  chip: {
    flex: 1,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    paddingVertical: 10,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.04)",
  },
  chipActive: {
    backgroundColor: "rgba(158, 231, 191, 0.18)",
    borderColor: "rgba(158, 231, 191, 0.9)",
  },
  chipPressed: {
    transform: [{ scale: 0.98 }],
  },
  emoji: {
    fontSize: 18,
    marginRight: 6,
  },
  label: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 13,
    fontWeight: "500",
  },
  labelActive: {
    color: "#FFFFFF",
  },
});

