import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ViewStyle,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

export type Meditation = {
  id: string;
  title: string;
  duration: string;
  /** Gradient colors for card background, e.g. ["#1a3a52", "#0d1b2a"] */
  gradient: [string, string];
  locked: boolean;
};

type Props = {
  item: Meditation;
  onPress: () => void;
  style?: ViewStyle;
};

export const MeditationCard: React.FC<Props> = ({ item, onPress, style }) => {
  return (
    <Pressable
      onPress={onPress}
      disabled={item.locked}
      style={({ pressed }: { pressed: boolean }) => [
        styles.container,
        style,
        pressed && !item.locked && styles.pressed,
      ]}
    >
      <LinearGradient
        colors={item.gradient}
        style={styles.gradient}
      >
        <LinearGradient
          colors={["rgba(0,0,0,0.1)", "rgba(0,0,0,0.85)"]}
          style={StyleSheet.absoluteFill}
        />
        {item.locked && (
          <View style={styles.lockBadge}>
            <Ionicons name="lock-closed" size={14} color="#fff" />
            <Text style={styles.lockText}>Только Premium</Text>
          </View>
        )}
        <View style={styles.bottomRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.title} numberOfLines={2}>
              {item.title}
            </Text>
            <Text style={styles.duration}>{item.duration}</Text>
          </View>
          {!item.locked && (
            <View style={styles.playButton}>
              <Ionicons name="play" size={18} color="#050714" />
            </View>
          )}
        </View>
      </LinearGradient>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 24,
    overflow: "hidden",
  },
  pressed: {
    transform: [{ scale: 0.98 }],
  },
  gradient: {
    height: 160,
    justifyContent: "flex-end",
    borderRadius: 24,
  },
  bottomRow: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  title: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  duration: {
    marginTop: 4,
    color: "rgba(255,255,255,0.75)",
    fontSize: 13,
  },
  playButton: {
    width: 40,
    height: 40,
    borderRadius: 999,
    backgroundColor: "#9EE7BF",
    alignItems: "center",
    justifyContent: "center",
  },
  lockBadge: {
    position: "absolute",
    top: 12,
    right: 12,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: "rgba(0,0,0,0.55)",
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  lockText: {
    color: "white",
    fontSize: 11,
    fontWeight: "500",
  },
});

