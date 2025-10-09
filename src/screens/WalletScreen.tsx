import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Modal, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../ui/colors';
import { useApp } from '../context/AppContext';
import PaymentMethodsScreen from './PaymentMethodsScreen';

interface Props {
  visible: boolean;
  onClose: () => void;
}

export default function WalletScreen({ visible, onClose }: Props) {
  const { walletBalance, addBalance, card } = useApp();
  const [showRecharge, setShowRecharge] = useState(false);
  const [showPaymentMethods, setShowPaymentMethods] = useState(false);
  const [rechargeAmount, setRechargeAmount] = useState('');

  const handleRechargePress = () => {
    setShowRecharge(true);
  };

  const handleSelectPaymentMethod = () => {
    setShowPaymentMethods(true);
  };

  const handleConfirmRecharge = () => {
    const amount = parseFloat(rechargeAmount);
    if (amount > 0) {
      addBalance(amount);
      setRechargeAmount('');
      setShowRecharge(false);
      setShowPaymentMethods(false);
    }
  };

  return (
    <>
      <Modal visible={visible} animationType="slide" presentationStyle="pageSheet">
        <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
          <View style={styles.header}>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Ionicons name="arrow-back" size={28} color={Colors.text} />
            </TouchableOpacity>
            <Text style={styles.title}>Mi Cartera</Text>
            <View style={{ width: 28 }} />
          </View>

          <ScrollView style={styles.content}>
            <View style={styles.balanceCard}>
              <Text style={styles.balanceLabel}>Balance disponible</Text>
              <Text style={styles.balanceAmount}>${walletBalance.toFixed(2)}</Text>
              <TouchableOpacity style={styles.rechargeButton} onPress={handleRechargePress}>
                <Ionicons name="add-circle" size={20} color={Colors.black} />
                <Text style={styles.rechargeButtonText}>Recargar ahora</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.infoCard}>
              <Ionicons name="information-circle-outline" size={24} color={Colors.green} />
              <Text style={styles.infoText}>
                Recarga tu cartera para pagar tus rentas más rápido
              </Text>
            </View>
          </ScrollView>
        </SafeAreaView>
      </Modal>

      {/* Recharge Modal */}
      <Modal visible={showRecharge} animationType="slide" presentationStyle="pageSheet">
        <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
          <View style={styles.header}>
            <TouchableOpacity onPress={() => setShowRecharge(false)} style={styles.closeButton}>
              <Ionicons name="arrow-back" size={28} color={Colors.text} />
            </TouchableOpacity>
            <Text style={styles.title}>Recargar</Text>
            <View style={{ width: 28 }} />
          </View>

          <ScrollView style={styles.content}>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Ingrese el monto de la recarga</Text>
              <TextInput
                style={styles.input}
                placeholder="$0.00"
                placeholderTextColor="#888"
                keyboardType="decimal-pad"
                value={rechargeAmount}
                onChangeText={setRechargeAmount}
              />

              <View style={styles.quickAmounts}>
                {[5, 10, 20, 50].map((amount) => (
                  <TouchableOpacity
                    key={amount}
                    style={styles.quickAmountButton}
                    onPress={() => setRechargeAmount(amount.toString())}
                  >
                    <Text style={styles.quickAmountText}>${amount}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Seleccione el método de pago</Text>
              <TouchableOpacity 
                style={styles.paymentMethodButton}
                onPress={handleSelectPaymentMethod}
              >
                {card ? (
                  <>
                    <Ionicons name="card" size={24} color={Colors.text} />
                    <Text style={styles.paymentMethodText}>
                      •••• {card.number.slice(-4)}
                    </Text>
                    <Ionicons name="chevron-forward" size={20} color={Colors.text} />
                  </>
                ) : (
                  <>
                    <Ionicons name="add-circle-outline" size={24} color={Colors.green} />
                    <Text style={styles.paymentMethodTextGreen}>Agregar nueva tarjeta</Text>
                    <Ionicons name="chevron-forward" size={20} color={Colors.green} />
                  </>
                )}
              </TouchableOpacity>
            </View>

            {rechargeAmount && parseFloat(rechargeAmount) > 0 && (
              <TouchableOpacity 
                style={styles.confirmButton}
                onPress={handleConfirmRecharge}
              >
                <Text style={styles.confirmButtonText}>
                  Confirmar recarga de ${parseFloat(rechargeAmount).toFixed(2)}
                </Text>
              </TouchableOpacity>
            )}
          </ScrollView>
        </SafeAreaView>
      </Modal>

      {/* Payment Methods Modal */}
      <PaymentMethodsScreen
        visible={showPaymentMethods}
        onClose={() => setShowPaymentMethods(false)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  closeButton: {
    padding: 4,
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.text,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  balanceCard: {
    backgroundColor: Colors.green,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  balanceLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.black,
    opacity: 0.8,
    marginBottom: 8,
  },
  balanceAmount: {
    fontSize: 48,
    fontWeight: '900',
    color: Colors.black,
    marginBottom: 20,
  },
  rechargeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 10,
    gap: 8,
  },
  rechargeButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.black,
  },
  infoCard: {
    flexDirection: 'row',
    backgroundColor: Colors.card,
    borderRadius: 12,
    padding: 16,
    gap: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    color: Colors.text,
    lineHeight: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 16,
  },
  input: {
    backgroundColor: Colors.card,
    borderRadius: 12,
    padding: 16,
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text,
    textAlign: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  quickAmounts: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 12,
  },
  quickAmountButton: {
    flex: 1,
    backgroundColor: Colors.card,
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  quickAmountText: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
  },
  paymentMethodButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: 12,
    padding: 16,
    gap: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  paymentMethodText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
  },
  paymentMethodTextGreen: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: Colors.green,
  },
  confirmButton: {
    backgroundColor: Colors.green,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 24,
    shadowColor: Colors.green,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  confirmButtonText: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.black,
  },
});
