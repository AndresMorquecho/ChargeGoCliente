import React from "react";
import { View, Text, FlatList, Modal, TouchableOpacity, StyleSheet, ActivityIndicator } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "../ui/colors";
import stations from "../store/stations.json";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useApp } from "../context/AppContext";

type Station = {
  id: string;
  name: string;
  city: string;
  address: string;
  distanceKm: number;
  capacity: number;
  available: number;
  inUse: number;
  damaged: number;
  online: boolean;
};

function StationCard({ item, onDetail }: { item: Station; onDetail: () => void }) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{item.name}</Text>
      <Text style={styles.cardSub}>{item.online ? "🟢 En servicio" : "🔴 Estación fuera de servicio"}</Text>
      <Text style={styles.cardSub}>{item.address} • {item.city}</Text>
      <Text style={styles.cardLine}>A {formatDistance(item.distanceKm)}</Text>
      <Text style={styles.cardLine}>Disponibles: {item.available}</Text>
      <View style={{ flexDirection: "row", gap: 8, marginTop: 12 }}>
        <TouchableOpacity style={styles.btnPrimary} onPress={onDetail}><Text style={styles.btnPrimaryText}>Ver detalles</Text></TouchableOpacity>
      </View>
    </View>
  );
}

function formatDistance(km: number) {
  if (km < 1) return `${Math.round(km * 1000)} m de ti`;
  return `${km.toFixed(1)} km de ti`;
}

export default function HomeScreen() {
  const [selected, setSelected] = React.useState<Station | null>(null);
  const [loadingNearby, setLoadingNearby] = React.useState(false);
  const [updatedBanner, setUpdatedBanner] = React.useState(false);
  const navigation = useNavigation<any>();
  const { startRental } = useApp();

  return (
    <SafeAreaView style={{ flex: 1, padding: 16, paddingBottom: 24, backgroundColor: Colors.bg }} edges={["top"]}>
      <View style={{flexDirection:"row", justifyContent:"space-between", alignItems:"center", marginTop: 12, marginBottom: 12}}>
        <Text style={{fontSize:24, fontWeight:"900", color: Colors.text, lineHeight:30}}>
          Estaciones cercanas
          {"\n"}
          a tu ubicación
        </Text>
        <TouchableOpacity
          onPress={() => { setLoadingNearby(true); setTimeout(()=>{ setLoadingNearby(false); setUpdatedBanner(true); setTimeout(()=>setUpdatedBanner(false), 2000); }, 2000); }}
          accessibilityLabel="Refrescar estaciones cercanas"
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          style={{ padding: 6 }}
        >
          <Ionicons name="refresh-outline" size={22} color={Colors.accent} />
        </TouchableOpacity>
      </View>
      <Text style={{ color: Colors.text, opacity: 0.75, marginBottom: 10 }}>Escanea el código QR en la estación más cercana para rentar un cargador rápidamente.</Text>
      {updatedBanner && (
        <View style={{ backgroundColor: '#e6f7ed', padding: 10, borderRadius: 12, marginBottom: 10, borderWidth:1, borderColor:'#b7ebc6' }}>
          <Text style={{ color:'#2f8f46', fontWeight:'700' }}>✅ Estaciones actualizadas correctamente.</Text>
        </View>
      )}
      <FlatList
        data={stations as Station[]}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <StationCard
            item={item}
            onDetail={() => setSelected(item)}
          />
        )}
        ItemSeparatorComponent={() => <View style={{ height: 16 }} />}
      />

      <Modal visible={!!selected} transparent animationType="slide" onRequestClose={() => setSelected(null)}>
        <View style={styles.modalBg}>
          <View style={styles.modalCard}>
            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
              <Text style={styles.modalTitle}>{selected?.name}</Text>
              <TouchableOpacity onPress={() => setSelected(null)}><Ionicons name="close" size={22} /></TouchableOpacity>
            </View>
            <Text style={styles.modalText}>{selected?.address} • {selected?.city}</Text>
            <Text style={styles.modalText}>Descripción: Punto de carga portátil con múltiples compartimentos.</Text>
            <Text style={styles.modalText}>Dirección: {selected?.address}, {selected?.city}</Text>
            <Text style={styles.modalText}>Estado: {selected?.online ? "Online" : "Offline"}</Text>
          </View>
        </View>
      </Modal>
      <Modal visible={loadingNearby} transparent animationType="fade" onRequestClose={() => setLoadingNearby(false)}>
        <View style={{ flex:1, backgroundColor:'rgba(0,0,0,0.25)', justifyContent:'center', padding:16 }}>
          <View style={{ backgroundColor: Colors.white, padding:16, borderRadius:16, alignItems:'center' }}>
            <ActivityIndicator color={Colors.black} />
            <Text style={{ marginTop:10, color: Colors.black, fontWeight:'700', textAlign:'center' }}>Buscando estaciones disponibles cerca de ti...</Text>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: Colors.card, borderRadius: 16, padding: 16, shadowColor: "#000", shadowOpacity: 0.05, shadowRadius: 6, elevation: 1, borderWidth:1, borderColor: Colors.border },
  cardTitle: { fontSize: 16, fontWeight: "700", color: Colors.text },
  cardSub: { color: Colors.text, opacity: 0.8, marginTop: 4 },
  cardLine: { color: Colors.text, marginTop: 6 },
  btnGhost: { paddingVertical: 10, paddingHorizontal: 12, borderRadius: 12, borderWidth: 1, borderColor: Colors.border },
  btnGhostText: { color: Colors.text, fontWeight: "700" },
  btnPrimary: { backgroundColor: Colors.btn, paddingVertical: 10, paddingHorizontal: 12, borderRadius: 12 },
  btnPrimaryText: { color: Colors.btnText, fontWeight: "700" },
  modalBg: { flex: 1, backgroundColor: "rgba(0,0,0,0.4)", justifyContent: "flex-end" },
  modalCard: { backgroundColor: Colors.card, padding: 16, borderTopLeftRadius: 16, borderTopRightRadius: 16, borderWidth: 1, borderColor: Colors.border },
  modalTitle: { fontSize: 18, fontWeight: "800", marginBottom: 8, color: Colors.text },
  modalText: { marginBottom: 6, color: Colors.text },
});



