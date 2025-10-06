import React from "react";
import { View, Text, FlatList, StyleSheet, Modal, TouchableOpacity } from "react-native";
import rentals from "../store/rentals.json";

type Rental = {
  id: string;
  stationStart: string;
  stationEnd?: string;
  durationMin: number;
  date: string; // ISO
  status: "activa" | "devuelta";
  amount: number;
};

export default function HistoryScreen() {
  const [selected, setSelected] = React.useState<Rental | null>(null);

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <FlatList
        data={(rentals as Rental[]).sort((a,b)=> (a.date < b.date ? 1 : -1))}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.stationStart} → {item.stationEnd ?? "—"}</Text>
            <Text style={styles.sub}>{new Date(item.date).toLocaleString()}</Text>
            <Text style={styles.row}>Duración: {item.durationMin} min  ·  Estado: {item.status}</Text>
            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
              <Text style={styles.amount}>${item.amount.toFixed(2)}</Text>
              <TouchableOpacity onPress={() => setSelected(item)}><Text style={styles.link}>Ver detalle</Text></TouchableOpacity>
            </View>
          </View>
        )}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
      />

      <Modal visible={!!selected} transparent animationType="fade" onRequestClose={() => setSelected(null)}>
        <View style={styles.modalBg}>
          <View style={styles.modalCard}>
            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
              <Text style={styles.modalTitle}>Detalle de renta</Text>
              <TouchableOpacity onPress={() => setSelected(null)}><Text style={styles.link}>Cerrar</Text></TouchableOpacity>
            </View>
            <Text style={styles.modalText}>Inicio: {selected?.stationStart}</Text>
            <Text style={styles.modalText}>Fin: {selected?.stationEnd ?? "—"}</Text>
            <Text style={styles.modalText}>Duración: {selected?.durationMin} min</Text>
            <Text style={styles.modalText}>Fecha: {selected ? new Date(selected.date).toLocaleString() : ""}</Text>
            <Text style={styles.modalText}>Estado: {selected?.status}</Text>
            <Text style={styles.modalText}>Monto: ${selected?.amount.toFixed(2)}</Text>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: "#fff", borderRadius: 12, padding: 14, shadowColor: "#000", shadowOpacity: 0.06, shadowRadius: 8, elevation: 2 },
  title: { fontWeight: "800", color: "#0b0b0f" },
  sub: { color: "#61656b", marginTop: 4 },
  row: { color: "#0b0b0f", marginTop: 6 },
  amount: { fontWeight: "800", color: "#0b0b0f" },
  link: { color: "#007AFF", fontWeight: "700" },
  modalBg: { flex: 1, backgroundColor: "rgba(0,0,0,0.25)", justifyContent: "center", padding: 16 },
  modalCard: { backgroundColor: "#fff", padding: 16, borderRadius: 16 },
  modalTitle: { fontSize: 18, fontWeight: "800", marginBottom: 8 },
  modalText: { marginBottom: 6, color: "#0b0b0f" },
});



