import "react-native-gesture-handler";
import "react-native-reanimated";
import React, { useState, useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import { enableScreens } from "react-native-screens";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AppProvider, useApp } from "./src/context/AppContext";
import OnboardingScreen from "./src/screens/OnboardingScreen";
import AuthScreen from "./src/screens/AuthScreen";
import MapScreen from "./src/screens/MapScreen";
import CameraQRScreen from "./src/screens/CameraQRScreen";
import RentActiveScreen from "./src/screens/RentActiveScreen";
import HistoryScreen from "./src/screens/HistoryScreen";
import { Modal } from "react-native";

enableScreens();

export type RootStackParamList = {
  Onboarding: undefined;
  Auth: undefined;
  Map: undefined;
  CameraQR: undefined;
  RentActive: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

function AppNavigator() {
  const { hasSeenOnboarding, isRegistered } = useApp();
  const [showCamera, setShowCamera] = useState(false);
  const [showRentActive, setShowRentActive] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  const handleOnboardingComplete = () => {
    // El estado se actualiza en el contexto
  };

  const handleAuthSuccess = () => {
    setShowAuth(false);
    // El estado se actualiza en el contexto
  };

  const handleOpenCamera = () => {
    setShowCamera(true);
  };

  const handleScanPress = () => {
    if (isRegistered) {
      setShowCamera(true);
    } else {
      setShowAuth(true);
    }
  };

  const handleScanSuccess = (stationName: string) => {
    setShowCamera(false);
    // Abrir historial directamente para ver la renta activa
    setShowHistory(true);
  };

  const handleCloseCamera = () => {
    setShowCamera(false);
  };

  const handleCloseRentActive = () => {
    setShowRentActive(false);
  };

  const handleCloseAuth = () => {
    setShowAuth(false);
  };

  const handleCloseHistory = () => {
    setShowHistory(false);
  };

  return (
    <>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!hasSeenOnboarding ? (
          <Stack.Screen name="Onboarding">
            {(props) => <OnboardingScreen {...props} onComplete={handleOnboardingComplete} />}
          </Stack.Screen>
        ) : (
          <Stack.Screen name="Map">
            {(props) => <MapScreen {...props} onScanPress={handleScanPress} />}
          </Stack.Screen>
        )}
      </Stack.Navigator>

      {/* Auth Modal */}
      <Modal visible={showAuth} animationType="slide" presentationStyle="pageSheet">
        <AuthScreen onSuccess={handleAuthSuccess} onClose={handleCloseAuth} onOpenCamera={handleOpenCamera} />
      </Modal>

      {/* Camera Modal */}
      <Modal visible={showCamera} animationType="slide" presentationStyle="fullScreen">
        <CameraQRScreen onClose={handleCloseCamera} onSuccess={handleScanSuccess} />
      </Modal>

      {/* Rent Active Modal */}
      <Modal visible={showRentActive} animationType="slide" presentationStyle="pageSheet">
        <RentActiveScreen onClose={handleCloseRentActive} />
      </Modal>

      {/* History Modal */}
      <HistoryScreen visible={showHistory} onClose={handleCloseHistory} />
    </>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <NavigationContainer>
          <StatusBar style="auto" />
          <AppNavigator />
        </NavigationContainer>
      </AppProvider>
    </SafeAreaProvider>
  );
}
