import React, { useMemo, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import {
  SubscriptionContext,
  type SubscriptionContextValue,
} from "./src/context/SubscriptionContext";
import PaywallScreen from "./src/screens/PaywallScreen";
import MeditationsScreen from "./src/screens/MeditationsScreen";

export type RootStackParamList = {
  Paywall: undefined;
  MeditationsUnlocked: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const App: React.FC = () => {
  const [isSubscribed, setIsSubscribed] = useState<boolean>(false);

  const subscriptionValue: SubscriptionContextValue = useMemo(
    () => ({ isSubscribed, setIsSubscribed }),
    [isSubscribed]
  );

  return (
    <SubscriptionContext.Provider value={subscriptionValue}>
      <NavigationContainer>
        <StatusBar style="light" />
        <Stack.Navigator
          initialRouteName="Paywall"
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: "#050714" },
          }}
        >
          <Stack.Screen name="Paywall" component={PaywallScreen} />
          <Stack.Screen
            name="MeditationsUnlocked"
            component={MeditationsScreen}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SubscriptionContext.Provider>
  );
};

export default App;

