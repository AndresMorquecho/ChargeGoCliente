# ChargeGo Cliente

Aplicación móvil React Native (Expo) para el sistema de alquiler de cargadores portátiles ChargeGo.

## 🚀 Características

- **Inicio**: Visualización de estaciones cercanas con información detallada
- **Escanear QR**: Simulación de escaneo de códigos QR para alquilar cargadores
- **Renta Activa**: Seguimiento en tiempo real del alquiler activo
- **Perfil**: Gestión de usuario, métodos de pago y historial
- **Mi Cartera**: Gestión de saldo y recargas
- **Métodos de Pago**: Configuración de tarjetas y otros métodos

## 🛠️ Tecnologías

- **React Native** con Expo
- **React Navigation** (Stack + Bottom Tabs)
- **TypeScript**
- **Context API** para estado global
- **Expo Vector Icons**

## 📱 Instalación y Desarrollo

### Prerrequisitos
- Node.js 18+
- npm o yarn
- Expo CLI

### Instalación
```bash
# Clonar el repositorio
git clone <url-del-repositorio>
cd ChargeGoCliente

# Instalar dependencias
npm install

# Iniciar el servidor de desarrollo
npm start
```

### Scripts Disponibles
```bash
# Desarrollo
npm start              # Iniciar Expo
npm run web           # Iniciar versión web
npm run android       # Ejecutar en Android
npm run ios           # Ejecutar en iOS

# Build para producción
npm run build:web     # Build para web
npm run preview:web   # Preview local del build web
```

## 🌐 Despliegue en Netlify

### Configuración Automática
El proyecto está configurado para desplegarse automáticamente en Netlify:

1. **Conecta tu repositorio** a Netlify
2. **Configuración de build**:
   - **Build command**: `npm run build:web`
   - **Publish directory**: `dist`
   - **Node version**: 18

### Archivos de Configuración
- `netlify.toml`: Configuración principal de Netlify
- `public/_redirects`: Redirecciones para SPA routing
- `public/_headers`: Headers de seguridad y cache

### Build Manual
```bash
# Generar build para web
npm run build:web

# El build se genera en la carpeta 'dist'
# Esta carpeta es la que se debe subir a Netlify
```

## 📁 Estructura del Proyecto

```
src/
├── context/           # Context API para estado global
├── screens/          # Pantallas de la aplicación
├── ui/               # Componentes de UI y colores
├── store/            # Datos mock (JSON)
└── images/           # Imágenes y assets

public/               # Archivos estáticos para web
├── _redirects        # Redirecciones de Netlify
└── _headers          # Headers de seguridad

dist/                 # Build de producción (generado)
```

## 🎨 Paleta de Colores

```typescript
// Tema claro
bg: '#FFFFFF'           // Fondo principal
card: '#F8F8F8'         // Tarjetas y modales
text: '#000000'         // Texto principal
btn: '#B7D516'          // Botón primario
btnText: '#000000'      // Texto de botones
accent: '#B7D516'       // Acentos
```

## 📱 Funcionalidades Principales

### 1. Sistema de Estaciones
- Lista de estaciones cercanas con datos mock de Ecuador
- Información detallada: dirección, disponibilidad, estado online/offline
- Distancia simulada desde la ubicación del usuario

### 2. Alquiler de Cargadores
- Simulación de escaneo QR
- Flujo de registro/confirmación
- Gestión de métodos de pago
- Seguimiento en tiempo real del alquiler

### 3. Gestión de Usuario
- Perfil editable
- Historial de alquileres
- Gestión de cartera digital
- Métodos de pago múltiples

### 4. Sistema de Reportes
- Reporte de problemas con estaciones
- Contacto con soporte
- Categorías predefinidas de problemas

## 🔧 Configuración de Desarrollo

### Variables de Entorno
No se requieren variables de entorno para el funcionamiento básico, ya que utiliza datos mock.

### Datos Mock
- `src/store/stations.json`: Estaciones de carga
- `src/store/rentals.json`: Historial de alquileres
- Context API: Estado global de la aplicación

## 📄 Licencia

Este proyecto es privado y está desarrollado para ChargeGo.

## 🤝 Contribución

Para contribuir al proyecto, por favor contacta al equipo de desarrollo.

---

**Nota**: Esta aplicación es un prototipo frontend con datos simulados. No incluye backend ni integración con servicios reales.
