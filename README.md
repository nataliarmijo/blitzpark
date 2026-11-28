# Blitzpark

Plataforma web **mobile-first** para encontrar y reservar rápido un cajón de estacionamiento cerca de tu destino. Hecha con **Next.js (App Router) + TypeScript**, mapas con **Leaflet + OpenStreetMap** (sin API key) y lista para **Vercel**.

En celular ocupa toda la pantalla; en escritorio se muestra dentro de un marco de teléfono.

## Requisitos

- Node.js 20.9 o superior
- npm

## Desarrollo

```bash
npm install
npm run dev
```

Abre http://localhost:3000. Para probar en tu celular dentro de la misma red, usa la URL "Network" que imprime Next.
La geolocalización del navegador solo funciona en `localhost` o HTTPS. Si se niega o tarda más de 5 s, se usa CDMX.

```bash
npm run build      # build de producción
npm run start      # sirve el build
npm run typecheck  # TypeScript
```

## Pantallas (rutas)

| # | Ruta | Pantalla |
|---|------|----------|
| 1 | `/` | Splash · "Desliza para iniciar" (swipe, clic, rueda o flecha ↑) |
| 2 | `/inicio` | BOOK NOW! / BOOK LATER (deshabilitado) + perfil (próximamente) |
| 3 | `/buscar` | Mapa, "¿A dónde vamos?" y selección rápida Estándar / Compacto / Premium |
| 4 | `/detalle` | Detalle del cajón · Ir atrás / IR AHORA |
| 5 | `/ruta` | Ruta: tú (azul) → estacionamiento (pin rojo) → destino a pie (punteado) |
| 6 | `/llegada` | Confirmar llegada → QR de entrada → pluma levantada |
| 7–8 | `/guia` | Guía al cajón → "You've arrived!" → pop-up "Watch out!" (CCTV ilustrativo) |
| 9 | `/estancia` | Cronómetro de estancia · "Checkout?" |
| 10 | `/pago` | Resumen y métodos de pago (simulado) |
| 11 | `/salida` | Ruta a la salida + QR de salida · Finalizar |

El estado del viaje vive en Zustand y se guarda en `sessionStorage`, así que recargar no rompe el flujo. Si abres una pantalla intermedia sin haber elegido cajón, te regresa a `/buscar`.

## Estructura

```
src/
  app/            rutas de Next (una carpeta por pantalla), layout y estilos globales
  components/     UI reutilizable (botones, bottom sheet, QR, modal), mapa Leaflet, marco de teléfono
  constants/      config.ts (radio, tiempos, tarifas) y strings.ts (textos)
  data/mock.ts    destinos y estacionamientos de prueba
  lib/geo.ts      distancias, ETA, rutas simuladas
  services/       ubicación y lógica de recomendación
  store/          estado del viaje (Zustand)
  theme/          tokens de color para JS
```

## Configuración

`src/constants/config.ts` controla los criterios de aceptación y la simulación: radio de búsqueda (`searchRadiusKm`), tiempo máximo de llegada (`maxArrivalMinutes`), duración del manejo simulado, fracción de cobro y precio del CCTV.

## Qué está simulado

- Estacionamientos, cajones, tarifas, ratings e imágenes (`src/data/mock.ts`). Se colocan alrededor del destino elegido o de tu ubicación.
- Rutas (trazos en "L" entre puntos, no routing real) y el avance del auto.
- Geofence de llegada, escaneo de QR y pluma.
- Pagos: no se procesa ni se captura ningún dato real.
- Book Later, perfil / cuentas y vigilancia CCTV: visibles como "Próximamente".

## Despliegue en Vercel

1. Importa el repo de GitHub en https://vercel.com/new.
2. `vercel.json` fija el framework en **Next.js**, así que funciona aunque el proyecto de Vercel se haya creado antes con otro preset. No escribas a mano un Output Directory en Settings.
3. Deploy.

Los mapas usan los tiles públicos de OpenStreetMap, que son adecuados para un prototipo. Para producción conviene un proveedor con API key (MapTiler, Mapbox, Google Maps).
