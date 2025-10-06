import React from "react";
import { View, Text, Image, TextInput, StyleSheet, TouchableOpacity, FlatList, Modal } from "react-native";
import { useApp } from "../context/AppContext";
import { Colors } from "../ui/colors";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";

export default function ProfileScreen() {
  const [name, setName] = React.useState("Administrador");
  const [email, setEmail] = React.useState("admin@chargego.com");
  const [photo, setPhoto] = React.useState("https://dummyimage.com/120x120/00C853/ffffff&text=CG");
  const navigation = useNavigation<any>();
  const { card, rentals, isRegistered, setRegistered } = useApp();
  const masked = card ? `Visa **** ${card.number.slice(-4)}` : null;
  const [reportOpen, setReportOpen] = React.useState(false);
  const [reportType, setReportType] = React.useState<string>("");
  const [reportOther, setReportOther] = React.useState("");
  const [emailReg, setEmailReg] = React.useState("");
  const [codeReg, setCodeReg] = React.useState("");

  return (
    <SafeAreaView style={{ flex: 1, padding: 16, paddingBottom: 24, backgroundColor: Colors.bg }} edges={["top"]}>
      {!isRegistered ? (
        <>
          <View style={{ alignItems: "center", marginTop: 20, marginBottom: 16 }}>
            <Image source={{ uri: photo }} style={styles.avatar} />
          </View>
          <Text style={{ color:Colors.text, fontSize:18, fontWeight:'800', marginBottom:12 }}>Regístrate para continuar</Text>
          <TouchableOpacity style={[styles.btnPrimary, { marginBottom: 12 }]} onPress={()=> setRegistered(true)}>
            <Text style={styles.btnPrimaryText}>Continuar con Google</Text>
          </TouchableOpacity>
          <View style={{height:12}} />
          <TextInput placeholder="Correo" placeholderTextColor="#B0B6C3" value={emailReg} onChangeText={setEmailReg} style={[styles.input, { marginBottom: 12 }]} autoCapitalize="none" />
          <TouchableOpacity style={[styles.btnPrimary, { marginBottom: 8 }]} onPress={()=> { setCodeReg("123456"); setTimeout(()=> setRegistered(true), 600); }}>
            <Text style={styles.btnPrimaryText}>Registrarse con correo</Text>
          </TouchableOpacity>
          {codeReg ? <Text style={{ color:Colors.text, opacity:0.75, marginTop:8 }}>Código enviado: {codeReg} (autocompletado)</Text> : null}
        </>
      ) : (
        <>
      <View style={{ alignItems: "center", marginTop: 12, marginBottom: 16 }}>
        <Image source={require('../images/Logo.jpg')} style={styles.avatar} />
        <TouchableOpacity onPress={() => setPhoto(photo.includes("00C853") ? "https://dummyimage.com/120x120/C9E602/000&text=CG" : "https://dummyimage.com/120x120/00C853/ffffff&text=CG")}> 
          <Text style={styles.link}>Cambiar foto</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.label}>Nombre</Text>
      <TextInput value={name} onChangeText={setName} style={styles.input} />
      <Text style={styles.label}>Correo</Text>
      <TextInput value={email} onChangeText={setEmail} style={styles.input} autoCapitalize="none" />
      <View style={{ height: 12 }} />
      <Text style={styles.label}>Total de rentas</Text>
      <Text style={{ fontWeight: "800", color: Colors.text }}>{rentals.length}</Text>
      <View style={{ height: 12 }} />
      <Text style={styles.label}>Método de pago</Text>
      {masked ? (
        <View style={{ backgroundColor: Colors.card, padding: 12, borderRadius: 12, borderWidth: 1, borderColor: Colors.border }}>
          <Text style={{ fontWeight: "700", color: Colors.text }}>{masked}</Text>
          <Text style={{ color: Colors.text, opacity: 0.8 }}>Tu método de pago está protegido.</Text>
        </View>
      ) : (
        <TouchableOpacity style={[styles.btnPrimary]} onPress={() => navigation.navigate('PaymentMethods' as never)}>
          <Text style={styles.btnPrimaryText}>Agregar método de pago</Text>
        </TouchableOpacity>
      )}

      <View style={{ height: 16 }} />
      <Text style={styles.label}>Accesos rápidos</Text>
      <View style={{ flexDirection:'row', gap: 8, marginBottom: 12 }}>
        <TouchableOpacity style={[styles.quickBtn]} onPress={()=> navigation.navigate('Wallet' as never)}>
          <Text style={styles.quickText}>Mi Cartera</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.quickBtn]} onPress={()=> navigation.navigate('Rent' as never)}>
          <Text style={styles.quickText}>Renta Activa</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.quickBtn]} onPress={()=> setReportOpen(true)}>
          <Text style={styles.quickText}>Reportar</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.label}>Historial de rentas</Text>
      <FlatList
        data={rentals}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <View style={{ backgroundColor: Colors.card, padding: 12, borderRadius: 12, marginBottom: 8, borderWidth:1, borderColor: Colors.border }}>
            <Text style={{ fontWeight: "700", color: Colors.text }}>{item.station}</Text>
            <Text style={{ color: Colors.text, opacity: 0.8 }}>{new Date(item.startAt).toLocaleString()} → {item.endAt ? new Date(item.endAt).toLocaleString() : "—"}</Text>
            <Text style={{ color: Colors.text }}>Estado: {item.status}  ·  Monto: ${item.amount ?? 0}</Text>
          </View>
        )}
      />
      <TouchableOpacity style={styles.logoutBtn} onPress={() => { setRegistered(false); setEmailReg(""); setCodeReg(""); }}>
        <Text style={styles.logoutText}>Cerrar sesión</Text>
      </TouchableOpacity>

      {/* Modal Reportar problema desde Perfil */}
      <Modal visible={reportOpen} transparent animationType="fade" onRequestClose={()=> setReportOpen(false)}>
        <View style={{flex:1, backgroundColor:'rgba(0,0,0,0.25)', justifyContent:'center', padding:16}}>
          <View style={{backgroundColor: Colors.card, borderRadius:16, padding:16, borderWidth:1, borderColor: Colors.border}}>
            <Text style={{fontWeight:'800', color: Colors.text, marginBottom:8}}>Reportar problema</Text>
            {["Estación dañada","Cargador perdido","Problemas de cobro","Contactar soporte","Otro"].map(opt => (
              <TouchableOpacity key={opt} style={{paddingVertical:8}} onPress={()=> setReportType(opt)}>
                <Text style={{color: reportType===opt?Colors.accent:Colors.text, fontWeight: reportType===opt?"800":"600"}}>{opt}</Text>
              </TouchableOpacity>
            ))}
            {reportType === 'Contactar soporte' && (
              <Text style={{color: Colors.text, opacity:0.9, marginTop:6}}>Escríbenos a soporte@chargego.com (simulado)</Text>
            )}
            {reportType === 'Otro' && (
              <TextInput placeholder="Describe el problema" placeholderTextColor="#9aa0a6" value={reportOther} onChangeText={setReportOther} style={{backgroundColor: Colors.card, color: Colors.text, padding:12, borderRadius:12, borderWidth:1, borderColor: Colors.border, marginTop:8, marginBottom:12}} />
            )}
            <TouchableOpacity style={styles.btnPrimary} onPress={()=>{ setReportOpen(false); setReportType(""); setReportOther(""); }}>
              <Text style={styles.btnPrimaryText}>Enviar reporte</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.quickBtn, {marginTop:8, alignItems:'center'}]} onPress={()=> setReportOpen(false)}>
              <Text style={styles.quickText}>Cerrar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  avatar: { width: 96, height: 96, borderRadius: 48, marginBottom: 8 },
  link: { color: Colors.accent, fontWeight: "700" },
  label: { marginTop: 8, marginBottom: 6, color: Colors.text, opacity: 0.8 },
  input: { backgroundColor: Colors.card, color: Colors.text, padding: 12, borderRadius: 12, borderWidth: 1, borderColor: Colors.border },
  logoutBtn: { marginTop: 24, backgroundColor: "#ff3b30", padding: 12, borderRadius: 10, alignItems: "center" },
  logoutText: { color: "#fff", fontWeight: "800" },
  quickBtn: { backgroundColor: Colors.card, padding:10, borderRadius:12, borderWidth:1, borderColor: Colors.border },
  quickText: { color: Colors.text, fontWeight:'700' },
  btnPrimary: { backgroundColor: Colors.btn, padding: 12, borderRadius: 12, alignItems: 'center' },
  btnPrimaryText: { color: Colors.btnText, fontWeight: '800' },
});



