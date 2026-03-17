import React, { useContext, useMemo, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ListRenderItem,
  Pressable,
  Dimensions,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { SubscriptionContext } from "../context/SubscriptionContext";
import {
  MeditationCard,
  type Meditation,
} from "../components/MeditationCard";
import { MoodSelector } from "../components/MoodSelector";
import { generateAffirmation, type Mood } from "../utils/ai";

type RootStackParamList = {
  Paywall: undefined;
  MeditationsUnlocked: undefined;
};

type Props = NativeStackScreenProps<RootStackParamList, "MeditationsUnlocked">;

const { width } = Dimensions.get("window");

const allMeditations: Omit<Meditation, "locked">[] = [
  {
    id: "sunrise",
    title: "Утренний фокус",
    duration: "10 мин",
    gradient: ["#e8a87c", "#c38d6a"] as [string, string],
  },
  {
    id: "deep-calm",
    title: "Глубокое расслабление тела",
    duration: "18 мин",
    gradient: ["#5d7a9e", "#2d3a4f"] as [string, string],
  },
  {
    id: "evening-reset",
    title: "Вечерний детокс от мыслей",
    duration: "15 мин",
    gradient: ["#4a5568", "#1a202c"] as [string, string],
  },
  {
    id: "sleep-waves",
    title: "Звук океана для сна",
    duration: "25 мин",
    gradient: ["#2c5282", "#1a365d"] as [string, string],
  },
];

export const MeditationsScreen: React.FC<Props> = ({ navigation }) => {
  const { isSubscribed } = useContext(SubscriptionContext);
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);
  const [affirmation, setAffirmation] = useState<string | null>(null);
  const [loadingAffirmation, setLoadingAffirmation] = useState(false);

  const data: Meditation[] = useMemo(
    () =>
      allMeditations.map((item, index) => ({
        ...item,
        locked: !isSubscribed && index > 1,
      })),
    [isSubscribed]
  );

  const handlePressCard = (item: Meditation) => {
    if (item.locked) {
      navigation.navigate("Paywall");
      return;
    }
    // Для прототипа просто показываем тост/алерт в реальном приложении
    // Здесь можно подключить проигрывание аудио.
  };

  const handleGenerateAffirmation = async () => {
    if (!selectedMood) {
      return;
    }
    try {
      setLoadingAffirmation(true);
      const text = await generateAffirmation(selectedMood);
      setAffirmation(text);
    } finally {
      setLoadingAffirmation(false);
    }
  };

  const renderItem: ListRenderItem<Meditation> = ({ item }) => (
    <MeditationCard
      item={item}
      onPress={() => handlePressCard(item)}
      style={{ marginBottom: 16 }}
    />
  );

  return (
    <SafeAreaView
      style={styles.safeArea}
      edges={["top", "left", "right"]}
    >
      <View style={styles.container}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.appLabel}>ZenPulse</Text>
            <Text style={styles.screenTitle}>Медитации</Text>
          </View>
          {isSubscribed ? (
            <View style={styles.pill}>
              <Text style={styles.pillText}>Premium</Text>
            </View>
          ) : (
            <Pressable
              onPress={() => navigation.navigate("Paywall")}
              style={styles.pill}
            >
              <Text style={styles.pillText}>Разблокировать</Text>
            </Pressable>
          )}
        </View>

        <View style={styles.aiCard}>
          <Text style={styles.aiTitle}>AI настрой дня</Text>
          <Text style={styles.aiSubtitle}>
            Выбери своё состояние — и ZenPulse сгенерирует мягкую аффирмацию на сегодня.
          </Text>

          <MoodSelector value={selectedMood} onChange={setSelectedMood} />

          <Pressable
            onPress={handleGenerateAffirmation}
            disabled={!selectedMood || loadingAffirmation}
            style={({ pressed }: { pressed: boolean }) => [
              styles.aiButton,
              (!selectedMood || loadingAffirmation) && styles.aiButtonDisabled,
              pressed && !loadingAffirmation && selectedMood && styles.aiButtonPressed,
            ]}
          >
            {loadingAffirmation ? (
              <ActivityIndicator color="#050714" />
            ) : (
              <Text style={styles.aiButtonText}>Сгенерировать аффирмацию</Text>
            )}
          </Pressable>

          {affirmation && (
            <View style={styles.affirmationBox}>
              <Text style={styles.affirmationLabel}>Твой настрой на сегодня</Text>
              <Text style={styles.affirmationText}>{affirmation}</Text>
            </View>
          )}
        </View>

        <FlatList
          data={data}
          keyExtractor={(item: Meditation) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#050714",
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
    marginBottom: 18,
  },
  appLabel: {
    fontSize: 13,
    color: "rgba(255,255,255,0.6)",
  },
  screenTitle: {
    marginTop: 2,
    fontSize: width < 380 ? 22 : 24,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  pill: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: "rgba(158,231,191,0.16)",
  },
  pillText: {
    color: "#9EE7BF",
    fontSize: 12,
    fontWeight: "600",
  },
  aiCard: {
    borderRadius: 24,
    padding: 16,
    backgroundColor: "rgba(255,255,255,0.04)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    marginBottom: 16,
  },
  aiTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
    marginBottom: 4,
  },
  aiSubtitle: {
    fontSize: 13,
    lineHeight: 18,
    color: "rgba(255,255,255,0.72)",
    marginBottom: 14,
  },
  aiButton: {
    marginTop: 12,
    borderRadius: 999,
    paddingVertical: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#9EE7BF",
  },
  aiButtonDisabled: {
    backgroundColor: "rgba(158,231,191,0.35)",
  },
  aiButtonPressed: {
    transform: [{ scale: 0.97 }],
  },
  aiButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#050714",
  },
  affirmationBox: {
    marginTop: 14,
    padding: 12,
    borderRadius: 16,
    backgroundColor: "rgba(0,0,0,0.35)",
  },
  affirmationLabel: {
    fontSize: 12,
    color: "rgba(255,255,255,0.6)",
    marginBottom: 4,
  },
  affirmationText: {
    fontSize: 14,
    lineHeight: 19,
    color: "#FFFFFF",
  },
  listContent: {
    paddingBottom: 28,
  },
});

export default MeditationsScreen;

