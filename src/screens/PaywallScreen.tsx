import React, { useContext, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  Dimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { SubscriptionContext } from "../context/SubscriptionContext";

type RootStackParamList = {
  Paywall: undefined;
  MeditationsUnlocked: undefined;
};

type Props = NativeStackScreenProps<RootStackParamList, "Paywall">;

const { width } = Dimensions.get("window");

const BENEFITS = [
  "Полный доступ ко всем медитациям ZenPulse",
  "Ежедневные AI-аффирмации под твоё настроение",
  "Оффлайн режим для любимых сессий",
  "Эксклюзивные soundscape-треки для сна",
];

type PlanId = "monthly" | "yearly";

export const PaywallScreen: React.FC<Props> = ({ navigation }) => {
  const { setIsSubscribed } = useContext(SubscriptionContext);
  const [selectedPlan, setSelectedPlan] = useState<PlanId>("yearly");

  const handleContinue = () => {
    // Имитация успешной покупки
    setIsSubscribed(true);
    navigation.replace("MeditationsUnlocked");
  };

  return (
    <LinearGradient
      colors={["#050714", "#050714"]}
      style={styles.gradient}
    >
      <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.badge}>
            <Ionicons name="sparkles" size={16} color="#050714" />
            <Text style={styles.badgeText}>ZenPulse Premium</Text>
          </View>

          <Text style={styles.title}>Медитация, которая подстраивается под тебя</Text>
          <Text style={styles.subtitle}>
            Разблокируй персональные сессии, AI-аффирмации и звук природы для глубокого отдыха.
          </Text>

          <View style={styles.benefitsCard}>
            {BENEFITS.map((benefit) => (
              <View key={benefit} style={styles.benefitRow}>
                <View style={styles.checkIcon}>
                  <Ionicons name="checkmark" size={14} color="#050714" />
                </View>
                <Text style={styles.benefitText}>{benefit}</Text>
              </View>
            ))}
          </View>

          <View style={styles.planRow}>
            <PlanCard
              id="monthly"
              label="Месяц"
              price="7,99 $"
              note="Отменить можно в любой момент"
              selected={selectedPlan === "monthly"}
              onSelect={setSelectedPlan}
            />
            <PlanCard
              id="yearly"
              label="Год"
              price="59,99 $"
              note="Экономия 37% • Рекомендуем"
              highlight
              selected={selectedPlan === "yearly"}
              onSelect={setSelectedPlan}
            />
          </View>

          <Pressable style={styles.primaryButton} onPress={handleContinue}>
            <Text style={styles.primaryButtonText}>Попробовать бесплатно 7 дней</Text>
          </Pressable>

          <Text style={styles.legalText}>
            Бесплатный период 7 дней, затем списание по тарифу {selectedPlan === "monthly" ? "Месяц" : "Год"}.
            Отменить можно в настройках подписок.
          </Text>

          <View style={styles.footerLinks}>
            <Text style={styles.footerLinkText}>Восстановить покупку</Text>
            <View style={styles.dot} />
            <Text style={styles.footerLinkText}>Условия</Text>
            <View style={styles.dot} />
            <Text style={styles.footerLinkText}>Политика конфиденциальности</Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

type PlanCardProps = {
  id: PlanId;
  label: string;
  price: string;
  note: string;
  highlight?: boolean;
  selected: boolean;
  onSelect: (id: PlanId) => void;
};

const PlanCard: React.FC<PlanCardProps> = ({
  id,
  label,
  price,
  note,
  highlight,
  selected,
  onSelect,
}) => {
  return (
    <Pressable
      onPress={() => onSelect(id)}
      style={({ pressed }) => [
        styles.planCard,
        highlight && styles.planCardHighlight,
        selected && styles.planCardSelected,
        pressed && styles.planCardPressed,
      ]}
    >
      {highlight && (
        <View style={styles.recommendBadge}>
          <Text style={styles.recommendBadgeText}>Популярный выбор</Text>
        </View>
      )}
      <View style={styles.planHeaderRow}>
        <Text style={styles.planLabel}>{label}</Text>
        <Text style={styles.planPrice}>{price}</Text>
      </View>
      <Text style={styles.planNote}>{note}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 24,
    paddingBottom: 28,
    paddingHorizontal: 20,
  },
  badge: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: "#9EE7BF",
    marginBottom: 18,
  },
  badgeText: {
    marginLeft: 6,
    fontSize: 13,
    fontWeight: "600",
    color: "#050714",
  },
  title: {
    fontSize: 26,
    lineHeight: 30,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
    color: "rgba(255,255,255,0.75)",
    marginBottom: 22,
  },
  benefitsCard: {
    borderRadius: 24,
    padding: 16,
    backgroundColor: "rgba(255,255,255,0.04)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
    marginBottom: 24,
  },
  benefitRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 10,
  },
  benefitText: {
    color: "rgba(255,255,255,0.9)",
    fontSize: 14,
    flex: 1,
  },
  checkIcon: {
    width: 22,
    height: 22,
    borderRadius: 999,
    backgroundColor: "#9EE7BF",
    alignItems: "center",
    justifyContent: "center",
  },
  planRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 18,
  },
  planCard: {
    flex: 1,
    borderRadius: 20,
    padding: 14,
    backgroundColor: "rgba(7,10,30,0.98)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    minHeight: width < 380 ? 90 : 104,
    overflow: "hidden",
  },
  planCardHighlight: {
    borderColor: "rgba(158,231,191,0.9)",
    backgroundColor: "rgba(6, 16, 28, 1)",
  },
  planCardSelected: {
    shadowColor: "#9EE7BF",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.7,
    shadowRadius: 18,
  },
  planCardPressed: {
    transform: [{ scale: 0.97 }],
  },
  planHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  planLabel: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
  },
  planPrice: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  planNote: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 12,
  },
  recommendBadge: {
    position: "absolute",
    top: 10,
    right: 10,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
    backgroundColor: "rgba(158,231,191,0.2)",
  },
  recommendBadgeText: {
    color: "#9EE7BF",
    fontSize: 11,
    fontWeight: "600",
  },
  primaryButton: {
    marginTop: 4,
    borderRadius: 999,
    backgroundColor: "#9EE7BF",
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryButtonText: {
    color: "#050714",
    fontSize: 15,
    fontWeight: "700",
  },
  legalText: {
    marginTop: 10,
    fontSize: 11,
    lineHeight: 16,
    color: "rgba(255,255,255,0.6)",
  },
  footerLinks: {
    marginTop: 18,
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 6,
  },
  footerLinkText: {
    fontSize: 11,
    color: "rgba(255,255,255,0.7)",
    textDecorationLine: "underline",
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.4)",
  },
});

export default PaywallScreen;

