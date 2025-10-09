import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Modal, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../ui/colors';
import { useApp } from '../context/AppContext';

interface Props {
  visible: boolean;
  onClose: () => void;
}

export default function PaymentMethodsScreen({ visible, onClose }: Props) {
  const { card, setCard } = useApp();
  const [showAddCard, setShowAddCard] = useState(false);
  const [cardNumber, setCardNumber] = useState('');
  const [holderName, setHolderName] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');

  const handleAddCard = () => {
    if (cardNumber && holderName && expiry && cvv) {
      setCard({
        holderName,
        number: cardNumber,
        expiry,
        cvv,
      });
      setShowAddCard(false);
      setCardNumber('');
      setHolderName('');
      setExpiry('');
      setCvv('');
      Alert.alert('Éxito', 'Tarjeta agregada correctamente');
    } else {
      Alert.alert('Error', 'Por favor completa todos los campos');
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
            <Text style={styles.title}>Métodos de pago</Text>
            <View style={{ width: 28 }} />
          </View>

          <ScrollView style={styles.content}>
            {card ? (
              <View style={styles.cardsList}>
                <View style={styles.cardItem}>
                  <View style={styles.cardInfo}>
                    <Ionicons name="card" size={32} color={Colors.green} />
                    <View style={styles.cardDetails}>
                      <Text style={styles.cardHolder}>{card.holderName}</Text>
                      <Text style={styles.cardNumber}>•••• •••• •••• {card.number.slice(-4)}</Text>
                      <Text style={styles.cardExpiry}>Expira: {card.expiry}</Text>
                    </View>
                  </View>
                  <TouchableOpacity 
                    style={styles.removeButton}
                    onPress={() => setCard(null)}
                  >
                    <Ionicons name="trash-outline" size={20} color="#ff3b30" />
                  </TouchableOpacity>
                </View>
              </View>
            ) : null}

            <TouchableOpacity 
              style={styles.addCardButton}
              onPress={() => setShowAddCard(true)}
            >
              <Ionicons name="add-circle" size={24} color={Colors.green} />
              <Text style={styles.addCardButtonText}>Agregar nueva tarjeta</Text>
            </TouchableOpacity>
          </ScrollView>
        </SafeAreaView>
      </Modal>

      {/* Add Card Modal */}
      <Modal visible={showAddCard} animationType="slide" presentationStyle="pageSheet">
        <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
          <View style={styles.header}>
            <TouchableOpacity onPress={() => setShowAddCard(false)} style={styles.closeButton}>
              <Ionicons name="arrow-back" size={28} color={Colors.text} />
            </TouchableOpacity>
            <Text style={styles.title}>Nueva tarjeta</Text>
            <View style={{ width: 28 }} />
          </View>

          <ScrollView style={styles.content}>
            <View style={styles.form}>
              <View style={styles.formGroup}>
                <Text style={styles.label}>Número de tarjeta</Text>
                <TextInput
                  style={styles.input}
                  placeholder="1234 5678 9012 3456"
                  placeholderTextColor="#888"
                  keyboardType="numeric"
                  maxLength={16}
                  value={cardNumber}
                  onChangeText={setCardNumber}
                />
              </View>

              <View style={styles.formGroup}>
                <Text style={styles.label}>Nombre del titular</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Juan Pérez"
                  placeholderTextColor="#888"
                  autoCapitalize="words"
                  value={holderName}
                  onChangeText={setHolderName}
                />
              </View>

              <View style={styles.formRow}>
                <View style={[styles.formGroup, { flex: 1 }]}>
                  <Text style={styles.label}>Fecha de expiración</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="MM/AA"
                    placeholderTextColor="#888"
                    keyboardType="numeric"
                    maxLength={5}
                    value={expiry}
                    onChangeText={setExpiry}
                  />
                </View>

                <View style={[styles.formGroup, { flex: 1 }]}>
                  <Text style={styles.label}>CVV</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="123"
                    placeholderTextColor="#888"
                    keyboardType="numeric"
                    maxLength={3}
                    secureTextEntry
                    value={cvv}
                    onChangeText={setCvv}
                  />
                </View>
              </View>

              <TouchableOpacity 
                style={styles.saveButton}
                onPress={handleAddCard}
              >
                <Text style={styles.saveButtonText}>Guardar tarjeta</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </SafeAreaView>
      </Modal>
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
  cardsList: {
    marginBottom: 16,
  },
  cardItem: {
    flexDirection: 'row',
    backgroundColor: Colors.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cardInfo: {
    flex: 1,
    flexDirection: 'row',
    gap: 12,
  },
  cardDetails: {
    flex: 1,
  },
  cardHolder: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 4,
  },
  cardNumber: {
    fontSize: 14,
    color: Colors.text,
    opacity: 0.7,
    marginBottom: 4,
  },
  cardExpiry: {
    fontSize: 12,
    color: Colors.text,
    opacity: 0.6,
  },
  removeButton: {
    padding: 8,
  },
  addCardButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.card,
    borderRadius: 12,
    padding: 16,
    gap: 8,
    borderWidth: 1,
    borderColor: Colors.green,
  },
  addCardButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.green,
  },
  form: {
    gap: 16,
  },
  formGroup: {
    gap: 8,
  },
  formRow: {
    flexDirection: 'row',
    gap: 12,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
  },
  input: {
    backgroundColor: Colors.card,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: Colors.text,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  saveButton: {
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
  saveButtonText: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.black,
  },
});
