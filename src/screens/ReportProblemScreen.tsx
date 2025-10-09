import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Modal, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../ui/colors';

interface Props {
  visible: boolean;
  onClose: () => void;
}

const problemTypes = [
  { id: 'unable-charge', label: 'Unable to charge' },
  { id: 'unable-eject', label: 'Unable to eject' },
  { id: 'unable-pay', label: 'Unable to pay' },
];

export default function ReportProblemScreen({ visible, onClose }: Props) {
  const [qrScanned, setQrScanned] = useState(false);
  const [selectedProblem, setSelectedProblem] = useState<string>('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [specificQuestion, setSpecificQuestion] = useState('');
  const [photos, setPhotos] = useState<number[]>([]);

  const handleScanQR = () => {
    // Simular escaneo de QR
    setQrScanned(true);
    Alert.alert('QR Escaneado', 'Equipo defectuoso identificado correctamente');
  };

  const handleAddPhoto = () => {
    if (photos.length < 4) {
      setPhotos([...photos, photos.length + 1]);
    } else {
      Alert.alert('Límite alcanzado', 'No puedes subir más de 4 fotos');
    }
  };

  const handleRemovePhoto = (index: number) => {
    setPhotos(photos.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    if (!selectedProblem) {
      Alert.alert('Error', 'Por favor selecciona el tipo de problema');
      return;
    }
    if (!phoneNumber) {
      Alert.alert('Error', 'Por favor ingresa tu número de teléfono');
      return;
    }
    if (!specificQuestion) {
      Alert.alert('Error', 'Por favor describe el problema específico');
      return;
    }

    Alert.alert(
      'Reporte enviado',
      'Tu reporte ha sido enviado correctamente. Nos pondremos en contacto contigo pronto.',
      [
        {
          text: 'OK',
          onPress: () => {
            // Limpiar formulario
            setQrScanned(false);
            setSelectedProblem('');
            setPhoneNumber('');
            setSpecificQuestion('');
            setPhotos([]);
            onClose();
          },
        },
      ]
    );
  };

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet">
      <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Ionicons name="arrow-back" size={28} color={Colors.text} />
          </TouchableOpacity>
          <Text style={styles.title}>Reportar problema</Text>
          <View style={{ width: 28 }} />
        </View>

        <ScrollView style={styles.content}>
          {/* QR Scanner Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Escanee el código QR del equipo defectuoso</Text>
            <TouchableOpacity 
              style={[styles.qrScanButton, qrScanned && styles.qrScannedButton]}
              onPress={handleScanQR}
            >
              <Ionicons 
                name={qrScanned ? "checkmark-circle" : "qr-code-outline"} 
                size={48} 
                color={qrScanned ? Colors.green : Colors.text} 
              />
              <Text style={[styles.qrScanText, qrScanned && styles.qrScannedText]}>
                {qrScanned ? 'QR Escaneado correctamente' : 'Escanear y comprobar'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Problem Type Selection */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              Seleccione el tipo de problema <Text style={styles.required}>*</Text>
            </Text>
            <View style={styles.problemTypes}>
              {problemTypes.map((type) => (
                <TouchableOpacity
                  key={type.id}
                  style={[
                    styles.problemTypeButton,
                    selectedProblem === type.id && styles.problemTypeButtonSelected,
                  ]}
                  onPress={() => setSelectedProblem(type.id)}
                >
                  <View style={[
                    styles.radioButton,
                    selectedProblem === type.id && styles.radioButtonSelected,
                  ]}>
                    {selectedProblem === type.id && (
                      <View style={styles.radioButtonInner} />
                    )}
                  </View>
                  <Text style={[
                    styles.problemTypeText,
                    selectedProblem === type.id && styles.problemTypeTextSelected,
                  ]}>
                    {type.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Phone Number */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              Ingrese su número de teléfono <Text style={styles.required}>*</Text>
            </Text>
            <TextInput
              style={styles.input}
              placeholder="+593 999 999 999"
              placeholderTextColor="#888"
              keyboardType="phone-pad"
              value={phoneNumber}
              onChangeText={setPhoneNumber}
            />
          </View>

          {/* Specific Question */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              Introduzca una pregunta específica <Text style={styles.required}>*</Text>
            </Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Describe detalladamente el problema que experimentaste..."
              placeholderTextColor="#888"
              multiline
              numberOfLines={4}
              textAlignVertical="top"
              value={specificQuestion}
              onChangeText={setSpecificQuestion}
            />
          </View>

          {/* Photo Upload */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              Sube fotos relacionadas con el problema (no más de 4)
            </Text>
            <View style={styles.photosContainer}>
              {photos.map((photo, index) => (
                <View key={index} style={styles.photoCard}>
                  <Ionicons name="image" size={40} color={Colors.green} />
                  <Text style={styles.photoLabel}>Foto {photo}</Text>
                  <TouchableOpacity 
                    style={styles.removePhotoButton}
                    onPress={() => handleRemovePhoto(index)}
                  >
                    <Ionicons name="close-circle" size={20} color="#ff3b30" />
                  </TouchableOpacity>
                </View>
              ))}
              {photos.length < 4 && (
                <TouchableOpacity 
                  style={styles.addPhotoButton}
                  onPress={handleAddPhoto}
                >
                  <Ionicons name="camera-outline" size={40} color={Colors.green} />
                  <Text style={styles.addPhotoText}>Agregar foto</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>

          {/* Submit Button */}
          <TouchableOpacity 
            style={styles.submitButton}
            onPress={handleSubmit}
          >
            <Text style={styles.submitButtonText}>Enviar</Text>
          </TouchableOpacity>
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
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 12,
  },
  required: {
    color: '#ff3b30',
  },
  qrScanButton: {
    backgroundColor: Colors.card,
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    gap: 12,
    borderWidth: 2,
    borderColor: Colors.border,
    borderStyle: 'dashed',
  },
  qrScannedButton: {
    backgroundColor: Colors.white,
    borderColor: Colors.green,
    borderStyle: 'solid',
  },
  qrScanText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
  },
  qrScannedText: {
    color: Colors.green,
  },
  problemTypes: {
    gap: 12,
  },
  problemTypeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: 12,
    padding: 16,
    gap: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  problemTypeButtonSelected: {
    backgroundColor: Colors.white,
    borderColor: Colors.green,
    borderWidth: 2,
  },
  radioButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioButtonSelected: {
    borderColor: Colors.green,
  },
  radioButtonInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.green,
  },
  problemTypeText: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.text,
    flex: 1,
  },
  problemTypeTextSelected: {
    color: Colors.green,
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
  textArea: {
    minHeight: 120,
    paddingTop: 16,
  },
  photosContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  photoCard: {
    width: '48%',
    aspectRatio: 1,
    backgroundColor: Colors.card,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    position: 'relative',
  },
  photoLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.text,
    marginTop: 8,
  },
  removePhotoButton: {
    position: 'absolute',
    top: 8,
    right: 8,
  },
  addPhotoButton: {
    width: '48%',
    aspectRatio: 1,
    backgroundColor: Colors.card,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Colors.green,
    borderStyle: 'dashed',
  },
  addPhotoText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.green,
    marginTop: 8,
  },
  submitButton: {
    backgroundColor: Colors.green,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 24,
    shadowColor: Colors.green,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  submitButtonText: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.black,
  },
});

