# ChargeGo Cliente

Aplicación móvil y web para el alquiler de baterías portátiles ChargeGo.

## 🚀 Características

- **Onboarding interactivo** con 3 pantallas de bienvenida
- **Mapa simulado** con estaciones ChargeGo
- **Escaneo QR** (simulado en móvil, placeholder en web)
- **Ingreso manual de código** de 6 dígitos
- **Historial de rentas** con renta activa destacada
- **Sistema de cartera** con recarga
- **Métodos de pago** con gestión de tarjetas
- **Perfil de usuario** con cuentas vinculadas
- **Sistema de referidos** ("Invitar amigos")
- **Centro de ayuda completo**:
  - Cómo utilizar (infografía)
  - Preguntas frecuentes (acordeón)
  - Reportar problema
  - Sobre nosotros
- **Menú lateral hamburguesa** con navegación completa
- **Selector de idioma** (Español/Inglés - prototipo)
- **Proceso de devolución simulado** con 4 pasos
- **Compatible con móvil y web**

## 📦 Tecnologías

- **React Native** 0.81.4
- **Expo** 54.0.0
- **React** 19.1.0
- **React Navigation** (Stack + Bottom Tabs)
- **TypeScript** 5.6.3
- **Expo Camera** para escaneo QR
- **AsyncStorage** para persistencia
- **React Native Reanimated** para animaciones

## 🛠️ Instalación

```bash
# Instalar dependencias
npm install

# Iniciar en modo desarrollo
npm start

# Iniciar en web
npm run web

# Iniciar en Android
npm run android

# Iniciar en iOS
npm run ios
```

## 🌐 Deploy en Netlify

### Opción 1: Deploy Automático (Recomendado)

1. **Conecta tu repositorio a Netlify:**
   - Ve a [Netlify](https://app.netlify.com/)
   - Click en "Add new site" → "Import an existing project"
   - Conecta tu repositorio de Git
   - Netlify detectará automáticamente la configuración de `netlify.toml`

2. **Configuración automática:**
   - Build command: `npm run build:web`
   - Publish directory: `dist`
   - Node version: 18

3. **Deploy:**
   - Netlify construirá y desplegará automáticamente en cada push a la rama principal

### Opción 2: Deploy Manual

```bash
# 1. Construir la versión web
npm run build:web

# 2. Instalar Netlify CLI (si no lo tienes)
npm install -g netlify-cli

# 3. Deploy
netlify deploy --prod --dir=dist
```

## 📁 Estructura del Proyecto

```
ChargeGoCliente/
├── src/
│   ├── components/
│   │   └── SideMenu.tsx          # Menú lateral hamburguesa
│   ├── context/
│   │   └── AppContext.tsx        # Estado global de la app
│   ├── screens/
│   │   ├── OnboardingScreen.tsx  # Tutorial inicial
│   │   ├── AuthScreen.tsx        # Login/Registro
│   │   ├── MapScreen.tsx         # Mapa principal
│   │   ├── CameraQRScreen.tsx    # Escaneo QR
│   │   ├── HistoryScreen.tsx     # Historial de rentas
│   │   ├── WalletScreen.tsx      # Cartera digital
│   │   ├── PaymentMethodsScreen.tsx  # Métodos de pago
│   │   ├── ProfileScreen.tsx     # Perfil de usuario
│   │   ├── InviteFriendsScreen.tsx   # Sistema de referidos
│   │   ├── HowToUseScreen.tsx    # Tutorial de uso
│   │   ├── FAQScreen.tsx         # Preguntas frecuentes
│   │   ├── ReportProblemScreen.tsx   # Reportar problemas
│   │   ├── AboutScreen.tsx       # Sobre nosotros
│   │   └── RentActiveScreen.tsx  # Detalles de renta activa
│   ├── store/
│   │   ├── stations.json         # Datos mock de estaciones
│   │   └── rentals.json          # Datos mock de rentas
│   └── ui/
│       └── colors.ts             # Paleta de colores
├── App.tsx                       # Entry point
├── app.json                      # Configuración de Expo
├── babel.config.js               # Configuración de Babel
├── netlify.toml                  # Configuración de Netlify
├── package.json                  # Dependencias
└── tsconfig.json                 # Configuración de TypeScript
```

## 🎨 Paleta de Colores

- **Blanco:** #FFFFFF (Fondo principal)
- **Verde:** #B7D516 (Acciones primarias)
- **Negro:** #000000 (Texto)
- **Gris claro:** #F8F8F8 (Cards)
- **Borde:** #E0E0E0

## 🔑 Flujo de Navegación

```
Onboarding (3 pantallas)
    ↓
Mapa con estaciones
    ↓
[Botón SCAN]
    ├─ No registrado → Modal de Auth
    └─ Registrado → Cámara QR
        ├─ Simular escaneo
        └─ Ingresar código manual (123456)
            ↓
        Historial con renta activa
            ↓
        Detalle de renta activa
            ├─ Devolver cargador (proceso simulado)
            └─ Reportar problema
```

## 📱 Funcionalidades Mock

Toda la funcionalidad es simulada con datos locales (sin backend):
- ✅ Autenticación simulada
- ✅ Escaneo QR simulado
- ✅ Rentas con timer real
- ✅ Cálculo de costos ($0.10/min)
- ✅ Proceso de devolución animado
- ✅ Sistema de cartera
- ✅ Gestión de tarjetas
- ✅ Historial de rentas

## 🌍 Soporte de Plataformas

- ✅ **iOS** (vía Expo Go o build standalone)
- ✅ **Android** (vía Expo Go o build standalone)
- ✅ **Web** (optimizado para navegadores modernos)

## 📝 Notas de Desarrollo

- El código de ingreso manual está pre-llenado con `123456` para facilitar el prototipado
- La cámara solo funciona en dispositivos móviles nativos
- En web, el escaneo QR se reemplaza con botones de simulación
- Todos los modales y overlays están optimizados para web y móvil

## 🔒 Variables de Entorno

No se requieren variables de entorno ya que toda la funcionalidad es mock/simulada.

## 📄 Licencia

© 2025 ChargeGo. Todos los derechos reservados.

## 👥 Equipo

Desarrollado como prototipo para ChargeGo Ecuador.

---

**Versión:** 1.0.0  
**Última actualización:** Octubre 2025
