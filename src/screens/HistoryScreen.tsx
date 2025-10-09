import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Modal, TextInput, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../ui/colors';
import { useApp } from '../context/AppContext';

interface Props {
  visible: boolean;
  onClose: () => void;
}

export default function HistoryScreen({ visible, onClose }: Props) {
  const { rentals, activeRental, finishRental } = useApp();
  const [showActiveRentalDetail, setShowActiveRentalDetail] = useState(false);
  const [showReturnProcess, setShowReturnProcess] = useState(false);
  const [returnStep, setReturnStep] = useState<'insert' | 'verifying' | 'processing' | 'completed'>('insert');
  const [showReportModal, setShowReportModal] = useState(false);
  const [selectedProblem, setSelectedProblem] = useState('');
  const [problemDetails, setProblemDetails] = useState('');
  
  const finishedRentals = rentals.filter(r => r.status === 'finalizada');

  const handleActiveRentalPress = () => {
    setShowActiveRentalDetail(true);
  };

  const handleReturnCharger = () => {
    setShowReturnProcess(true);
    setReturnStep('insert');
    
    // Simular proceso de devolución
    setTimeout(() => setReturnStep('verifying'), 2000);
    setTimeout(() => setReturnStep('processing'), 4000);
    setTimeout(() => {
      setReturnStep('completed');
      finishRental();
    }, 6000);
    setTimeout(() => {
      setShowReturnProcess(false);
      setShowActiveRentalDetail(false);
      setReturnStep('insert');
    }, 8000);
  };

  const handleReportProblem = () => {
    setShowReportModal(true);
  };

  const handleSendReport = () => {
    if (!selectedProblem) {
      Alert.alert('Error', 'Por favor selecciona un tipo de problema');
      return;
    }
    if (!problemDetails) {
      Alert.alert('Error', 'Por favor describe el problema');
      return;
    }

    Alert.alert('Reporte enviado', 'Tu reporte ha sido recibido. Te contactaremos pronto.');
    setShowReportModal(false);
    setSelectedProblem('');
    setProblemDetails('');
  };

  return (
    <>
      <Modal visible={visible} animationType="slide" presentationStyle="pageSheet">
        <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
          <View style={styles.header}>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Ionicons name="arrow-back" size={28} color={Colors.text} />
            </TouchableOpacity>
            <Text style={styles.title}>Historial</Text>
            <View style={{ width: 28 }} />
          </View>

          <ScrollView style={styles.content}>
            {/* Active Rental Card (Destacada) */}
            {activeRental && (
              <TouchableOpacity 
                style={styles.activeRentalCard}
                onPress={handleActiveRentalPress}
                activeOpacity={0.8}
              >
                <View style={styles.activeRentalHeader}>
                  <View style={styles.activeRentalBadge}>
                    <Ionicons name="flash" size={20} color={Colors.black} />
                    <Text style={styles.activeRentalBadgeText}>Renta Activa</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={24} color={Colors.black} />
                </View>
                <Text style={styles.activeRentalStation}>{activeRental.station}</Text>
                <View style={styles.activeRentalInfo}>
                  <View style={styles.activeRentalInfoItem}>
                    <Ionicons name="time-outline" size={18} color={Colors.black} />
                    <Text style={styles.activeRentalInfoText}>
                      {formatActiveTime(activeRental.startAt)}
                    </Text>
                  </View>
                  <View style={styles.activeRentalInfoItem}>
                    <Ionicons name="cash-outline" size={18} color={Colors.black} />
                    <Text style={styles.activeRentalInfoText}>
                      ${calculateCurrentCost(activeRental.startAt, activeRental.pricePerMinute)}
                    </Text>
                  </View>
                </View>
                <View style={styles.tapToView}>
                  <Text style={styles.tapToViewText}>Toca para ver detalles</Text>
                </View>
              </TouchableOpacity>
            )}

            {/* Historial de rentas finalizadas */}
            {finishedRentals.length === 0 && !activeRental ? (
              <View style={styles.emptyContainer}>
                <Ionicons name="time-outline" size={80} color={Colors.border} />
                <Text style={styles.emptyTitle}>No hay nada aquí por ahora</Text>
                <Text style={styles.emptySubtitle}>
                  Tus rentas aparecerán aquí una vez que comiences a usar ChargeGo
                </Text>
              </View>
            ) : (
              <View style={styles.listContainer}>
                {finishedRentals.length > 0 && (
                  <Text style={styles.sectionTitle}>Rentas anteriores</Text>
                )}
                {finishedRentals.map((rental) => (
                  <View key={rental.id} style={styles.rentalCard}>
                    <View style={styles.rentalHeader}>
                      <Ionicons name="checkmark-circle" size={24} color={Colors.text} />
                      <View style={styles.rentalInfo}>
                        <Text style={styles.rentalStation}>{rental.station}</Text>
                        <Text style={styles.rentalDate}>
                          {new Date(rental.startAt).toLocaleDateString('es-ES', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </Text>
                      </View>
                      <View style={styles.rentalStatus}>
                        <Text style={[styles.statusBadge, styles.statusFinished]}>
                          Finalizada
                        </Text>
                        {rental.amount && (
                          <Text style={styles.rentalAmount}>${rental.amount.toFixed(2)}</Text>
                        )}
                      </View>
                    </View>
                    {rental.endAt && (
                      <View style={styles.rentalDetails}>
                        <Text style={styles.detailText}>
                          Duración: {Math.round((rental.endAt - rental.startAt) / 60000)} min
                        </Text>
                      </View>
                    )}
                  </View>
                ))}
              </View>
            )}
          </ScrollView>
        </SafeAreaView>
      </Modal>

      {/* Active Rental Detail Modal */}
      {activeRental && (
        <Modal visible={showActiveRentalDetail} animationType="slide" presentationStyle="pageSheet">
          <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
            <View style={styles.header}>
              <TouchableOpacity onPress={() => setShowActiveRentalDetail(false)} style={styles.closeButton}>
                <Ionicons name="arrow-back" size={28} color={Colors.text} />
              </TouchableOpacity>
              <Text style={styles.title}>Renta Activa</Text>
              <View style={{ width: 28 }} />
            </View>

            <ScrollView style={styles.content}>
              {/* Station Info */}
              <View style={styles.detailCard}>
                <Ionicons name="location" size={32} color={Colors.green} />
                <Text style={styles.detailStation}>{activeRental.station}</Text>
              </View>

              {/* Time and Cost */}
              <View style={styles.metricsContainer}>
                <View style={styles.metricCard}>
                  <Ionicons name="time" size={40} color={Colors.green} />
                  <Text style={styles.metricLabel}>Tiempo transcurrido</Text>
                  <Text style={styles.metricValue}>{formatActiveTime(activeRental.startAt)}</Text>
                </View>
                <View style={styles.metricCard}>
                  <Ionicons name="cash" size={40} color={Colors.green} />
                  <Text style={styles.metricLabel}>Costo estimado</Text>
                  <Text style={styles.metricValue}>
                    ${calculateCurrentCost(activeRental.startAt, activeRental.pricePerMinute)}
                  </Text>
                </View>
              </View>

              {/* Started at */}
              <View style={styles.infoCard}>
                <Text style={styles.infoLabel}>Inicio de renta</Text>
                <Text style={styles.infoValue}>
                  {new Date(activeRental.startAt).toLocaleDateString('es-ES', {
                    day: '2-digit',
                    month: 'long',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </Text>
              </View>

              <View style={styles.infoCard}>
                <Text style={styles.infoLabel}>Tarifa por minuto</Text>
                <Text style={styles.infoValue}>${activeRental.pricePerMinute.toFixed(2)}/min</Text>
              </View>

              {/* Action Buttons */}
              <TouchableOpacity style={styles.returnButton} onPress={handleReturnCharger}>
                <Ionicons name="return-down-back" size={24} color={Colors.black} />
                <Text style={styles.returnButtonText}>Devolver cargador</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.reportButton} onPress={handleReportProblem}>
                <Ionicons name="warning-outline" size={24} color={Colors.text} />
                <Text style={styles.reportButtonText}>Reportar problema</Text>
              </TouchableOpacity>
            </ScrollView>

            {/* Return Process Overlay */}
            {showReturnProcess && (
              <View style={styles.processOverlay}>
                <View style={styles.processCard}>
                  {returnStep === 'insert' && (
                    <>
                      <Ionicons name="arrow-down-circle-outline" size={80} color={Colors.green} />
                      <Text style={styles.processTitle}>Ingrese el dispositivo en la estación</Text>
                      <Text style={styles.processText}>Coloca el cargador en el puerto de devolución</Text>
                      <ActivityIndicator size="large" color={Colors.green} style={{ marginTop: 24 }} />
                    </>
                  )}
                  {returnStep === 'verifying' && (
                    <>
                      <ActivityIndicator size={80} color={Colors.green} />
                      <Text style={styles.processTitle}>Verificando...</Text>
                      <Text style={styles.processText}>Comprobando el estado del dispositivo</Text>
                    </>
                  )}
                  {returnStep === 'processing' && (
                    <>
                      <ActivityIndicator size={80} color={Colors.green} />
                      <Text style={styles.processTitle}>Procesando pago</Text>
                      <Text style={styles.processText}>Calculando el costo total de la renta</Text>
                    </>
                  )}
                  {returnStep === 'completed' && (
                    <>
                      <Ionicons name="checkmark-circle" size={80} color={Colors.green} />
                      <Text style={styles.processTitle}>Pago completado</Text>
                      <Text style={styles.processText}>Gracias por usar ChargeGo</Text>
                    </>
                  )}
                </View>
              </View>
            )}
          </SafeAreaView>
        </Modal>
      )}

      {/* Report Problem Modal */}
      <Modal visible={showReportModal} animationType="slide" presentationStyle="pageSheet">
        <SafeAreaView style={styles.reportModalContainer} edges={['top', 'bottom']}>
          <View style={styles.reportModalHeader}>
            <TouchableOpacity onPress={() => setShowReportModal(false)} style={styles.closeButton}>
              <Ionicons name="arrow-back" size={28} color={Colors.text} />
            </TouchableOpacity>
            <Text style={styles.reportModalTitle}>Reportar problema</Text>
            <View style={{ width: 28 }} />
          </View>

          <ScrollView style={styles.reportModalContent}>
            <Text style={styles.reportSectionTitle}>Selecciona el tipo de problema</Text>
            {['Cargador no funciona', 'No puedo devolver', 'Error en el cobro', 'Cargador dañado', 'Otro'].map((problem) => (
              <TouchableOpacity
                key={problem}
                style={[
                  styles.problemOption,
                  selectedProblem === problem && styles.problemOptionSelected,
                ]}
                onPress={() => setSelectedProblem(problem)}
              >
                <View style={[
                  styles.problemRadio,
                  selectedProblem === problem && styles.problemRadioSelected,
                ]}>
                  {selectedProblem === problem && <View style={styles.problemRadioInner} />}
                </View>
                <Text style={[
                  styles.problemOptionText,
                  selectedProblem === problem && styles.problemOptionTextSelected,
                ]}>
                  {problem}
                </Text>
              </TouchableOpacity>
            ))}

            <Text style={[styles.reportSectionTitle, { marginTop: 20 }]}>Describe el problema</Text>
            <TextInput
              style={styles.problemInput}
              placeholder="Escribe los detalles del problema..."
              placeholderTextColor="#888"
              multiline
              numberOfLines={4}
              textAlignVertical="top"
              value={problemDetails}
              onChangeText={setProblemDetails}
            />

            <TouchableOpacity style={styles.sendReportButton} onPress={handleSendReport}>
              <Text style={styles.sendReportButtonText}>Enviar reporte</Text>
            </TouchableOpacity>
          </ScrollView>
        </SafeAreaView>
      </Modal>
    </>
  );
}

function formatActiveTime(startAt: number) {
  const diff = Math.max(0, Date.now() - startAt);
  const minutes = Math.floor(diff / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function calculateCurrentCost(startAt: number, pricePerMinute: number) {
  const minutes = Math.max(1, Math.floor((Date.now() - startAt) / 60000));
  return (minutes * pricePerMinute).toFixed(2);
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
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
    paddingTop: 120,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.text,
    marginTop: 24,
    marginBottom: 12,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 15,
    color: Colors.text,
    opacity: 0.6,
    textAlign: 'center',
    lineHeight: 22,
  },
  listContainer: {
    padding: 16,
  },
  rentalCard: {
    backgroundColor: Colors.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  rentalHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  rentalInfo: {
    flex: 1,
  },
  rentalStation: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 4,
  },
  rentalDate: {
    fontSize: 13,
    color: Colors.text,
    opacity: 0.6,
  },
  rentalStatus: {
    alignItems: 'flex-end',
  },
  statusBadge: {
    fontSize: 12,
    fontWeight: '700',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    overflow: 'hidden',
  },
  statusActive: {
    backgroundColor: Colors.green,
    color: Colors.black,
  },
  statusFinished: {
    backgroundColor: Colors.border,
    color: Colors.text,
  },
  rentalAmount: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.text,
    marginTop: 8,
  },
  rentalDetails: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  detailText: {
    fontSize: 13,
    color: Colors.text,
    opacity: 0.7,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 12,
    marginTop: 8,
  },
  activeRentalCard: {
    backgroundColor: Colors.green,
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  activeRentalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  activeRentalBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
  },
  activeRentalBadgeText: {
    fontSize: 13,
    fontWeight: '800',
    color: Colors.black,
  },
  activeRentalStation: {
    fontSize: 22,
    fontWeight: '900',
    color: Colors.black,
    marginBottom: 16,
  },
  activeRentalInfo: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 12,
  },
  activeRentalInfoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  activeRentalInfoText: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.black,
  },
  tapToView: {
    alignItems: 'center',
    marginTop: 8,
  },
  tapToViewText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.black,
    opacity: 0.7,
  },
  detailCard: {
    backgroundColor: Colors.card,
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  detailStation: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.text,
    marginTop: 12,
    textAlign: 'center',
  },
  metricsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  metricCard: {
    flex: 1,
    backgroundColor: Colors.green,
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
  },
  metricLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.black,
    opacity: 0.8,
    marginTop: 12,
    marginBottom: 8,
    textAlign: 'center',
  },
  metricValue: {
    fontSize: 24,
    fontWeight: '900',
    color: Colors.black,
  },
  infoCard: {
    backgroundColor: Colors.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  infoLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
  },
  infoValue: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.text,
  },
  returnButton: {
    backgroundColor: Colors.green,
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 24,
    marginBottom: 12,
    shadowColor: Colors.green,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  returnButtonText: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.black,
  },
  reportButton: {
    backgroundColor: Colors.card,
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  reportButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
  },
  processOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.90)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 9999,
    elevation: 9999,
  },
  processCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 48,
    width: '85%',
    maxWidth: 400,
    alignItems: 'center',
    minHeight: 300,
    justifyContent: 'center',
  },
  processTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#000000',
    marginTop: 24,
    marginBottom: 12,
    textAlign: 'center',
  },
  processText: {
    fontSize: 16,
    color: '#000000',
    opacity: 0.6,
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 16,
  },
  reportModalContainer: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  reportModalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  reportModalTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.text,
  },
  reportModalContent: {
    flex: 1,
    padding: 20,
  },
  reportSectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 12,
  },
  problemOption: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
    gap: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  problemOptionSelected: {
    backgroundColor: Colors.white,
    borderColor: Colors.green,
    borderWidth: 2,
  },
  problemRadio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  problemRadioSelected: {
    borderColor: Colors.green,
  },
  problemRadioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.green,
  },
  problemOptionText: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.text,
    flex: 1,
  },
  problemOptionTextSelected: {
    color: Colors.green,
  },
  problemInput: {
    backgroundColor: Colors.card,
    borderRadius: 12,
    padding: 16,
    fontSize: 15,
    color: Colors.text,
    minHeight: 120,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 20,
  },
  sendReportButton: {
    backgroundColor: Colors.green,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: Colors.green,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  sendReportButtonText: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.black,
  },
});
