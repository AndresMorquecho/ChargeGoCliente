import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, Modal, TextInput, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Camera, CameraView } from 'expo-camera';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../ui/colors';
import { useApp } from '../context/AppContext';

interface Props {
  onClose: () => void;
  onSuccess: (stationName: string) => void;
}

export default function CameraQRScreen({ onClose, onSuccess }: Props) {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [scanned, setScanned] = useState(false);
  const [showManualInput, setShowManualInput] = useState(false);
  const [manualCode, setManualCode] = useState('123456'); // Pre-llenado con código de ejemplo
  const { startRental } = useApp();

  useEffect(() => {
    requestCameraPermission();
  }, []);

  const requestCameraPermission = async () => {
    const { status } = await Camera.requestCameraPermissionsAsync();
    setHasPermission(status === 'granted');
  };

  const handleBarCodeScanned = ({ type, data }: { type: string; data: string }) => {
    if (!scanned) {
      setScanned(true);
      // Simular que el QR escaneado corresponde a una estación
      const stationName = data.includes('station') ? data : 'Estación Centro Histórico';
      Alert.alert(
        'QR Escaneado',
        `Estación: ${stationName}`,
        [
          {
            text: 'Cancelar',
            onPress: () => setScanned(false),
            style: 'cancel',
          },
          {
            text: 'Confirmar',
            onPress: () => {
              startRental(stationName);
              onSuccess(stationName);
            },
          },
        ]
      );
    }
  };

  const handleSimulateScan = () => {
    const stationName = 'Estación Centro Histórico';
    startRental(stationName);
    onSuccess(stationName);
  };

  const handleManualCodeSubmit = () => {
    if (manualCode.length === 6) {
      const stationName = `Estación ${manualCode}`;
      startRental(stationName);
      setShowManualInput(false);
      setManualCode('');
      onSuccess(stationName);
    } else {
      Alert.alert('Error', 'Por favor ingresa los 6 dígitos del código');
    }
  };

  if (hasPermission === null) {
    return (
      <View style={styles.container}>
        <Text style={styles.message}>Solicitando permisos de cámara...</Text>
      </View>
    );
  }

  if (hasPermission === false) {
    return (
      <View style={styles.container}>
        <Ionicons name="camera-off" size={64} color={Colors.text} style={{ opacity: 0.3 }} />
        <Text style={styles.message}>No se otorgaron permisos de cámara</Text>
        <TouchableOpacity style={styles.button} onPress={requestCameraPermission}>
          <Text style={styles.buttonText}>Solicitar permisos nuevamente</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.simulateButton} onPress={handleSimulateScan}>
          <Text style={styles.simulateButtonText}>Simular escaneo</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.closeButton} onPress={onClose}>
          <Text style={styles.closeButtonText}>Cerrar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Si es web, mostrar versión sin cámara
  if (Platform.OS === 'web') {
    return (
      <>
        <View style={styles.container}>
          <View style={styles.webContainer}>
            {/* Close button */}
            <TouchableOpacity style={styles.webTopButton} onPress={onClose}>
              <Ionicons name="close" size={28} color={Colors.text} />
            </TouchableOpacity>

            {/* Scanner placeholder */}
            <View style={styles.webScannerContainer}>
              <View style={styles.webScannerFrame}>
                <Ionicons name="qr-code-outline" size={120} color={Colors.green} />
              </View>
              <Text style={styles.webScannerText}>
                Escaneo QR disponible solo en móvil
              </Text>
            </View>

            {/* Buttons */}
            <View style={styles.webButtonsContainer}>
              <TouchableOpacity style={styles.simulateButton} onPress={handleSimulateScan}>
                <Text style={styles.simulateButtonText}>Simular escaneo exitoso</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.webManualButton} onPress={() => setShowManualInput(true)}>
                <Ionicons name="keypad-outline" size={20} color={Colors.green} />
                <Text style={styles.manualButtonText}>Ingresar código manualmente</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Manual Code Input Modal */}
        <Modal visible={showManualInput} animationType="slide" presentationStyle="pageSheet">
          <SafeAreaView style={styles.modalContainer} edges={['top', 'bottom']}>
            <View style={styles.modalHeader}>
              <TouchableOpacity onPress={() => setShowManualInput(false)} style={styles.modalCloseButton}>
                <Ionicons name="arrow-back" size={28} color={Colors.text} />
              </TouchableOpacity>
              <Text style={styles.modalTitle}>Ingreso Manual</Text>
              <View style={{ width: 28 }} />
            </View>

            <View style={styles.modalContent}>
              <TouchableOpacity 
                style={styles.codeInputContainer}
                activeOpacity={1}
                onPress={() => {}}
              >
                <View style={styles.codeBoxes}>
                  {[0, 1, 2, 3, 4, 5].map((index) => (
                    <View key={index} style={[
                      styles.codeBox,
                      manualCode[index] && styles.codeBoxFilled
                    ]}>
                      <Text style={styles.codeBoxText}>
                        {manualCode[index] || '_'}
                      </Text>
                    </View>
                  ))}
                </View>
                
                <TextInput
                  style={styles.hiddenInput}
                  value={manualCode}
                  onChangeText={(text) => setManualCode(text.replace(/[^0-9]/g, '').slice(0, 6))}
                  keyboardType="number-pad"
                  maxLength={6}
                  autoFocus
                />
              </TouchableOpacity>

              <Text style={styles.instructionText}>
                Ingresa los 6 números debajo del código QR para usar ChargeGo
              </Text>

              <TouchableOpacity 
                style={[styles.submitButton, manualCode.length !== 6 && styles.submitButtonDisabled]}
                onPress={handleManualCodeSubmit}
                disabled={manualCode.length !== 6}
              >
                <Text style={styles.submitButtonText}>Confirmar</Text>
              </TouchableOpacity>
            </View>
          </SafeAreaView>
        </Modal>
      </>
    );
  }

  return (
    <>
      <View style={styles.container}>
        <CameraView
          style={styles.camera}
          facing="back"
          onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
        >
          <View style={styles.overlay}>
            {/* Close button */}
            <TouchableOpacity style={styles.topButton} onPress={onClose}>
              <Ionicons name="close" size={28} color={Colors.white} />
            </TouchableOpacity>

            {/* Scanner frame */}
            <View style={styles.scannerContainer}>
              <View style={styles.scannerFrame}>
                <View style={[styles.corner, styles.topLeft]} />
                <View style={[styles.corner, styles.topRight]} />
                <View style={[styles.corner, styles.bottomLeft]} />
                <View style={[styles.corner, styles.bottomRight]} />
              </View>
              <Text style={styles.scannerText}>
                Apunta al código QR de la estación
              </Text>
            </View>

            {/* Buttons */}
            <View style={styles.buttonsContainer}>
              <TouchableOpacity style={styles.simulateButton} onPress={handleSimulateScan}>
                <Text style={styles.simulateButtonText}>Simular escaneo exitoso</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.manualButton} onPress={() => setShowManualInput(true)}>
                <Ionicons name="keypad-outline" size={20} color={Colors.green} />
                <Text style={styles.manualButtonText}>Ingresar código manualmente</Text>
              </TouchableOpacity>
            </View>
          </View>
        </CameraView>
      </View>

      {/* Manual Code Input Modal */}
      <Modal visible={showManualInput} animationType="slide" presentationStyle="pageSheet">
        <SafeAreaView style={styles.modalContainer} edges={['top', 'bottom']}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setShowManualInput(false)} style={styles.modalCloseButton}>
              <Ionicons name="arrow-back" size={28} color={Colors.text} />
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Ingreso Manual</Text>
            <View style={{ width: 28 }} />
          </View>

          <View style={styles.modalContent}>
            <TouchableOpacity 
              style={styles.codeInputContainer}
              activeOpacity={1}
              onPress={() => {}}
            >
              <View style={styles.codeBoxes}>
                {[0, 1, 2, 3, 4, 5].map((index) => (
                  <View key={index} style={[
                    styles.codeBox,
                    manualCode[index] && styles.codeBoxFilled
                  ]}>
                    <Text style={styles.codeBoxText}>
                      {manualCode[index] || '_'}
                    </Text>
                  </View>
                ))}
              </View>
              
              <TextInput
                style={styles.hiddenInput}
                value={manualCode}
                onChangeText={(text) => setManualCode(text.replace(/[^0-9]/g, '').slice(0, 6))}
                keyboardType="number-pad"
                maxLength={6}
                autoFocus
              />
            </TouchableOpacity>

            <Text style={styles.instructionText}>
              Ingresa los 6 números debajo del código QR para usar ChargeGo
            </Text>

            <TouchableOpacity 
              style={[styles.submitButton, manualCode.length !== 6 && styles.submitButtonDisabled]}
              onPress={handleManualCodeSubmit}
              disabled={manualCode.length !== 6}
            >
              <Text style={styles.submitButtonText}>Confirmar</Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black,
    alignItems: 'center',
    justifyContent: 'center',
  },
  camera: {
    flex: 1,
    width: '100%',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  topButton: {
    position: 'absolute',
    top: 60,
    right: 20,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  scannerContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scannerFrame: {
    width: 280,
    height: 280,
    position: 'relative',
  },
  corner: {
    position: 'absolute',
    width: 40,
    height: 40,
    borderColor: Colors.green,
  },
  topLeft: {
    top: 0,
    left: 0,
    borderTopWidth: 4,
    borderLeftWidth: 4,
    borderTopLeftRadius: 8,
  },
  topRight: {
    top: 0,
    right: 0,
    borderTopWidth: 4,
    borderRightWidth: 4,
    borderTopRightRadius: 8,
  },
  bottomLeft: {
    bottom: 0,
    left: 0,
    borderBottomWidth: 4,
    borderLeftWidth: 4,
    borderBottomLeftRadius: 8,
  },
  bottomRight: {
    bottom: 0,
    right: 0,
    borderBottomWidth: 4,
    borderRightWidth: 4,
    borderBottomRightRadius: 8,
  },
  scannerText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 24,
    paddingHorizontal: 40,
  },
  buttonsContainer: {
    position: 'absolute',
    bottom: 40,
    left: 20,
    right: 20,
    gap: 12,
  },
  simulateButton: {
    backgroundColor: Colors.green,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  simulateButtonText: {
    color: Colors.black,
    fontSize: 16,
    fontWeight: '800',
  },
  manualButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  manualButtonText: {
    color: Colors.green,
    fontSize: 15,
    fontWeight: '700',
  },
  message: {
    fontSize: 16,
    color: Colors.white,
    textAlign: 'center',
    paddingHorizontal: 40,
    marginTop: 20,
  },
  button: {
    backgroundColor: Colors.green,
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    marginTop: 24,
  },
  buttonText: {
    color: Colors.black,
    fontSize: 16,
    fontWeight: '800',
  },
  closeButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    marginTop: 16,
  },
  closeButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
    opacity: 0.7,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  modalCloseButton: {
    padding: 4,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.text,
  },
  modalContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  codeInputContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  codeBoxes: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  codeBox: {
    width: 48,
    height: 64,
    backgroundColor: Colors.card,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Colors.border,
  },
  codeBoxFilled: {
    backgroundColor: Colors.white,
    borderColor: Colors.green,
    borderWidth: 2,
  },
  codeBoxText: {
    fontSize: 32,
    fontWeight: '800',
    color: Colors.text,
  },
  hiddenInput: {
    position: 'absolute',
    opacity: 0,
    width: 1,
    height: 1,
  },
  instructionText: {
    fontSize: 16,
    color: Colors.text,
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 20,
    marginBottom: 40,
  },
  submitButton: {
    backgroundColor: Colors.green,
    paddingVertical: 16,
    paddingHorizontal: 48,
    borderRadius: 12,
    shadowColor: Colors.green,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  submitButtonDisabled: {
    backgroundColor: Colors.border,
    opacity: 0.5,
  },
  submitButtonText: {
    color: Colors.black,
    fontSize: 18,
    fontWeight: '800',
  },
  webContainer: {
    flex: 1,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  webTopButton: {
    position: 'absolute',
    top: 60,
    right: 20,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  webScannerContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  webScannerFrame: {
    width: 240,
    height: 240,
    borderRadius: 24,
    backgroundColor: Colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: Colors.green,
    borderStyle: 'dashed',
    marginBottom: 24,
  },
  webScannerText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    opacity: 0.7,
    textAlign: 'center',
  },
  webButtonsContainer: {
    width: '100%',
    maxWidth: 400,
    paddingHorizontal: 20,
    gap: 12,
  },
  webManualButton: {
    backgroundColor: Colors.card,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
});

