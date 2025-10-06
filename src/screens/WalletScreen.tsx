import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, FlatList, Modal, TextInput, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useApp } from "../context/AppContext";
import { useNavigation } from "@react-navigation/native";
import { Colors } from "../ui/colors";

export default function WalletScreen(){
  const navigation = useNavigation<any>();
  const { walletBalance, addBalance, walletHistory, card } = useApp();
  const [otherOpen, setOtherOpen] = React.useState(false);
  const [processing, setProcessing] = React.useState<"idle" | "running" | "done">("idle");
  const [otherAmount, setOtherAmount] = React.useState("");
  const [error, setError] = React.useState("");

  return (
    <SafeAreaView style={{flex:1, padding:16, paddingBottom:24, backgroundColor: Colors.bg}} edges={["top"]}>
      <View style={{flexDirection:'row', alignItems:'center', marginBottom:8, justifyContent:'space-between'}}>
        <TouchableOpacity accessibilityLabel="Volver" onPress={()=> navigation.goBack()} hitSlop={{top:8,bottom:8,left:8,right:8}} style={{padding:6}}>
          <Text style={{fontSize:18}}>←</Text>
        </TouchableOpacity>
        <Text style={{fontSize:18, fontWeight:'800', color: Colors.text}}>Mi Cartera</Text>
        <View style={{width:24}} />
      </View>
      <View style={[styles.card, { backgroundColor: Colors.card, borderWidth:1, borderColor: Colors.border, borderRadius:16 }]}>
        <Text style={{color: Colors.text, opacity:0.85}}>Saldo disponible</Text>
        <Text style={{fontSize:28, fontWeight:'800', color: Colors.text}}>${walletBalance.toFixed(2)}</Text>
        <View style={styles.optionsGrid}>
          {[5,10,20].map(v => (
            <TouchableOpacity key={v} style={styles.optionCard} onPress={()=> addBalance(v)}>
              <Text style={{fontWeight:'800', color: Colors.black}}>+ ${v}</Text>
            </TouchableOpacity>
          ))}
          <TouchableOpacity style={[styles.optionCard, {backgroundColor: Colors.card, borderColor: Colors.border}]} onPress={()=> setOtherOpen(true)}>
            <Text style={{fontWeight:'800', color: Colors.text}}>Otro</Text>
          </TouchableOpacity>
        </View>
      </View>

      <Text style={{fontWeight:'800', marginTop:16, marginBottom:8, color: Colors.text}}>Historial</Text>
      <FlatList
        data={walletHistory}
        keyExtractor={(i)=> i.id}
        renderItem={({item})=> (
          <View style={[styles.row, { backgroundColor: Colors.card, borderWidth:1, borderColor: Colors.border }] }>
            <Text style={{fontWeight:'700', color: Colors.text}}>{item.type === 'recarga' ? 'Recarga' : 'Consumo'}</Text>
            <Text style={{color: Colors.text}}>${item.amount.toFixed(2)}</Text>
            <Text style={{color: Colors.text, opacity:0.85}}>{new Date(item.at).toLocaleString()}</Text>
          </View>
        )}
        ListEmptyComponent={<Text style={{color: Colors.text, opacity:0.75}}>Sin movimientos.</Text>}
        ItemSeparatorComponent={()=> <View style={{height:8}}/>}
      />

      <Modal visible={otherOpen} transparent animationType="fade" onRequestClose={()=> setOtherOpen(false)}>
        <View style={{flex:1, backgroundColor:'rgba(0,0,0,0.25)', justifyContent:'center', padding:16}}>
          <View style={{backgroundColor: Colors.card, borderRadius:16, padding:16}}>
            <Text style={{fontWeight:'800', color: Colors.text, marginBottom:8}}>Ingresar otro monto</Text>
            <TextInput
              placeholder="$ Monto"
              keyboardType="numeric"
              value={otherAmount}
              onChangeText={(t)=>{ setOtherAmount(t); setError(""); }}
              placeholderTextColor="#9aa0a6"
              style={{backgroundColor: Colors.card, color: Colors.text, borderWidth:1, borderColor: Colors.border, borderRadius:12, padding:12}}
            />
            {error ? <Text style={{color:'#ff3b30', marginTop:6}}>{error}</Text> : null}
            <TouchableOpacity style={[styles.btn, {marginTop:12}]} onPress={()=>{
              const v = Number(otherAmount);
              if(Number.isNaN(v) || v <= 0){ setError('Ingresa un monto válido'); return; }
              if(!card){ setError('Registra un método de pago antes de recargar'); return; }
              setOtherOpen(false);
              setProcessing('running');
              setTimeout(()=> setProcessing('done'), 1200);
              setTimeout(()=>{ addBalance(v); setProcessing('idle'); setOtherAmount(''); }, 2200);
            }}>
              <Text style={styles.btnText}>Aceptar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.btn, {marginTop:8, backgroundColor: Colors.card, borderWidth:1, borderColor: Colors.border}]} onPress={()=> setOtherOpen(false)}>
              <Text style={{color: Colors.text, fontWeight:'700'}}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal visible={processing !== 'idle'} transparent animationType="fade">
        <View style={{flex:1, backgroundColor:'rgba(0,0,0,0.25)', justifyContent:'center', alignItems:'center', padding:16}}>
          <View style={{backgroundColor: Colors.card, borderRadius:16, padding:16, alignItems:'center', minWidth:220}}>
            {processing === 'running' ? (
              <>
                <ActivityIndicator color={Colors.text} />
                <Text style={{marginTop:10, color: Colors.text, fontWeight:'700'}}>Procesando pago…</Text>
              </>
            ) : (
              <>
                <Text style={{fontSize:20}}>✅</Text>
                <Text style={{marginTop:8, color: Colors.text, fontWeight:'700'}}>Pago procesado</Text>
              </>
            )}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: Colors.white, padding:16, borderRadius:16, borderWidth:1, borderColor: Colors.grayBorder },
  optionsGrid: { flexDirection:'row', gap:8, marginTop:12, flexWrap:'wrap' },
  optionCard: { backgroundColor: Colors.neon, paddingVertical:12, paddingHorizontal:16, borderRadius:12, borderWidth:1, borderColor: Colors.black },
  btn: { backgroundColor: Colors.black, paddingVertical:12, paddingHorizontal:12, borderRadius:12, alignItems:'center' },
  btnText: { color: Colors.white, fontWeight:'800' },
  row: { backgroundColor:'#fff', padding:12, borderRadius:12, borderWidth:1, borderColor:'#e0e0e0' }
});


