import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Modal, TextInput, ActivityIndicator } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useApp } from "../context/AppContext";
import { Colors } from "../ui/colors";
import { SafeAreaView } from "react-native-safe-area-context";

interface Props {
  onClose?: () => void;
}

export default function RentActiveScreen({ onClose }: Props) {
  const { activeRental, finishRental } = useApp();
  const [minutes, setMinutes] = React.useState(0);
  const [showFinish, setShowFinish] = React.useState(false);
  const [reportOpen, setReportOpen] = React.useState(false);
  const [reportType, setReportType] = React.useState<string>("");
  const [reportOther, setReportOther] = React.useState("");
  const [chargerState, setChargerState] = React.useState("Cargando");
  const [processStep, setProcessStep] = React.useState<"idle" | "processing" | "done">("idle");
  const [reportDone, setReportDone] = React.useState(false);
  const pricePerMinute = activeRental?.pricePerMinute ?? 0.1;

  React.useEffect(() => {
    if (!activeRental) return;
    const start = activeRental.startAt;
    const tick = () => {
      const diffMs = Date.now() - start;
      setMinutes(Math.floor(diffMs / 60000));
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [activeRental]);

  React.useEffect(() => {
    const states = ["Cargando", "Listo para devolver", "Cargando"];
    let i = 0;
    const id = setInterval(() => { i = (i + 1) % states.length; setChargerState(states[i]); }, 8000);
    return () => clearInterval(id);
  }, []);

  const cost = (minutes * pricePerMinute).toFixed(2);

  const askFinish = () => setShowFinish(true);
  const doFinish = () => {
    setShowFinish(false);
    // Simular proceso de cobro con modal oscuro
    setProcessStep("processing");
    setTimeout(() => {
      finishRental();
      setProcessStep("done");
      setTimeout(() => setProcessStep("idle"), 1200);
    }, 1200);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: Colors.bg }]} edges={["top"]}>
      <View style={styles.header}>
        <Text style={[styles.title, { marginTop: 12 }]}>Renta Activa</Text>
        {onClose && (
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Ionicons name="close" size={28} color={Colors.text} />
          </TouchableOpacity>
        )}
      </View>
      {!activeRental ? (
        <View style={[styles.card, { alignItems: "center", backgroundColor: Colors.card, borderRadius: 16, shadowColor: "#000", shadowOpacity: 0.05, shadowRadius: 6, elevation: 1, borderWidth: 1, borderColor: Colors.border }] }>
          <Ionicons name="flash" size={48} color="#CEF5A4" />
          <Text style={[styles.row, { textAlign: "center" }]}>Aún no tienes rentas activas. Escanea un código QR para comenzar.</Text>
        </View>
      ) : (
        <>
          <View style={[styles.card, { backgroundColor: Colors.card, borderRadius: 16, shadowColor: "#000", shadowOpacity: 0.05, shadowRadius: 6, elevation: 1, borderWidth:1, borderColor: Colors.border }] }>
            <Text style={styles.row}>Estación: {activeRental.station}</Text>
            <Text style={styles.row}>Tiempo: {formatHMS(activeRental.startAt)}</Text>
            <Text style={styles.row}>Costo estimado: ${cost}</Text>
            <Text style={styles.row}>Estado del cargador: {chargerState}</Text>
          </View>
          <TouchableOpacity style={styles.btnPrimary} onPress={askFinish}>
            <Text style={styles.btnPrimaryText}>Finalizar y devolver cargador</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.btnSecondary, { marginTop: 12 }]} onPress={() => setReportOpen(true)}>
            <Text style={styles.btnSecondaryText}>Reportar problema</Text>
          </TouchableOpacity>
        </>
      )}

      <Modal visible={showFinish} transparent animationType="fade" onRequestClose={()=>setShowFinish(false)}>
        <View style={{flex:1, backgroundColor:"rgba(0,0,0,0.25)", justifyContent:"center", padding:16}}>
          <View style={{backgroundColor: Colors.card, borderRadius:12, padding:16}}>
            <Text style={{fontWeight:"800", marginBottom:8, color: Colors.text}}>Ingrese el cargador en el puerto de devolución.</Text>
          <TouchableOpacity style={[styles.btnPrimary,{marginTop:8}]} onPress={doFinish}>
              <Text style={styles.btnPrimaryText}>Confirmar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.btnSecondary,{marginTop:8}]} onPress={()=>setShowFinish(false)}>
              <Text style={styles.btnSecondaryText}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
      <Modal visible={reportOpen} transparent animationType="fade" onRequestClose={()=>setReportOpen(false)}>
        <View style={{flex:1, backgroundColor:"rgba(0,0,0,0.25)", justifyContent:"center", padding:16}}>
          <View style={{backgroundColor: Colors.card, borderRadius:12, padding:16}}>
            <Text style={{fontWeight:"800", marginBottom:8, color: Colors.text}}>Reportar problema</Text>
            {[
              "El cargador no funciona",
              "No pude devolverlo",
              "La estación no responde",
              "El cargador se perdió",
              "Otro",
            ].map((opt) => (
              <TouchableOpacity key={opt} style={{paddingVertical:8}} onPress={()=> setReportType(opt)}>
                <Text style={{color: reportType===opt?Colors.accent:Colors.text, fontWeight: reportType===opt?"800":"600"}}>{opt}</Text>
              </TouchableOpacity>
            ))}
            {reportType === "Otro" && (
              <TextInput placeholder="Describe el problema" placeholderTextColor="#9aa0a6" value={reportOther} onChangeText={setReportOther} style={{backgroundColor: Colors.card, color: Colors.text, padding:12, borderRadius:10, borderWidth:1, borderColor: Colors.border, marginTop:8}} />
            )}
            <TouchableOpacity style={[styles.btnPrimary,{marginTop:12}]} onPress={()=>{ setReportOpen(false); setReportDone(true); setTimeout(()=> setReportDone(false), 1200); setReportType(""); setReportOther(""); }}>
              <Text style={styles.btnPrimaryText}>Enviar reporte</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.btnSecondary,{marginTop:8}]} onPress={()=>setReportOpen(false)}>
              <Text style={styles.btnSecondaryText}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

function formatHMS(startAt: number) {
  const diff = Math.max(0, Date.now() - startAt);
  const s = Math.floor(diff / 1000);
  const hh = String(Math.floor(s / 3600)).padStart(2, "0");
  const mm = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
  const ss = String(s % 60).padStart(2, "0");
  return `${hh}:${mm}:${ss}`;
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, paddingBottom: 24 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  closeButton: { padding: 4 },
  title: { fontSize: 18, fontWeight: "800", marginBottom: 16, color: Colors.text },
  card: { backgroundColor: Colors.card, padding: 16, borderRadius: 12, shadowColor: "#000", shadowOpacity: 0.05, shadowRadius: 6, elevation: 1, borderWidth:1, borderColor: Colors.border },
  row: { fontSize: 16, color: Colors.text, marginBottom: 8 },
  btnPrimary: { marginTop: 24, backgroundColor: Colors.btn, paddingVertical: 12, borderRadius: 12, alignItems: "center" },
  btnPrimaryText: { color: Colors.btnText, fontWeight: "700" },
  btnSecondary: { backgroundColor: Colors.card, paddingVertical: 12, borderRadius: 12, alignItems: "center", borderWidth:1, borderColor: Colors.border },
  btnSecondaryText: { color: Colors.text, fontWeight: '700' },
});




