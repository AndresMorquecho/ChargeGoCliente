import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Animated, TextInput, Modal, Alert } from "react-native";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useApp } from "../context/AppContext";
import { Colors } from "../ui/colors";

export default function QrScanScreen() {
  const navigation = useNavigation<any>();
  const { card, setCard, startRental, isRegistered, setRegistered } = useApp();
  const anim = React.useRef(new Animated.Value(0)).current;
  const [step, setStep] = React.useState<"scanning" | "register" | "confirm" | "card" | "done">("scanning");
  const [form, setForm] = React.useState({ holderName: "", number: "", expiry: "", cvv: "" });
  const [email, setEmail] = React.useState("");
  const [code, setCode] = React.useState("");
  useFocusEffect(
    React.useCallback(() => {
      // Resetear flujo cada vez que se entra a Escanear
      setStep("scanning");
      setEmail("");
      setCode("");
      setForm({ holderName: "", number: "", expiry: "", cvv: "" });
      return () => {};
    }, [])
  );


  React.useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(anim, { toValue: 1, duration: 900, useNativeDriver: true }),
        Animated.timing(anim, { toValue: 0, duration: 900, useNativeDriver: true }),
      ])
    ).start();
  }, [anim]);

  const translateY = anim.interpolate({ inputRange: [0, 1], outputRange: [0, 20] });

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: Colors.bg }]} edges={["top"]}>
      <Text style={styles.title}>{step === "scanning" ? "Escanear QR (Simulado)" : step === "register" ? "Registro" : step === "confirm" ? "Confirmar renta" : step === "card" ? "Agregar tarjeta" : "Listo"}</Text>
      <View style={styles.scannerBox}>
        <Animated.View style={[styles.scannerLine, { transform: [{ translateY }] }]} />
      </View>
      {step === "scanning" && (
        <>
          <Text style={styles.hint}>Escaneando código QR…</Text>
          <TouchableOpacity style={styles.btn} onPress={() => setStep(isRegistered ? "confirm" : "register")}>
            <Text style={styles.btnText}>Simular escaneo exitoso</Text>
          </TouchableOpacity>
        </>
      )}

      {step === "register" && (
        <View style={{ width: "100%", paddingHorizontal: 16 }}>
          <Text style={[styles.hint, { marginBottom: 8 }]}>Regístrate para continuar</Text>
          <TouchableOpacity style={[styles.btn,{backgroundColor:'#e0e0e0'}]} onPress={()=>{ setRegistered(true); setStep("confirm"); }}>
            <Text style={{color:'#0b0b0f', fontWeight:'700'}}>Continuar con Google</Text>
          </TouchableOpacity>
          <View style={{height:8}} />
          <TextInput placeholder="Correo" value={email} onChangeText={setEmail} style={styles.input} autoCapitalize="none" />
          <TouchableOpacity style={styles.btn} onPress={()=>{ setCode("123456"); setTimeout(()=> setStep("confirm"), 600); }}>
            <Text style={styles.btnText}>Registrarse con correo</Text>
          </TouchableOpacity>
        </View>
      )}

      {step === "confirm" && (
        <>
          <Text style={styles.hint}>¿Deseas iniciar la renta en "Estación seleccionada"?</Text>
          {code ? <Text style={{marginTop:8, color:'#FFFFFF'}}>Código enviado: {code} (autocompletado)</Text> : null}
          <TouchableOpacity style={styles.btn} onPress={() => setStep(card ? "done" : "card")}>
            <Text style={styles.btnText}>Confirmar</Text>
          </TouchableOpacity>
        </>
      )}

      {step === "card" && (
        <View style={{ width: "100%", paddingHorizontal: 16 }}>
          <Text style={[styles.hint, { marginBottom: 8 }]}>Ingresa tu tarjeta para continuar</Text>
          <TextInput placeholder="Nombre en la tarjeta" value={form.holderName} onChangeText={(t)=>setForm({...form, holderName:t})} style={styles.input} />
          <TextInput placeholder="Número" value={form.number} onChangeText={(t)=>setForm({...form, number:t})} style={styles.input} keyboardType="numeric" />
          <View style={{ flexDirection: "row", gap: 8 }}>
            <TextInput placeholder="MM/YY" value={form.expiry} onChangeText={(t)=>setForm({...form, expiry:t})} style={[styles.input, { flex:1 }]} />
            <TextInput placeholder="CVV" value={form.cvv} onChangeText={(t)=>setForm({...form, cvv:t})} style={[styles.input, { flex:1 }]} secureTextEntry />
          </View>
          <TouchableOpacity style={styles.btn} onPress={() => { setCard(form as any); setStep("done"); }}>
            <Text style={styles.btnText}>Guardar tarjeta</Text>
          </TouchableOpacity>
        </View>
      )}

      {step === "done" && (
        <>
          <Text style={styles.hint}>Cargador rentado con éxito</Text>
          <TouchableOpacity style={styles.btn} onPress={() => { startRental("Estación seleccionada"); navigation.navigate("Rent"); }}>
            <Text style={styles.btnText}>Ir a Renta Activa</Text>
          </TouchableOpacity>
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", padding: 16 },
  title: { fontSize: 18, fontWeight: "800", marginBottom: 16, color: Colors.text },
  scannerBox: { width: 260, height: 260, borderWidth: 2, borderColor: Colors.accent, borderRadius: 16, overflow: "hidden", justifyContent: "center", backgroundColor: Colors.card },
  scannerLine: { height: 2, backgroundColor: Colors.accent },
  hint: { marginTop: 16, textAlign: "center", color: Colors.text, opacity: 0.75 },
  input: { backgroundColor: Colors.card, padding: 12, borderRadius: 10, borderWidth: 1, borderColor: Colors.border, marginBottom: 8, color: Colors.text },
  btn: { marginTop: 24, backgroundColor: Colors.btn, paddingVertical: 12, paddingHorizontal: 16, borderRadius: 12 },
  btnText: { color: Colors.btnText, fontWeight: "700" },
});



