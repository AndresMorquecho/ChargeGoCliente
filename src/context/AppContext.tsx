import React, { useEffect } from "react";
import AsyncStorage from '@react-native-async-storage/async-storage';

export type CardInfo = {
  holderName: string;
  number: string; // full number stored solo en mock local
  expiry: string; // MM/YY
  cvv: string;
};

export type Rental = {
  id: string;
  station: string;
  startAt: number; // epoch ms
  endAt?: number;
  pricePerMinute: number;
  amount?: number;
  status: "activa" | "finalizada";
};

type AppState = {
  card: CardInfo | null;
  setCard: (c: CardInfo | null) => void;
  isRegistered: boolean;
  setRegistered: (v: boolean) => void;
  hasSeenOnboarding: boolean;
  setHasSeenOnboarding: (v: boolean) => void;
  resetOnboarding: () => void;
  walletBalance: number;
  addBalance: (amount: number) => void;
  walletHistory: { id: string; type: 'recarga' | 'consumo'; amount: number; at: number }[];
  activeRental: Rental | null;
  startRental: (station: string) => void;
  finishRental: () => Rental | null;
  rentals: Rental[];
  addRental: (r: Rental) => void;
};

const AppContext = React.createContext<AppState | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [card, setCard] = React.useState<CardInfo | null>(null);
  const [isRegistered, setRegistered] = React.useState(false);
  const [hasSeenOnboarding, setHasSeenOnboarding] = React.useState(false);
  const [walletBalance, setWalletBalance] = React.useState(0);
  const [walletHistory, setWalletHistory] = React.useState<{ id: string; type: 'recarga' | 'consumo'; amount: number; at: number }[]>([]);
  const [activeRental, setActiveRental] = React.useState<Rental | null>(null);
  const [rentals, setRentals] = React.useState<Rental[]>([]);

  // Cargar estado de onboarding desde AsyncStorage
  useEffect(() => {
    const loadOnboardingState = async () => {
      try {
        // En desarrollo, siempre mostrar el onboarding
        // En producción, cargar desde AsyncStorage
        if (__DEV__) {
          setHasSeenOnboarding(false);
        } else {
          const value = await AsyncStorage.getItem('hasSeenOnboarding');
          if (value !== null) {
            setHasSeenOnboarding(JSON.parse(value));
          }
        }
      } catch (error) {
        console.log('Error loading onboarding state:', error);
        setHasSeenOnboarding(false);
      }
    };
    loadOnboardingState();
  }, []);

  // Guardar estado de onboarding en AsyncStorage
  const handleSetHasSeenOnboarding = async (value: boolean) => {
    try {
      await AsyncStorage.setItem('hasSeenOnboarding', JSON.stringify(value));
      setHasSeenOnboarding(value);
    } catch (error) {
      console.log('Error saving onboarding state:', error);
    }
  };

  // Resetear onboarding (para desarrollo/testing)
  const resetOnboarding = async () => {
    try {
      await AsyncStorage.removeItem('hasSeenOnboarding');
      setHasSeenOnboarding(false);
    } catch (error) {
      console.log('Error resetting onboarding state:', error);
    }
  };

  const startRental = (station: string) => {
    const rental: Rental = {
      id: `r-${Date.now()}`,
      station,
      startAt: Date.now(),
      pricePerMinute: 0.1,
      status: "activa",
    };
    setActiveRental(rental);
    setRentals((prev) => [rental, ...prev]);
  };

  const finishRental = () => {
    if (!activeRental) return null;
    const minutes = Math.max(1, Math.round((Date.now() - activeRental.startAt) / 60000));
    const amount = Number((minutes * activeRental.pricePerMinute).toFixed(2));
    const finished: Rental = { ...activeRental, endAt: Date.now(), amount, status: "finalizada" };
    setActiveRental(null);
    setRentals((prev) => prev.map((r) => (r.id === finished.id ? finished : r)));
    return finished;
  };

  const addRental = (r: Rental) => setRentals((prev) => [r, ...prev]);

  const addBalance = (amount: number) => {
    setWalletBalance((b) => b + amount);
    setWalletHistory((h) => [{ id: `w-${Date.now()}`, type: 'recarga', amount, at: Date.now() }, ...h]);
  };

  return (
    <AppContext.Provider value={{ card, setCard, isRegistered, setRegistered, hasSeenOnboarding, setHasSeenOnboarding: handleSetHasSeenOnboarding, resetOnboarding, walletBalance, addBalance, walletHistory, activeRental, startRental, finishRental, rentals, addRental }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = React.useContext(AppContext);
  if (!ctx) throw new Error("useApp debe usarse dentro de AppProvider");
  return ctx;
}



