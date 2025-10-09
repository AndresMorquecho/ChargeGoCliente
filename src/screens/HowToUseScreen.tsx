import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../ui/colors';

interface Props {
  visible: boolean;
  onClose: () => void;
}

export default function HowToUseScreen({ visible, onClose }: Props) {
  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet">
      <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Ionicons name="arrow-back" size={28} color={Colors.text} />
          </TouchableOpacity>
          <Text style={styles.title}>Cómo utilizar</Text>
          <View style={{ width: 28 }} />
        </View>

        <ScrollView style={styles.content}>
          <View style={styles.introCard}>
            <Ionicons name="school-outline" size={48} color={Colors.green} />
            <Text style={styles.introTitle}>Te enseñamos cómo usar ChargeGo</Text>
            <Text style={styles.introSubtitle}>
              Sigue estos sencillos pasos para comenzar a cargar tus dispositivos
            </Text>
          </View>

          {/* Paso 1 */}
          <View style={styles.stepContainer}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>01</Text>
            </View>
            <View style={styles.stepContent}>
              <View style={styles.stepIcon}>
                <Ionicons name="cloud-download-outline" size={56} color={Colors.green} />
              </View>
              <Text style={styles.stepTitle}>Descarga nuestra aplicación</Text>
              <Text style={styles.stepDescription}>
                Comienza por descargar nuestra aplicación móvil ChargeGo, disponible en iOS y Android
              </Text>
              <View style={styles.platformIcons}>
                <View style={styles.platformBadge}>
                  <Ionicons name="logo-apple" size={20} color={Colors.text} />
                  <Text style={styles.platformText}>iOS</Text>
                </View>
                <View style={styles.platformBadge}>
                  <Ionicons name="logo-android" size={20} color={Colors.text} />
                  <Text style={styles.platformText}>Android</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Flecha */}
          <View style={styles.arrowContainer}>
            <Ionicons name="arrow-down" size={32} color={Colors.green} />
          </View>

          {/* Paso 2 */}
          <View style={styles.stepContainer}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>02</Text>
            </View>
            <View style={styles.stepContent}>
              <View style={styles.stepIcon}>
                <Ionicons name="qr-code-outline" size={56} color={Colors.green} />
              </View>
              <Text style={styles.stepTitle}>Escanea el código QR de la estación</Text>
              <Text style={styles.stepDescription}>
                El código está siempre visible en la pantalla. También puedes alquilar introduciendo los 6 dígitos abajo del código QR
              </Text>
              <View style={styles.qrInfoCard}>
                <Ionicons name="phone-portrait-outline" size={40} color={Colors.green} />
                <View style={styles.qrDivider} />
                <Ionicons name="qr-code" size={40} color={Colors.green} />
              </View>
            </View>
          </View>

          {/* Flecha */}
          <View style={styles.arrowContainer}>
            <Ionicons name="arrow-down" size={32} color={Colors.green} />
          </View>

          {/* Paso 3 */}
          <View style={styles.stepContainer}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>03</Text>
            </View>
            <View style={styles.stepContent}>
              <View style={styles.stepIcon}>
                <Ionicons name="battery-half-outline" size={56} color={Colors.green} />
              </View>
              <Text style={styles.stepTitle}>Toma tu batería</Text>
              <Text style={styles.stepDescription}>
                Retira una de nuestras baterías de carga rápida, liviana y fácil de llevar contigo
              </Text>
              <View style={styles.batteryFeatures}>
                <View style={styles.featureItem}>
                  <Ionicons name="flash" size={24} color={Colors.green} />
                  <Text style={styles.featureText}>Carga rápida</Text>
                </View>
                <View style={styles.featureItem}>
                  <Ionicons name="phone-portrait" size={24} color={Colors.green} />
                  <Text style={styles.featureText}>Portátil</Text>
                </View>
                <View style={styles.featureItem}>
                  <Ionicons name="leaf" size={24} color={Colors.green} />
                  <Text style={styles.featureText}>Liviana</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Flecha */}
          <View style={styles.arrowContainer}>
            <Ionicons name="arrow-down" size={32} color={Colors.green} />
          </View>

          {/* Paso 4 */}
          <View style={styles.stepContainer}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>04</Text>
            </View>
            <View style={styles.stepContent}>
              <View style={styles.stepIcon}>
                <Ionicons name="return-down-back-outline" size={56} color={Colors.green} />
              </View>
              <Text style={styles.stepTitle}>Devuelve en cualquier estación</Text>
              <Text style={styles.stepDescription}>
                Cuando hayas terminado, puedes devolver tu batería en cualquier estación ChargeGo disponible
              </Text>
              <View style={styles.stationsCard}>
                <Ionicons name="location" size={32} color={Colors.green} />
                <View style={styles.stationsInfo}>
                  <Text style={styles.stationsText}>Múltiples ubicaciones</Text>
                  <Text style={styles.stationsSubtext}>Encuentra estaciones cerca de ti</Text>
                </View>
              </View>
            </View>
          </View>

          <View style={styles.finalCard}>
            <Ionicons name="checkmark-circle" size={48} color={Colors.green} />
            <Text style={styles.finalText}>¡Listo para comenzar!</Text>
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
  introCard: {
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  introTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.text,
    marginTop: 16,
    marginBottom: 8,
    textAlign: 'center',
  },
  introSubtitle: {
    fontSize: 15,
    color: Colors.text,
    opacity: 0.7,
    textAlign: 'center',
    lineHeight: 22,
  },
  stepContainer: {
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  stepNumber: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.green,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  stepNumberText: {
    fontSize: 20,
    fontWeight: '900',
    color: Colors.black,
  },
  stepContent: {
    alignItems: 'center',
  },
  stepIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 2,
    borderColor: Colors.green,
  },
  stepTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.text,
    marginBottom: 12,
    textAlign: 'center',
  },
  stepDescription: {
    fontSize: 15,
    color: Colors.text,
    opacity: 0.7,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 16,
  },
  platformIcons: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  platformBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 6,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  platformText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
  },
  qrInfoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 16,
    gap: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  qrDivider: {
    width: 2,
    height: 40,
    backgroundColor: Colors.green,
  },
  batteryFeatures: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 8,
  },
  featureItem: {
    alignItems: 'center',
    flex: 1,
  },
  featureText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.text,
    marginTop: 4,
    textAlign: 'center',
  },
  stationsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 16,
    gap: 12,
    width: '100%',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  stationsInfo: {
    flex: 1,
  },
  stationsText: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 4,
  },
  stationsSubtext: {
    fontSize: 13,
    color: Colors.text,
    opacity: 0.6,
  },
  arrowContainer: {
    alignItems: 'center',
    marginVertical: 8,
  },
  finalCard: {
    alignItems: 'center',
    backgroundColor: Colors.green,
    borderRadius: 16,
    padding: 24,
    marginTop: 8,
    marginBottom: 24,
  },
  finalText: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.black,
    marginTop: 12,
  },
});

