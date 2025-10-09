import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Modal,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../ui/colors';
import { useApp } from '../context/AppContext';

interface Props {
  onSuccess: () => void;
  onClose?: () => void;
}

export default function AuthScreen({ onSuccess, onClose }: Props) {
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [email, setEmail] = useState('');
  const [cedula, setCedula] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [showCodeInput, setShowCodeInput] = useState(false);
  const [generatedCode, setGeneratedCode] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const { setRegistered } = useApp();

  const handleGoogleLogin = () => {
    // Simular login con Google
    setRegistered(true);
    onSuccess();
  };

  const handleSendCode = () => {
    if (!email) {
      Alert.alert('Error', 'Por favor ingresa tu correo electrónico');
      return;
    }

    if (!acceptedTerms) {
      Alert.alert('Términos y condiciones', 'Debes aceptar los términos y condiciones para continuar');
      return;
    }

    // Generar código de 6 dígitos
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedCode(code);
    setShowCodeInput(true);
  };

  const handleValidateCode = () => {
    if (verificationCode === generatedCode) {
      setRegistered(true);
      onSuccess();
    } else {
      Alert.alert('Código incorrecto', 'El código ingresado no es válido');
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <View style={styles.modalHeader}>
        {onClose && (
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Ionicons name="close" size={28} color={Colors.text} />
          </TouchableOpacity>
        )}
      </View>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Bienvenido</Text>
          <Text style={styles.subtitle}>Ingresa o crea tu cuenta ChargeGo</Text>
        </View>

        {!showEmailForm ? (
          <View style={styles.optionsContainer}>
            {/* Google login */}
            <TouchableOpacity style={styles.googleButton} onPress={handleGoogleLogin}>
              <Ionicons name="logo-google" size={24} color={Colors.text} />
              <Text style={styles.googleButtonText}>Iniciar sesión con Google</Text>
            </TouchableOpacity>

            {/* Email register */}
            <TouchableOpacity
              style={styles.emailButton}
              onPress={() => setShowEmailForm(true)}
            >
              <Ionicons name="mail-outline" size={24} color={Colors.white} />
              <Text style={styles.emailButtonText}>Registrarse con correo electrónico</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.formContainer}>
            {!showCodeInput ? (
              <>
                <Text style={styles.formTitle}>Registro con correo</Text>

                <View style={styles.inputContainer}>
                  <Text style={styles.label}>Correo electrónico *</Text>
                  <TextInput
                    style={styles.input}
                    value={email}
                    onChangeText={setEmail}
                    placeholder="correo@ejemplo.com"
                    placeholderTextColor="#9AA0A6"
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                </View>

                <View style={styles.inputContainer}>
                  <Text style={styles.label}>Cédula (opcional)</Text>
                  <TextInput
                    style={styles.input}
                    value={cedula}
                    onChangeText={setCedula}
                    placeholder="1234567890"
                    placeholderTextColor="#9AA0A6"
                    keyboardType="numeric"
                  />
                </View>

                {/* Terms and conditions */}
                <TouchableOpacity
                  style={styles.checkboxContainer}
                  onPress={() => setAcceptedTerms(!acceptedTerms)}
                >
                  <View style={[styles.checkbox, acceptedTerms && styles.checkboxChecked]}>
                    {acceptedTerms && (
                      <Ionicons name="checkmark" size={16} color={Colors.black} />
                    )}
                  </View>
                  <Text style={styles.checkboxLabel}>
                    Acepto los términos y condiciones
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.submitButton, !acceptedTerms && styles.submitButtonDisabled]}
                  onPress={handleSendCode}
                  disabled={!acceptedTerms}
                >
                  <Text style={styles.submitButtonText}>Enviar código de verificación</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.backButton}
                  onPress={() => setShowEmailForm(false)}
                >
                  <Text style={styles.backButtonText}>Volver</Text>
                </TouchableOpacity>
              </>
            ) : (
              <>
                <Text style={styles.formTitle}>Verificación de correo</Text>
                <Text style={styles.codeMessage}>
                  Hemos enviado un código de verificación a:{'\n'}
                  <Text style={styles.emailHighlight}>{email}</Text>
                </Text>

                <View style={styles.codeDisplayContainer}>
                  <Text style={styles.codeDisplayLabel}>Código enviado:</Text>
                  <Text style={styles.codeDisplayValue}>{generatedCode}</Text>
                </View>

                <View style={styles.inputContainer}>
                  <Text style={styles.label}>Ingresa el código</Text>
                  <TextInput
                    style={styles.input}
                    value={verificationCode}
                    onChangeText={setVerificationCode}
                    placeholder="123456"
                    placeholderTextColor="#9AA0A6"
                    keyboardType="numeric"
                    maxLength={6}
                  />
                </View>

                <TouchableOpacity style={styles.submitButton} onPress={handleValidateCode}>
                  <Text style={styles.submitButtonText}>Validar código</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.backButton}
                  onPress={() => {
                    setShowCodeInput(false);
                    setVerificationCode('');
                    setGeneratedCode('');
                  }}
                >
                  <Text style={styles.backButtonText}>Volver</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  closeButton: {
    padding: 4,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingVertical: 20,
  },
  header: {
    marginBottom: 40,
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: '900',
    color: Colors.text,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.text,
    opacity: 0.7,
    textAlign: 'center',
  },
  optionsContainer: {
    gap: 16,
  },
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.white,
    borderWidth: 2,
    borderColor: Colors.border,
    paddingVertical: 16,
    borderRadius: 12,
    gap: 12,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  googleButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
  },
  emailButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.green,
    paddingVertical: 16,
    borderRadius: 12,
    gap: 12,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  emailButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.black,
  },
  formContainer: {
    gap: 20,
  },
  formTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: Colors.text,
    marginBottom: 8,
  },
  inputContainer: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
  },
  input: {
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: Colors.text,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 8,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: Colors.border,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: Colors.green,
    borderColor: Colors.green,
  },
  checkboxLabel: {
    fontSize: 14,
    color: Colors.text,
    flex: 1,
  },
  submitButton: {
    backgroundColor: Colors.green,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  submitButtonDisabled: {
    opacity: 0.5,
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.black,
  },
  backButton: {
    paddingVertical: 12,
    alignItems: 'center',
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    opacity: 0.7,
  },
  codeMessage: {
    fontSize: 16,
    color: Colors.text,
    opacity: 0.8,
    textAlign: 'center',
    marginBottom: 16,
  },
  emailHighlight: {
    fontWeight: '700',
    color: Colors.green,
  },
  codeDisplayContainer: {
    backgroundColor: Colors.green,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 16,
  },
  codeDisplayLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.black,
    opacity: 0.7,
    marginBottom: 4,
  },
  codeDisplayValue: {
    fontSize: 32,
    fontWeight: '900',
    color: Colors.black,
    letterSpacing: 4,
  },
});
