import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, ScrollView, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../ui/colors';

const { width } = Dimensions.get('window');

interface Props {
  visible: boolean;
  onClose: () => void;
  onNavigate: (screen: string) => void;
  onInviteFriends: () => void;
}

export default function SideMenu({ visible, onClose, onNavigate, onInviteFriends }: Props) {
  const [currentView, setCurrentView] = React.useState<'main' | 'account' | 'help'>('main');
  const [selectedLanguage, setSelectedLanguage] = React.useState('Español');
  const [showLanguageDropdown, setShowLanguageDropdown] = React.useState(false);

  const handleNavigate = (screen: string) => {
    onNavigate(screen);
    onClose();
    setCurrentView('main');
  };

  const handleBackToMain = () => {
    setCurrentView('main');
  };

  const handleAccountPress = () => {
    setCurrentView('account');
  };

  const handleInvitePress = () => {
    onClose();
    onInviteFriends();
    setCurrentView('main');
  };

  const handleHelpPress = () => {
    setCurrentView('help');
  };

  const handleLanguageSelect = (language: string) => {
    setSelectedLanguage(language);
    setShowLanguageDropdown(false);
    // En un prototipo real, aquí se cambiaría el idioma de la app
  };

  const toggleLanguageDropdown = () => {
    setShowLanguageDropdown(!showLanguageDropdown);
  };

  const renderMainView = () => (
    <>
      <View style={styles.header}>
        <Text style={styles.menuTitle}>ChargeGo</Text>
        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
          <Ionicons name="close" size={24} color={Colors.text} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.menuContent}>
        <TouchableOpacity style={styles.menuItem} onPress={handleAccountPress}>
          <View style={styles.menuItemContent}>
            <Ionicons name="person-outline" size={24} color={Colors.text} />
            <Text style={styles.menuItemText}>Cuenta</Text>
            <Ionicons name="chevron-forward" size={20} color={Colors.text} />
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem} onPress={handleInvitePress}>
          <View style={styles.menuItemContent}>
            <Ionicons name="people-outline" size={24} color={Colors.text} />
            <Text style={styles.menuItemText}>Invitar amigos</Text>
            <Ionicons name="chevron-forward" size={20} color={Colors.text} />
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem} onPress={handleHelpPress}>
          <View style={styles.menuItemContent}>
            <Ionicons name="help-circle-outline" size={24} color={Colors.text} />
            <Text style={styles.menuItemText}>Centro de ayuda</Text>
            <Ionicons name="chevron-forward" size={20} color={Colors.text} />
          </View>
        </TouchableOpacity>

        <View style={styles.divider} />
      </ScrollView>

      {/* Idioma fijo al final */}
      <View style={styles.languageSection}>
        <View style={styles.languageItem}>
          <Ionicons name="globe-outline" size={24} color={Colors.text} />
          <Text style={styles.languageLabel}>Idioma</Text>
          <TouchableOpacity 
            style={styles.languageSelector} 
            onPress={toggleLanguageDropdown}
            activeOpacity={0.7}
          >
            <Text style={styles.languageText}>{selectedLanguage}</Text>
            <Ionicons 
              name={showLanguageDropdown ? "chevron-up" : "chevron-down"} 
              size={20} 
              color={Colors.text} 
            />
          </TouchableOpacity>
        </View>
        
        {showLanguageDropdown && (
          <View style={styles.languageDropdown}>
            <TouchableOpacity 
              style={[
                styles.languageOption,
                selectedLanguage === 'Español' && styles.languageOptionSelected
              ]}
              onPress={() => handleLanguageSelect('Español')}
            >
              <Text style={[
                styles.languageOptionText,
                selectedLanguage === 'Español' && styles.languageOptionTextSelected
              ]}>
                🇪🇸 Español
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[
                styles.languageOption,
                selectedLanguage === 'English' && styles.languageOptionSelected
              ]}
              onPress={() => handleLanguageSelect('English')}
            >
              <Text style={[
                styles.languageOptionText,
                selectedLanguage === 'English' && styles.languageOptionTextSelected
              ]}>
                🇺🇸 English
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </>
  );

  const renderAccountView = () => (
    <>
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBackToMain} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.menuTitle}>Cuenta</Text>
        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
          <Ionicons name="close" size={24} color={Colors.text} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.menuContent}>
        <TouchableOpacity style={styles.menuItem} onPress={() => handleNavigate('Historial')}>
          <View style={styles.menuItemContent}>
            <Ionicons name="time-outline" size={24} color={Colors.text} />
            <Text style={styles.menuItemText}>Historial</Text>
            <Ionicons name="chevron-forward" size={20} color={Colors.text} />
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem} onPress={() => handleNavigate('Mi Cartera')}>
          <View style={styles.menuItemContent}>
            <Ionicons name="wallet-outline" size={24} color={Colors.text} />
            <Text style={styles.menuItemText}>Mi cartera</Text>
            <Ionicons name="chevron-forward" size={20} color={Colors.text} />
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem} onPress={() => handleNavigate('Métodos de pago')}>
          <View style={styles.menuItemContent}>
            <Ionicons name="card-outline" size={24} color={Colors.text} />
            <Text style={styles.menuItemText}>Métodos de pago</Text>
            <Ionicons name="chevron-forward" size={20} color={Colors.text} />
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem} onPress={() => handleNavigate('Perfil')}>
          <View style={styles.menuItemContent}>
            <Ionicons name="person-circle-outline" size={24} color={Colors.text} />
            <Text style={styles.menuItemText}>Perfil</Text>
            <Ionicons name="chevron-forward" size={20} color={Colors.text} />
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem} onPress={() => handleNavigate('Cerrar sesión')}>
          <View style={styles.menuItemContent}>
            <Ionicons name="log-out-outline" size={24} color={Colors.text} />
            <Text style={styles.menuItemText}>Cerrar sesión</Text>
            <Ionicons name="chevron-forward" size={20} color={Colors.text} />
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem} onPress={() => handleNavigate('Borrar cuenta')}>
          <View style={styles.menuItemContent}>
            <Ionicons name="trash-outline" size={24} color="#ff3b30" />
            <Text style={[styles.menuItemText, { color: '#ff3b30' }]}>Borrar mi cuenta</Text>
            <Ionicons name="chevron-forward" size={20} color="#ff3b30" />
          </View>
        </TouchableOpacity>
      </ScrollView>
    </>
  );


  const renderHelpView = () => (
    <>
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBackToMain} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.menuTitle}>Centro de ayuda</Text>
        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
          <Ionicons name="close" size={24} color={Colors.text} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.menuContent}>
        <TouchableOpacity style={styles.menuItem} onPress={() => handleNavigate('Como utilizar')}>
          <View style={styles.menuItemContent}>
            <Ionicons name="play-circle-outline" size={24} color={Colors.text} />
            <Text style={styles.menuItemText}>Cómo utilizar</Text>
            <Ionicons name="chevron-forward" size={20} color={Colors.text} />
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem} onPress={() => handleNavigate('Preguntas frecuentes')}>
          <View style={styles.menuItemContent}>
            <Ionicons name="help-circle-outline" size={24} color={Colors.text} />
            <Text style={styles.menuItemText}>Preguntas frecuentes</Text>
            <Ionicons name="chevron-forward" size={20} color={Colors.text} />
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem} onPress={() => handleNavigate('Reportar problema')}>
          <View style={styles.menuItemContent}>
            <Ionicons name="warning-outline" size={24} color={Colors.text} />
            <Text style={styles.menuItemText}>Reportar problema</Text>
            <Ionicons name="chevron-forward" size={20} color={Colors.text} />
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem} onPress={() => handleNavigate('Sobre nosotros')}>
          <View style={styles.menuItemContent}>
            <Ionicons name="information-circle-outline" size={24} color={Colors.text} />
            <Text style={styles.menuItemText}>Sobre nosotros</Text>
            <Ionicons name="chevron-forward" size={20} color={Colors.text} />
          </View>
        </TouchableOpacity>
      </ScrollView>
    </>
  );

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.menuContainer}>
          {currentView === 'main' && renderMainView()}
          {currentView === 'account' && renderAccountView()}
          {currentView === 'help' && renderHelpView()}
        </View>
        <TouchableOpacity style={styles.overlayTouchable} activeOpacity={1} onPress={onClose} />
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  menuContainer: {
    width: width * 0.85, // 85% del ancho de la pantalla - más cómodo
    backgroundColor: Colors.white,
    justifyContent: 'space-between',
    shadowColor: Colors.black,
    shadowOffset: { width: 2, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  overlayTouchable: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 60,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  menuTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: Colors.text,
  },
  backButton: {
    padding: 4,
  },
  closeButton: {
    padding: 4,
  },
  menuContent: {
    flex: 1,
    paddingTop: 20,
  },
  menuItem: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  menuItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  menuItemText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    flex: 1,
  },
  submenu: {
    backgroundColor: Colors.card,
    paddingVertical: 8,
  },
  submenuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingVertical: 12,
    gap: 12,
  },
  submenuItemText: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.text,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: 16,
    marginHorizontal: 20,
  },
  languageSection: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: Colors.card,
    marginHorizontal: 12,
    marginBottom: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  languageItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  languageLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    flex: 1,
  },
  languageSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    gap: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  languageText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
  },
  languageDropdown: {
    marginTop: 8,
    backgroundColor: Colors.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  languageOption: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  languageOptionSelected: {
    backgroundColor: Colors.green + '15', // 15% opacity
  },
  languageOptionText: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.text,
  },
  languageOptionTextSelected: {
    color: Colors.green,
    fontWeight: '700',
  },
});
