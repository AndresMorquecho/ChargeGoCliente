import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../ui/colors';

interface Props {
  visible: boolean;
  onClose: () => void;
}

export default function ProfileScreen({ visible, onClose }: Props) {
  const [googleLinked, setGoogleLinked] = useState(true);
  const [emailLinked, setEmailLinked] = useState(false);

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet">
      <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Ionicons name="arrow-back" size={28} color={Colors.text} />
          </TouchableOpacity>
          <Text style={styles.title}>Perfil</Text>
          <View style={{ width: 28 }} />
        </View>

        <ScrollView style={styles.content}>
          <View style={styles.welcomeCard}>
            <Ionicons name="person-circle" size={80} color={Colors.green} />
            <Text style={styles.welcomeText}>¡Bienvenido!</Text>
            <Text style={styles.welcomeSubtext}>Gestiona tus cuentas vinculadas</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Cuentas vinculadas</Text>

            {/* Google Account */}
            <View style={styles.accountCard}>
              <View style={styles.accountHeader}>
                <Ionicons name="logo-google" size={32} color="#DB4437" />
                <View style={styles.accountInfo}>
                  <Text style={styles.accountType}>Google</Text>
                  {googleLinked ? (
                    <Text style={styles.accountEmail}>usuario@gmail.com</Text>
                  ) : (
                    <Text style={styles.accountStatus}>No vinculada</Text>
                  )}
                </View>
                {googleLinked ? (
                  <View style={styles.linkedBadge}>
                    <Ionicons name="checkmark-circle" size={20} color={Colors.green} />
                    <Text style={styles.linkedText}>Vinculada</Text>
                  </View>
                ) : (
                  <TouchableOpacity 
                    style={styles.linkButton}
                    onPress={() => setGoogleLinked(true)}
                  >
                    <Text style={styles.linkButtonText}>Vincular</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>

            {/* Email Account */}
            <View style={styles.accountCard}>
              <View style={styles.accountHeader}>
                <Ionicons name="mail" size={32} color={Colors.green} />
                <View style={styles.accountInfo}>
                  <Text style={styles.accountType}>Correo electrónico</Text>
                  {emailLinked ? (
                    <Text style={styles.accountEmail}>usuario@correo.com</Text>
                  ) : (
                    <Text style={styles.accountStatus}>No vinculada</Text>
                  )}
                </View>
                {emailLinked ? (
                  <View style={styles.linkedBadge}>
                    <Ionicons name="checkmark-circle" size={20} color={Colors.green} />
                    <Text style={styles.linkedText}>Vinculada</Text>
                  </View>
                ) : (
                  <TouchableOpacity 
                    style={styles.linkButton}
                    onPress={() => setEmailLinked(true)}
                  >
                    <Text style={styles.linkButtonText}>Vincular</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          </View>

          <View style={styles.infoCard}>
            <Ionicons name="information-circle-outline" size={24} color={Colors.green} />
            <Text style={styles.infoText}>
              Vincula múltiples cuentas para acceder a ChargeGo desde cualquier dispositivo
            </Text>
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
    padding: 16,
  },
  welcomeCard: {
    alignItems: 'center',
    padding: 24,
    marginBottom: 24,
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: '900',
    color: Colors.text,
    marginTop: 16,
    marginBottom: 8,
  },
  welcomeSubtext: {
    fontSize: 15,
    color: Colors.text,
    opacity: 0.6,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 16,
  },
  accountCard: {
    backgroundColor: Colors.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  accountHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  accountInfo: {
    flex: 1,
  },
  accountType: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 4,
  },
  accountEmail: {
    fontSize: 14,
    color: Colors.text,
    opacity: 0.7,
  },
  accountStatus: {
    fontSize: 14,
    color: Colors.text,
    opacity: 0.5,
    fontStyle: 'italic',
  },
  linkedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.white,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.green,
  },
  linkedText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.green,
  },
  linkButton: {
    backgroundColor: Colors.green,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  linkButtonText: {
    fontSize: 14,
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
});
