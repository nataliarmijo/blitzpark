# Blitzpark

Prototipo móvil funcional de reserva rápida de estacionamiento, construido con Expo, React Native, TypeScript y Expo Router.

## Requisitos

- Node.js 20 o superior
- npm
- Expo Go para probar iOS/Android

## Instalación y ejecución

```bash
npm install
npx expo start
```

Escanea el código QR con Expo Go. Para iniciar directo por plataforma:

```bash
npm run android
npm run ios
npm run web
```

También puedes ejecutar `npx expo start --web` para abrir el navegador.

## Flujo de prueba

1. Pulsa **Desliza para iniciar** o la flecha del splash.
2. Selecciona **BOOK NOW!**.
3. Busca un destino mock o toca un pin.
4. Revisa el detalle y pulsa **IR AHORA**.
5. Pulsa **SIMULAR LLEGADA**, confirma llegada y levanta la pluma.
6. Sigue la guía al cajón y continúa al upsell ilustrativo.
7. Cierra el modal para iniciar el cronómetro.
8. Pulsa **Checkout?**, elige un método y paga.
9. Visualiza el QR de salida y finaliza.

## Configuración

Las constantes editables están en `src/constants/config.ts`:

- ubicación predeterminada CDMX
- timeout de ubicación: 5 segundos
- radio de búsqueda
- tiempo máximo de llegada

Los textos centralizados están en `src/constants/strings.ts`.

## Mocks

- Estacionamientos, slots, tarifas, ratings y coordenadas: `src/data/mock.ts`
- Ubicaciones y rutas simuladas
- Servicios con latencia falsa
- QR ilustrativos sin lectura ni backend
- Métodos de pago simulados
- Geolocalización real en dispositivo; CDMX como fallback
- CCTV y perfil marcados como próximamente

## Build web

```bash
npm run build
```

La salida se genera en `dist/`.

## Despliegue en Vercel

1. Sube el repositorio a GitHub.
2. Importa el proyecto en Vercel.
3. Selecciona el preset **Other**.
4. Conserva el build y rewrites definidos en `vercel.json`.
5. Despliega. Expo genera una SPA compatible con recargas y rutas directas.
