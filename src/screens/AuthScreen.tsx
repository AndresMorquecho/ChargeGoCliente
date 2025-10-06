import React from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

type Props = { onSuccess: () => void };

export default function AuthScreen({ onSuccess }: Props) {
  const [email, setEmail] = React.useState("admin");
  const [password, setPassword] = React.useState("123");
  const [error, setError] = React.useState<string | null>(null);

  const handleLogin = () => {
    if (email === "admin" && password === "123") {
      onSuccess();
    } else {
      setError("Credenciales inválidas");
    }
  };

  return (
    <LinearGradient colors={["#0a84ff", "#00C853"]} style={styles.container}>
      <SafeAreaView style={{width:'100%'}} edges={["top"]}>
      </SafeAreaView>
      <View style={styles.header}>
        <Image source={{ uri: "https://dummyimage.com/200x200/007AFF/ffffff&text=CG" }} style={styles.logo} />
        <Text style={styles.title}>ChargeGo</Text>
        <Text style={styles.subtitle}>Cliente</Text>
      </View>

      <View style={styles.card}>
        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholder="Correo"
          placeholderTextColor="#8e8e93"
          style={styles.input}
          autoCapitalize="none"
        />
        <TextInput
          value={password}
          onChangeText={setPassword}
          placeholder="Contraseña"
          placeholderTextColor="#8e8e93"
          style={styles.input}
          secureTextEntry
        />
        {error ? <Text style={styles.error}>{error}</Text> : null}

        <TouchableOpacity style={styles.primaryBtn} onPress={handleLogin}>
          <Text style={styles.primaryText}>Ingresar</Text>
        </TouchableOpacity>

        <View style={{ height: 12 }} />
        <TouchableOpacity style={styles.googleBtn} onPress={() => {}}>
          <Ionicons name="logo-google" size={18} color="#0b0b0f" />
          <Text style={styles.googleText}>Continuar con Google</Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  header: { alignItems: "center", marginBottom: 24 },
  logo: { width: 80, height: 80, borderRadius: 20, marginBottom: 8 },
  title: { color: "#ffffff", fontSize: 28, fontWeight: "700" },
  subtitle: { color: "#ffffff", opacity: 0.9 },
  card: {
    width: "88%",
    backgroundColor: "#ffffff",
    padding: 16,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 4,
  },
  input: {
    backgroundColor: "#f2f2f7",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
    color: "#0b0b0f",
    marginBottom: 12,
  },
  primaryBtn: { backgroundColor: "#007AFF", padding: 14, borderRadius: 12, alignItems: "center" },
  primaryText: { color: "#fff", fontWeight: "700" },
  googleBtn: { backgroundColor: "#e9ecef", padding: 12, borderRadius: 12, alignItems: "center", flexDirection: "row", justifyContent: "center", gap: 8 },
  googleText: { color: "#0b0b0f", fontWeight: "600", marginLeft: 8 },
  error: { color: "#ff3b30", marginBottom: 8 },
});



