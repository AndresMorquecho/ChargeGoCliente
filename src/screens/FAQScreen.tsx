import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../ui/colors';

interface Props {
  visible: boolean;
  onClose: () => void;
}

interface FAQ {
  id: number;
  question: string;
  answer: string;
  icon: keyof typeof Ionicons.glyphMap;
}

const faqs: FAQ[] = [
  {
    id: 1,
    question: '¿Cómo funciona el servicio de ChargeGo?',
    answer: 'ChargeGo es un servicio de alquiler de baterías portátiles. Simplemente escanea el código QR de cualquier estación, retira una batería, úsala para cargar tu dispositivo y devuélvela en cualquier estación cuando termines. El cobro se realiza automáticamente según el tiempo de uso.',
    icon: 'help-circle-outline',
  },
  {
    id: 2,
    question: '¿Cuánto cuesta alquilar una batería?',
    answer: 'El costo es de $0.10 por minuto de uso. Los primeros 5 minutos son gratuitos. Puedes ver el costo estimado en tiempo real mientras usas la batería. El pago se procesa automáticamente cuando devuelves la batería.',
    icon: 'cash-outline',
  },
  {
    id: 3,
    question: '¿Qué hago si no puedo devolver la batería?',
    answer: 'Si tienes problemas para devolver la batería, puedes reportarlo desde la app en la sección "Reportar problema". También puedes acudir a cualquier otra estación ChargeGo cercana. Si la batería se pierde o daña, se aplicará un cargo adicional según nuestros términos de servicio.',
    icon: 'warning-outline',
  },
  {
    id: 4,
    question: '¿Las baterías son compatibles con mi dispositivo?',
    answer: 'Nuestras baterías incluyen cables Lightning (iPhone), USB-C y Micro-USB, compatibles con la mayoría de smartphones y tablets. Tienen capacidad de 10,000 mAh y soportan carga rápida. Si tu dispositivo tiene un puerto de carga estándar, funcionará sin problemas.',
    icon: 'phone-portrait-outline',
  },
];

export default function FAQScreen({ visible, onClose }: Props) {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet">
      <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Ionicons name="arrow-back" size={28} color={Colors.text} />
          </TouchableOpacity>
          <Text style={styles.title}>Preguntas Frecuentes</Text>
          <View style={{ width: 28 }} />
        </View>

        <ScrollView style={styles.content}>
          <View style={styles.introCard}>
            <Ionicons name="chatbubble-ellipses-outline" size={48} color={Colors.green} />
            <Text style={styles.introTitle}>¿Tienes dudas?</Text>
            <Text style={styles.introSubtitle}>
              Aquí encontrarás respuestas a las preguntas más comunes
            </Text>
          </View>

          <View style={styles.faqList}>
            {faqs.map((faq) => (
              <View key={faq.id} style={styles.faqItem}>
                <TouchableOpacity
                  style={[
                    styles.faqHeader,
                    expandedId === faq.id && styles.faqHeaderExpanded,
                  ]}
                  onPress={() => toggleExpand(faq.id)}
                  activeOpacity={0.7}
                >
                  <View style={styles.faqIconContainer}>
                    <Ionicons name={faq.icon} size={24} color={Colors.green} />
                  </View>
                  <Text style={styles.faqQuestion}>{faq.question}</Text>
                  <Ionicons
                    name={expandedId === faq.id ? 'chevron-up' : 'chevron-down'}
                    size={24}
                    color={Colors.text}
                  />
                </TouchableOpacity>

                {expandedId === faq.id && (
                  <View style={styles.faqAnswer}>
                    <Text style={styles.faqAnswerText}>{faq.answer}</Text>
                  </View>
                )}
              </View>
            ))}
          </View>

          <View style={styles.contactCard}>
            <Ionicons name="mail-outline" size={32} color={Colors.green} />
            <Text style={styles.contactTitle}>¿No encontraste tu respuesta?</Text>
            <Text style={styles.contactText}>
              Contáctanos en soporte@chargego.com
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
  faqList: {
    marginBottom: 24,
  },
  faqItem: {
    backgroundColor: Colors.card,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  faqHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 12,
  },
  faqHeaderExpanded: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  faqIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.green,
  },
  faqQuestion: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
    lineHeight: 22,
  },
  faqAnswer: {
    padding: 16,
    paddingTop: 8,
    backgroundColor: Colors.white,
  },
  faqAnswerText: {
    fontSize: 15,
    color: Colors.text,
    opacity: 0.8,
    lineHeight: 24,
  },
  contactCard: {
    alignItems: 'center',
    backgroundColor: Colors.green,
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
  },
  contactTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.black,
    marginTop: 12,
    marginBottom: 8,
    textAlign: 'center',
  },
  contactText: {
    fontSize: 15,
    color: Colors.black,
    opacity: 0.8,
    textAlign: 'center',
  },
});

