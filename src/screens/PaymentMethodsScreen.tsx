import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useApp } from "../context/AppContext";

export default function PaymentMethodsScreen(){
  const { card, setCard } = useApp();
  return (
    <SafeAreaView style={{flex:1, padding:16, paddingBottom:24}} edges={["top"]}>
      <Text style={{fontSize:18, fontWeight:'800', marginBottom:8}}>Métodos de pago</Text>
      {card ? (
        <View style={styles.card}>
          <Text style={{fontWeight:'700'}}>Tarjeta •••• {card.number.slice(-4)}</Text>
          <Text style={{color:'#61656b'}}>Vence {card.expiry}</Text>
        </View>
      ) : (
        <Text style={{color:'#61656b', marginBottom:8}}>No tienes una tarjeta registrada.</Text>
      )}
      <TouchableOpacity style={[styles.btn,{backgroundColor:'#C9E602'}]} onPress={()=> setCard({ holderName:"Usuario", number:"4111111111111111", expiry:"12/28", cvv:"123" })}>
        <Text style={styles.btnText}>Agregar tarjeta simulada</Text>
      </TouchableOpacity>
      <View style={{height:12}} />
      <TouchableOpacity style={styles.btn} onPress={()=> {}}>
        <Text style={styles.btnText}>Conectar PayPhone (simulado)</Text>
      </TouchableOpacity>
      <View style={{height:8}} />
      <TouchableOpacity style={styles.btn} onPress={()=> {}}>
        <Text style={styles.btnText}>Conectar PayPal (simulado)</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor:'#fff', padding:16, borderRadius:16, borderWidth:1, borderColor:'#e0e0e0', marginBottom:12 },
  btn: { backgroundColor:'#000', paddingVertical:12, paddingHorizontal:12, borderRadius:12, alignItems:'center' },
  btnText: { color:'#fff', fontWeight:'800' }
});



