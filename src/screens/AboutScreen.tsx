import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Modal, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../ui/colors';

interface Props {
  visible: boolean;
  onClose: () => void;
}

export default function AboutScreen({ visible, onClose }: Props) {
  const handleWebsite = () => {
    Linking.openURL('https://www.chargego.com');
  };

  const handleEmail = () => {
    Linking.openURL('mailto:info@chargego.com');
  };

  const handlePhone = () => {
    Linking.openURL('tel:+593999999999');
  };

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet">
      <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Ionicons name="arrow-back" size={28} color={Colors.text} />
          </TouchableOpacity>
          <Text style={styles.title}>Sobre nosotros</Text>
          <View style={{ width: 28 }} />
        </View>

        <ScrollView style={styles.content}>
          {/* Logo Section */}
          <View style={styles.logoSection}>
            <View style={styles.logoCircle}>
              <Ionicons name="flash" size={64} color={Colors.green} />
            </View>
            <Text style={styles.companyName}>ChargeGo</Text>
            <Text style={styles.tagline}>Energía cuando más la necesitas</Text>
          </View>

          {/* Mission Section */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name="rocket-outline" size={24} color={Colors.green} />
              <Text style={styles.sectionTitle}>Nuestra Misión</Text>
            </View>
            <Text style={styles.sectionText}>
              Proporcionar soluciones de carga móvil accesibles y convenientes para mantener conectados a nuestros usuarios en todo momento. Nos comprometemos a ofrecer un servicio rápido, confiable y sostenible.
            </Text>
          </View>

          {/* Vision Section */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name="eye-outline" size={24} color={Colors.green} />
              <Text style={styles.sectionTitle}>Nuestra Visión</Text>
            </View>
            <Text style={styles.sectionText}>
              Ser la red líder de baterías portátiles en Ecuador y América Latina, expandiendo nuestro servicio a todas las ciudades principales y creando una experiencia sin interrupciones para nuestros usuarios.
            </Text>
          </View>

          {/* Values Section */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name="heart-outline" size={24} color={Colors.green} />
              <Text style={styles.sectionTitle}>Nuestros Valores</Text>
            </View>
            <View style={styles.valuesList}>
              <View style={styles.valueItem}>
                <Ionicons name="checkmark-circle" size={20} color={Colors.green} />
                <Text style={styles.valueText}>Innovación constante</Text>
              </View>
              <View style={styles.valueItem}>
                <Ionicons name="checkmark-circle" size={20} color={Colors.green} />
                <Text style={styles.valueText}>Compromiso ambiental</Text>
              </View>
              <View style={styles.valueItem}>
                <Ionicons name="checkmark-circle" size={20} color={Colors.green} />
                <Text style={styles.valueText}>Servicio al cliente excepcional</Text>
              </View>
              <View style={styles.valueItem}>
                <Ionicons name="checkmark-circle" size={20} color={Colors.green} />
                <Text style={styles.valueText}>Accesibilidad y conveniencia</Text>
              </View>
            </View>
          </View>

          {/* Stats Section */}
          <View style={styles.statsSection}>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>50+</Text>
              <Text style={styles.statLabel}>Estaciones</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>10K+</Text>
              <Text style={styles.statLabel}>Usuarios</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>100K+</Text>
              <Text style={styles.statLabel}>Cargas</Text>
            </View>
          </View>

          {/* Contact Section */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name="mail-outline" size={24} color={Colors.green} />
              <Text style={styles.sectionTitle}>Contáctanos</Text>
            </View>
            <TouchableOpacity style={styles.contactItem} onPress={handleWebsite}>
              <Ionicons name="globe-outline" size={20} color={Colors.text} />
              <Text style={styles.contactText}>www.chargego.com</Text>
              <Ionicons name="open-outline" size={16} color={Colors.green} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.contactItem} onPress={handleEmail}>
              <Ionicons name="mail-outline" size={20} color={Colors.text} />
              <Text style={styles.contactText}>info@chargego.com</Text>
              <Ionicons name="open-outline" size={16} color={Colors.green} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.contactItem} onPress={handlePhone}>
              <Ionicons name="call-outline" size={20} color={Colors.text} />
              <Text style={styles.contactText}>+593 999 999 999</Text>
              <Ionicons name="open-outline" size={16} color={Colors.green} />
            </TouchableOpacity>
          </View>

          {/* Social Media Section */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name="share-social-outline" size={24} color={Colors.green} />
              <Text style={styles.sectionTitle}>Síguenos</Text>
            </View>
            <View style={styles.socialButtons}>
              <TouchableOpacity style={styles.socialButton}>
                <Ionicons name="logo-facebook" size={24} color="#1877F2" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.socialButton}>
                <Ionicons name="logo-instagram" size={24} color="#E4405F" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.socialButton}>
                <Ionicons name="logo-twitter" size={24} color="#1DA1F2" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.socialButton}>
                <Ionicons name="logo-linkedin" size={24} color="#0A66C2" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>© 2025 ChargeGo. Todos los derechos reservados.</Text>
            <Text style={styles.versionText}>Versión 1.0.0</Text>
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
  logoSection: {
    alignItems: 'center',
    paddingVertical: 40,
    backgroundColor: Colors.card,
  },
  logoCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: Colors.green,
    marginBottom: 16,
  },
  companyName: {
    fontSize: 32,
    fontWeight: '900',
    color: Colors.text,
    marginBottom: 8,
  },
  tagline: {
    fontSize: 16,
    color: Colors.text,
    opacity: 0.7,
    fontStyle: 'italic',
  },
  section: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.text,
  },
  sectionText: {
    fontSize: 15,
    color: Colors.text,
    opacity: 0.8,
    lineHeight: 24,
  },
  valuesList: {
    gap: 12,
  },
  valueItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  valueText: {
    fontSize: 15,
    color: Colors.text,
    fontWeight: '500',
  },
  statsSection: {
    flexDirection: 'row',
    padding: 20,
    gap: 12,
    backgroundColor: Colors.green,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 28,
    fontWeight: '900',
    color: Colors.green,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.text,
    opacity: 0.7,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
    gap: 12,
  },
  contactText: {
    flex: 1,
    fontSize: 15,
    color: Colors.text,
    fontWeight: '500',
  },
  socialButtons: {
    flexDirection: 'row',
    gap: 16,
    justifyContent: 'center',
  },
  socialButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  footer: {
    alignItems: 'center',
    padding: 24,
    gap: 8,
  },
  footerText: {
    fontSize: 13,
    color: Colors.text,
    opacity: 0.6,
    textAlign: 'center',
  },
  versionText: {
    fontSize: 12,
    color: Colors.text,
    opacity: 0.4,
  },
});

