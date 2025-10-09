import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ImageBackground, Dimensions, Alert, Modal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../ui/colors';
import { useApp } from '../context/AppContext';
import stations from '../store/stations.json';
import SideMenu from '../components/SideMenu';
import InviteFriendsScreen from './InviteFriendsScreen';
import HistoryScreen from './HistoryScreen';
import WalletScreen from './WalletScreen';
import PaymentMethodsScreen from './PaymentMethodsScreen';
import ProfileScreen from './ProfileScreen';
import HowToUseScreen from './HowToUseScreen';
import FAQScreen from './FAQScreen';
import ReportProblemScreen from './ReportProblemScreen';
import AboutScreen from './AboutScreen';

const { width, height } = Dimensions.get('window');

interface Props {
  onScanPress: () => void;
}

export default function MapScreen({ onScanPress }: Props) {
  const { isRegistered, setRegistered } = useApp();
  const [showSideMenu, setShowSideMenu] = useState(false);
  const [showInviteFriends, setShowInviteFriends] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [showWallet, setShowWallet] = useState(false);
  const [showPaymentMethods, setShowPaymentMethods] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showDeleteAccountModal, setShowDeleteAccountModal] = useState(false);
  const [showHowToUse, setShowHowToUse] = useState(false);
  const [showFAQ, setShowFAQ] = useState(false);
  const [showReportProblem, setShowReportProblem] = useState(false);
  const [showAbout, setShowAbout] = useState(false);

  const handleScanPress = () => {
    onScanPress();
  };

  const handleInviteFriends = () => {
    setShowInviteFriends(true);
  };

  const handleLogout = () => {
    setRegistered(false);
    setShowLogoutModal(false);
    Alert.alert('Sesión cerrada', 'Has cerrado sesión correctamente');
  };

  const handleDeleteAccount = () => {
    setShowDeleteAccountModal(false);
    Alert.alert('Cuenta eliminada', 'Tu cuenta ha sido eliminada permanentemente');
  };

  const handleMenuNavigation = (screen: string) => {
    switch (screen) {
      case 'Historial':
        setShowHistory(true);
        break;
      case 'Mi Cartera':
        setShowWallet(true);
        break;
      case 'Métodos de pago':
        setShowPaymentMethods(true);
        break;
      case 'Perfil':
        setShowProfile(true);
        break;
      case 'Cerrar sesión':
        setShowLogoutModal(true);
        break;
      case 'Borrar cuenta':
        setShowDeleteAccountModal(true);
        break;
      case 'Como utilizar':
        setShowHowToUse(true);
        break;
      case 'Preguntas frecuentes':
        setShowFAQ(true);
        break;
      case 'Reportar problema':
        setShowReportProblem(true);
        break;
      case 'Sobre nosotros':
        setShowAbout(true);
        break;
      default:
        Alert.alert('Navegación', `Navegando a: ${screen}`);
    }
  };

  // Generar posiciones simuladas para los marcadores
  const getMarkerPosition = (index: number) => {
    const positions = [
      { x: width * 0.2, y: height * 0.3 },
      { x: width * 0.7, y: height * 0.4 },
      { x: width * 0.3, y: height * 0.6 },
      { x: width * 0.8, y: height * 0.7 },
      { x: width * 0.5, y: height * 0.5 },
      { x: width * 0.15, y: height * 0.8 },
    ];
    return positions[index % positions.length];
  };

  return (
    <View style={styles.container}>
      {/* Map background */}
      <View style={styles.mapBackground}>
        {/* Hamburger menu button */}
        <TouchableOpacity 
          style={styles.hamburgerButton} 
          onPress={() => setShowSideMenu(true)}
          activeOpacity={0.8}
        >
          <Ionicons name="menu" size={24} color={Colors.black} />
        </TouchableOpacity>

        <View style={styles.mapGrid}>
          {/* Simular líneas de mapa */}
          {Array.from({ length: 8 }).map((_, i) => (
            <View key={`h-${i}`} style={[styles.gridLine, styles.horizontalLine, { top: (height / 8) * i }]} />
          ))}
          {Array.from({ length: 6 }).map((_, i) => (
            <View key={`v-${i}`} style={[styles.gridLine, styles.verticalLine, { left: (width / 6) * i }]} />
          ))}
        </View>

        {/* Station markers */}
        {stations.slice(0, 6).map((station: any, index: number) => {
          const position = getMarkerPosition(index);
          return (
            <TouchableOpacity
              key={station.id}
              style={[styles.markerContainer, { left: position.x - 20, top: position.y - 20 }]}
              activeOpacity={0.8}
            >
              <Ionicons name="flash" size={24} color={Colors.green} />
            </TouchableOpacity>
          );
        })}

        {/* User location indicator */}
        <View style={[styles.userLocation, { left: width * 0.4, top: height * 0.4 }]}>
          <Ionicons name="location" size={20} color={Colors.green} />
        </View>

        {/* Map overlay info */}
        <View style={styles.mapOverlay}>
          <View style={styles.mapInfo}>
            <Ionicons name="map" size={16} color={Colors.green} />
            <Text style={styles.mapInfoText}>Quito, Ecuador</Text>
          </View>
        </View>
      </View>

      {/* Scan button overlay */}
      <View style={styles.scanButtonContainer}>
        <TouchableOpacity
          style={styles.scanButton}
          onPress={handleScanPress}
          activeOpacity={0.8}
        >
          <Ionicons name="qr-code" size={32} color={Colors.black} />
          <Text style={styles.scanButtonText}>SCAN</Text>
        </TouchableOpacity>
      </View>

      {/* Side Menu */}
      <SideMenu 
        visible={showSideMenu} 
        onClose={() => setShowSideMenu(false)}
        onNavigate={handleMenuNavigation}
        onInviteFriends={handleInviteFriends}
      />

      {/* Invite Friends Screen */}
      <InviteFriendsScreen
        visible={showInviteFriends}
        onClose={() => setShowInviteFriends(false)}
      />

      {/* History Screen */}
      <HistoryScreen
        visible={showHistory}
        onClose={() => setShowHistory(false)}
      />

      {/* Wallet Screen */}
      <WalletScreen
        visible={showWallet}
        onClose={() => setShowWallet(false)}
      />

      {/* Payment Methods Screen */}
      <PaymentMethodsScreen
        visible={showPaymentMethods}
        onClose={() => setShowPaymentMethods(false)}
      />

      {/* Profile Screen */}
      <ProfileScreen
        visible={showProfile}
        onClose={() => setShowProfile(false)}
      />

      {/* How To Use Screen */}
      <HowToUseScreen
        visible={showHowToUse}
        onClose={() => setShowHowToUse(false)}
      />

      {/* FAQ Screen */}
      <FAQScreen
        visible={showFAQ}
        onClose={() => setShowFAQ(false)}
      />

      {/* Report Problem Screen */}
      <ReportProblemScreen
        visible={showReportProblem}
        onClose={() => setShowReportProblem(false)}
      />

      {/* About Screen */}
      <AboutScreen
        visible={showAbout}
        onClose={() => setShowAbout(false)}
      />

      {/* Logout Confirmation Modal */}
      <Modal visible={showLogoutModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Ionicons name="log-out-outline" size={48} color={Colors.text} />
            <Text style={styles.modalTitle}>¿Cerrar sesión?</Text>
            <Text style={styles.modalText}>
              Podrás volver a iniciar sesión en cualquier momento
            </Text>
            <View style={styles.modalButtons}>
              <TouchableOpacity 
                style={[styles.modalButton, styles.modalButtonCancel]}
                onPress={() => setShowLogoutModal(false)}
              >
                <Text style={styles.modalButtonTextCancel}>No</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.modalButton, styles.modalButtonConfirm]}
                onPress={handleLogout}
              >
                <Text style={styles.modalButtonTextConfirm}>Sí, cerrar sesión</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Delete Account Confirmation Modal */}
      <Modal visible={showDeleteAccountModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Ionicons name="warning-outline" size={48} color="#ff3b30" />
            <Text style={styles.modalTitle}>¿Borrar mi cuenta?</Text>
            <Text style={styles.modalText}>
              Esta acción es permanente y no se puede deshacer. Se eliminarán todos tus datos, historial de rentas y métodos de pago.
            </Text>
            <View style={styles.modalButtons}>
              <TouchableOpacity 
                style={[styles.modalButton, styles.modalButtonCancel]}
                onPress={() => setShowDeleteAccountModal(false)}
              >
                <Text style={styles.modalButtonTextCancel}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.modalButton, styles.modalButtonDelete]}
                onPress={handleDeleteAccount}
              >
                <Text style={styles.modalButtonTextDelete}>Sí, borrar cuenta</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  mapBackground: {
    flex: 1,
    backgroundColor: '#E8F5E8',
    position: 'relative',
  },
  mapGrid: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  gridLine: {
    position: 'absolute',
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
  },
  horizontalLine: {
    width: '100%',
    height: 1,
  },
  verticalLine: {
    width: 1,
    height: '100%',
  },
  markerContainer: {
    position: 'absolute',
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Colors.green,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  userLocation: {
    position: 'absolute',
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.green,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: Colors.white,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  hamburgerButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    zIndex: 10,
  },
  mapOverlay: {
    position: 'absolute',
    top: 50,
    right: 20,
  },
  mapInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 6,
  },
  mapInfoText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
  },
  scanButtonContainer: {
    position: 'absolute',
    bottom: 40,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  scanButton: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: Colors.green,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
    gap: 4,
  },
  scanButtonText: {
    color: Colors.black,
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 1,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContainer: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 24,
    width: '100%',
    maxWidth: 400,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.text,
    marginTop: 16,
    marginBottom: 12,
    textAlign: 'center',
  },
  modalText: {
    fontSize: 15,
    color: Colors.text,
    opacity: 0.7,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  modalButtonCancel: {
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  modalButtonConfirm: {
    backgroundColor: Colors.green,
  },
  modalButtonDelete: {
    backgroundColor: '#ff3b30',
  },
  modalButtonTextCancel: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
  },
  modalButtonTextConfirm: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.black,
  },
  modalButtonTextDelete: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.white,
  },
});

