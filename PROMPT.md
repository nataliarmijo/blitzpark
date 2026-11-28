# Prompt — Blitzpark (prototipo funcional de app móvil)

> Copia todo lo que está debajo de la línea y pégalo en el chat de tu asistente de IA en VS Code (Claude Code, Copilot Chat, Cursor, etc.).

---

## Rol y objetivo

Actúa como un desarrollador senior mobile y diseñador UX/UI. Construye un **prototipo funcional, descargable y navegable** de **Blitzpark**, una app móvil para que un conductor **encuentre y reserve rápidamente un cajón (slot) de estacionamiento** cerca de su ubicación o destino mientras maneja.

- **Usuario:** conductor de vehículo.
- **Historia de usuario:** "Yo, como conductor, quiero encontrar estacionamiento rápidamente mientras conduzco al lugar."
- **Criterios de aceptación:** el usuario encuentra lugar en menos de X minutos y a X distancia a la redonda (deja X configurables en un archivo de constantes).
- **Propuesta de valor:** recomendar slots disponibles alrededor del destino y considerar alternativas de movilidad (caminar o transporte público) según la cercanía del slot al destino final.

## Stack técnico

- **Expo (React Native) + TypeScript**, con **Expo Router** para la navegación basada en archivos. **Debe funcionar en web** (`react-native-web`), porque el prototipo se publicará en **Vercel** para compartirlo con un link. También debe seguir corriendo en iOS y Android.
- **Mapas multiplataforma:** `react-native-maps` **no funciona en web**. Crea un componente `src/components/Map` con archivos específicos por plataforma:
  - `Map.native.tsx` → `react-native-maps`.
  - `Map.web.tsx` → **Leaflet** (`react-leaflet` + `leaflet`) con tiles gratuitos de OpenStreetMap o CARTO "Voyager" (sin API key). Importa `leaflet/dist/leaflet.css` y carga Leaflet solo en cliente, para evitar errores de `window is not defined` al exportar.
  - Ambas versiones exponen la misma API: centro, pines con etiqueta (slots y precio), polilíneas (sólida y punteada), punto del usuario y `animateTo`.
- Ubicación: `expo-location`. En web usa la geolocalización del navegador (Vercel sirve por HTTPS, que es obligatorio para pedirla). Si se niega el permiso o tarda más de 5 s, usa la ubicación por defecto en CDMX.
- QR: `react-native-qrcode-svg` + `react-native-svg` (ambos funcionan en web). Íconos: `@expo/vector-icons`.
- No uses módulos que solo existan en nativo (cámara, notificaciones, mapas nativos) sin un fallback `.web.tsx`.
- Estado global ligero con **Zustand** (o React Context) para el flujo de reserva.
- **Sin backend:** usa datos mock en `/src/data` (estacionamientos, slots, precios, ratings, coordenadas, imágenes) y servicios simulados (`/src/services`) con latencias falsas, de modo que luego se puedan reemplazar por una API real.
- Estructura sugerida: `app/` (pantallas), `src/components`, `src/theme`, `src/data`, `src/services`, `src/store`, `src/constants`.
- Debe correr con `npx expo start` en Expo Go (iOS y Android) y con `npx expo start --web` en el navegador.

## Publicación en Vercel (obligatorio)

- En `app.json`, configura `"web": { "bundler": "metro", "output": "single" }` (SPA), además de `name`, `slug` y el favicon de Blitzpark.
- En `package.json`, agrega el script `"build": "expo export -p web"`. La salida queda en `dist/`.
- Agrega un `vercel.json` en la raíz:
  ```json
  {
    "buildCommand": "npx expo export -p web",
    "outputDirectory": "dist",
    "installCommand": "npm install",
    "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
  }
  ```
  El rewrite es necesario para que las rutas de Expo Router no den 404 al recargar o al abrir un link directo.
- **Vista móvil en escritorio:** en web, si el ancho es mayor a 500 px, muestra la app dentro de un marco de teléfono centrado (máx. 430 × 900 px, con esquinas redondeadas y sombra) sobre un fondo neutro. En celular, la app ocupa toda la pantalla. Usa `100dvh` y respeta los safe areas.
- Los gestos (deslizar para iniciar, bottom sheet) también deben funcionar con mouse y trackpad. Agrega un botón o tap de respaldo para el swipe del splash.
- Las imágenes mock deben ser locales (en `assets/`) o URLs públicas estables, sin depender de APIs con llaves.
- Verifica que `npm run build` termine sin errores ni warnings de módulos faltantes antes de dar por terminado.

## Dirección visual (sin branding definido)

Inspírate en **Google Maps** (mapa protagonista, bottom sheet, búsqueda flotante), **Kigo** (claridad en precios y tiempos de estacionamiento) y **Airbnb** (tarjetas limpias, fotografía, ratings, esquinas redondeadas y mucho aire).

- **Color primario:** azul marino `#0B4A8B` (botones principales, splash y header).
- Secundario/acento: azul claro `#2F80ED` (ubicación del usuario y rutas). Pin del estacionamiento en la ruta: rojo `#E53935`. Éxito: `#22A06B`.
- Fondos `#F5F8FC` / blanco; texto `#0F1B2D`; gris secundario `#6B7A90`.
- Tipografía sans-serif geométrica (Inter o Poppins), pesos 400/600/800. Botones grandes en mayúsculas y bold, con radio de 12–16 px.
- Tarjetas con sombra suave y radio de 16 px. Bottom sheets con "handle".
- **Pensado para usarse manejando:** objetivos táctiles de al menos 48 px, alto contraste, poco texto y acciones principales al alcance del pulgar.
- Centraliza los tokens en `src/theme` (colores, espaciados, radios, tipografía).

## Opciones de producto y alcance de la v1

- **Book Now** → flujo completo (es el alcance de este prototipo).
- **Book Later** → visible pero **deshabilitado** (estilo atenuado y badge "Próximamente"). Nota futura: permitirá buscar como invitado, pero pedirá login o registro para reservar.
- **Tipos de usuario:**
  - *Invitado:* usa Book Now sin cuenta.
  - *Miembro Blitzpark:* login/registro, vehículo habitual y preferencias. **Fuera de alcance:** el ícono de perfil se muestra, pero abre una pantalla o modal "Próximamente".

## Flujo de pantallas (Book Now)

**1. Splash / inicio**
Fondo azul marino, logotipo "BLITZPARK" (ícono de auto en línea más el wordmark en blanco) centrado. Abajo, una flecha ↑ con "Desliza para iniciar". El logo hace fade y, al deslizar hacia arriba (gesture), se pasa a la pantalla 2.

**2. Opciones de búsqueda**
Fondo claro, ícono de perfil arriba a la derecha y dos botones grandes centrados a media altura: **BOOK NOW!** (activo) y **BOOK LATER** (deshabilitado). Book Now lleva a la pantalla 3 sin requerir cuenta.

**3. Mapa + selección rápida (Book Now)**
- Barra de búsqueda flotante arriba: "¿A dónde vamos?" (autocompletado con destinos mock).
- Mapa a pantalla completa centrado en el usuario (punto azul con halo). Si se elige un destino, el mapa se anima hacia ese destino y lo centra.
- Pines de estacionamientos con slots disponibles a la redonda. Cada pin muestra **cantidad de slots libres y precio**.
- **Bottom sheet** con 3 recomendaciones de "selección rápida", cada una con ícono, nombre, **precio por hora y ETA**, más un chevron:
  - **Estándar:** buena relación calidad/precio y ubicación (ej. $18/h · 10 min).
  - **Compacto:** más barato y algo más lejos; cajón compacto (ej. $15/h · 13 min).
  - **Premium / VIP:** el más cercano o el de mejor rating y servicios; ícono de corona (ej. $20/h · 7 min).
- La lógica de recomendación vive en `src/services/recommendations.ts` (distancia, precio y rating).
- Al tocar una opción o un pin se abre la pantalla 4.

**4. Detalle del cajón**
- Header azul con flecha de regreso y el título "Detalle del cajón".
- Foto del estacionamiento junto a una mini vista previa del mapa con pin.
- Información rápida con ícono por fila: nombre del estacionamiento, n.º de cajón, tipo (compacto/estándar), precio por hora, tiempo de llegada (ETA) y rating ⭐.
- Botones: **Ir atrás** (vuelve a la 3 con las demás opciones) e **IR AHORA** (primario, a lo ancho, que lleva a la pantalla 5).

**5. Navegación / ruta**
Mapa con la ruta más rápida: punto de partida (círculo azul), trayecto hasta el estacionamiento (polilínea azul), estacionamiento (pin rojo) y continuidad a pie o en transporte hasta el destino final (línea azul punteada con el tiempo estimado). Incluye una tarjeta inferior con ETA y distancia. Simula el avance del usuario sobre la ruta.

**6. Llegada y acceso con QR**
Al acercarse (geofence simulado), aparece la pregunta "¿Llegaste al estacionamiento?" para confirmar. Luego se muestra un **código QR** de entrada para escanear en la caseta, con el texto de apoyo: "La cámara registrará tus placas y las ligará a tu cuenta". Simula "Pluma levantada ✓" y continúa.

**7. Guía dentro del estacionamiento**
Indicaciones hasta el cajón (ej. "Segundo piso, lado izquierdo", "Slot #8") en un mini mapa o plano. Al llegar, se muestra el mensaje **"You've arrived!"**.

**8. Pop-up de upsell (solo ilustrativo)**
Modal con una ✕ arriba a la derecha. Título "Watch out!", ilustración de cámara de vigilancia, el texto "CCTV disponible para vigilar tu auto. +$25.00 / hora. Monitorea cuando quieras" y el botón **"Watch here"**, que lleva a un placeholder "Próximamente". No desarrolles la sección de vigilancia.

**9. Estancia en curso**
Reloj o cronómetro grande que ocupa casi toda la pantalla, con el tiempo transcurrido y el costo acumulado en tiempo real. Botón **"Checkout?"** abajo.

**10. Pago**
Resumen del total: tiempo × tarifa más servicios adicionales. Opciones de pago (tarjeta, Apple Pay / Google Pay, efectivo en caseta) **simuladas, sin procesar pagos reales** y sin capturar datos de tarjeta reales. Botón "Pagar".

**11. Salida**
Mapa con la ruta más corta a la salida más próxima y un **nuevo QR de salida** como comprobante de pago. Botón "Finalizar", que regresa a la pantalla 2.

## Requisitos transversales

- Animaciones y transiciones suaves (Reanimated o Animated) en el splash, el bottom sheet y los cambios de cámara del mapa.
- Estados de carga (skeletons), estado vacío ("No hay lugares cerca, amplía el radio") y manejo del permiso de ubicación denegado (usa una ubicación por defecto, como CDMX).
- Textos en español, centralizados en `src/constants/strings.ts` (los textos en inglés definidos, como "BOOK NOW!", "You've arrived!", "Watch out!" o "Checkout?", se mantienen tal cual).
- Componentes reutilizables: `PrimaryButton`, `OptionCard`, `InfoRow`, `BottomSheet`, `QRCard`, `MapPin`, `Header`.
- Accesibilidad: `accessibilityLabel` en botones e íconos, y contraste AA.
- Incluye un `README.md` con los pasos para instalar y correr el proyecto, y la lista de lo que está mockeado.

## Entregables y forma de trabajo

1. Primero, propón el árbol de carpetas y la lista de dependencias.
2. Luego genera el código pantalla por pantalla en orden (1 → 11), asegurando que el flujo completo sea navegable de punta a punta con datos mock.
3. Al terminar cada bloque, indica cómo probarlo en el navegador (`npx expo start --web`) y en Expo Go.
4. Al final, confirma que `npm run build` genera `dist/` correctamente y explica en el README cómo desplegar en Vercel: importar el repo de GitHub con el preset "Other". `vercel.json` ya define el build y la salida.
