import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../ui/colors';

interface Props {
  visible: boolean;
  onClose: () => void;
}

export default function InviteFriendsScreen({ visible, onClose }: Props) {
  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet">
      <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Ionicons name="close" size={28} color={Colors.text} />
          </TouchableOpacity>
          <Text style={styles.title}>Invitar amigos</Text>
          <View style={{ width: 28 }} />
        </View>

        <ScrollView style={styles.content}>
          <View style={styles.inviteContent}>
            <Text style={styles.inviteTitle}>¡He ganado $5!</Text>
            <Text style={styles.inviteSubtitle}>Mi código de invitación es:</Text>
            <View style={styles.codeContainer}>
              <Text style={styles.codeText}>123123</Text>
            </View>
            
            <TouchableOpacity style={styles.inviteButton}>
              <Text style={styles.inviteButtonText}>Invitar ahora</Text>
            </TouchableOpacity>

            <Text style={styles.processTitle}>Proceso de invitación</Text>

            <View style={styles.processSteps}>
              <View style={styles.step}>
                <View style={styles.stepIcon}>
                  <Ionicons name="share-outline" size={32} color={Colors.green} />
                </View>
                <Text style={styles.stepText}>Comparte el enlace con tu amigo</Text>
              </View>

              <View style={styles.step}>
                <View style={styles.stepIcon}>
                  <Ionicons name="people-outline" size={32} color={Colors.green} />
                </View>
                <Text style={styles.stepText}>Tu amigo debe instalar ChargeGo e iniciar sesión</Text>
              </View>

              <View style={styles.step}>
                <View style={styles.stepIcon}>
                  <Ionicons name="gift-outline" size={32} color={Colors.green} />
                </View>
                <Text style={styles.stepText}>Al completar la invitación, ambos obtienen $1</Text>
              </View>
            </View>

            <Text style={styles.codeInstruction}>
              Ambos deberán ingresar su código de invitación de ChargeGo
            </Text>

            <TouchableOpacity style={styles.referralButton}>
              <Text style={styles.referralButtonText}>Introduce el código de tu referido</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    </Modal>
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
  },
  inviteContent: {
    padding: 24,
    alignItems: 'center',
  },
  inviteTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: Colors.green,
    marginBottom: 12,
    marginTop: 20,
  },
  inviteSubtitle: {
    fontSize: 16,
    color: Colors.text,
    marginBottom: 20,
  },
  codeContainer: {
    backgroundColor: Colors.green,
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 12,
    marginBottom: 24,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  codeText: {
    fontSize: 32,
    fontWeight: '900',
    color: Colors.black,
    letterSpacing: 4,
  },
  inviteButton: {
    backgroundColor: Colors.green,
    paddingHorizontal: 40,
    paddingVertical: 16,
    borderRadius: 12,
    marginBottom: 40,
    shadowColor: Colors.green,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  inviteButtonText: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.black,
  },
  processTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.text,
    marginBottom: 24,
    textAlign: 'center',
  },
  processSteps: {
    width: '100%',
    marginBottom: 32,
  },
  step: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    gap: 16,
  },
  stepIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Colors.green,
  },
  stepText: {
    fontSize: 15,
    color: Colors.text,
    flex: 1,
    lineHeight: 22,
    fontWeight: '500',
  },
  codeInstruction: {
    fontSize: 15,
    color: Colors.text,
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 22,
    paddingHorizontal: 20,
  },
  referralButton: {
    backgroundColor: Colors.card,
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  referralButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
  },
});

