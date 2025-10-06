import "react-native-gesture-handler";
import "react-native-reanimated";
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";
import { enableScreens } from "react-native-screens";
import { SafeAreaProvider } from "react-native-safe-area-context";
import HomeScreen from "./src/screens/HomeScreen";
import QrScanScreen from "./src/screens/QrScanScreen";
import RentActiveScreen from "./src/screens/RentActiveScreen";
import { AppProvider } from "./src/context/AppContext";
import ProfileScreen from "./src/screens/ProfileScreen";
import WalletScreen from "./src/screens/WalletScreen";
import PaymentMethodsScreen from "./src/screens/PaymentMethodsScreen";

enableScreens();

export type RootStackParamList = {
  Auth: undefined;
  MainTabs: undefined;
  QrScan: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tabs = createBottomTabNavigator();

function MainTabs() {
  return (
    <Tabs.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#B7D516",
        tabBarInactiveTintColor: "#8E8E8E",
        tabBarStyle: { backgroundColor: "#FFFFFF", borderTopColor: "#FFFFFF" },
        tabBarIcon: ({ color, size }) => {
          const map: Record<string, keyof typeof Ionicons.glyphMap> = {
            Home: "home-outline",
            QrScan: "qr-code-outline",
            Rent: "flash-outline",
            Profile: "person-circle-outline",
          };
          const name = map[route.name] ?? "ellipse-outline";
          return <Ionicons name={name} size={size} color={color} />;
        },
      })}
    >
      <Tabs.Screen name="Home" component={HomeScreen} options={{ title: "Inicio" }} />
      <Tabs.Screen name="QrScan" component={QrScanScreen} options={{ title: "Escanear" }} />
      <Tabs.Screen name="Rent" component={RentActiveScreen} options={{ title: "Renta" }} />
      <Tabs.Screen name="Profile" component={ProfileScreen} options={{ title: "Perfil" }} />
    </Tabs.Navigator>
  );
}

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = React.useState(true);

  return (
    <SafeAreaProvider>
      <AppProvider>
        <NavigationContainer>
          <StatusBar style="auto" />
          <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="MainTabs" component={MainTabs} />
            <Stack.Screen name="Wallet" component={WalletScreen} />
            <Stack.Screen name="PaymentMethods" component={PaymentMethodsScreen} />
          </Stack.Navigator>
        </NavigationContainer>
      </AppProvider>
    </SafeAreaProvider>
  );
}


