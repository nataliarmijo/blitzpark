/**
 * Parámetros del prototipo. Los criterios de aceptación "X minutos" y "X distancia"
 * se controlan con maxArrivalMinutes y searchRadiusKm.
 */
export const APP_CONFIG = {
  /** Ubicación por defecto si el navegador niega o tarda la geolocalización (Zócalo, CDMX). */
  defaultLocation: { latitude: 19.4326, longitude: -99.1332 },
  /** Radio de búsqueda a la redonda del destino (km). */
  searchRadiusKm: 3,
  /** Tiempo máximo deseado para llegar al estacionamiento (min). */
  maxArrivalMinutes: 15,
  locationTimeoutMs: 5000,
  citySpeedKmh: 22,
  walkSpeedKmh: 4.8,
  /** Duración de la simulación de manejo en la pantalla de ruta (ms). */
  driveSimulationMs: 12000,
  /** Fracción de cobro en minutos. */
  billingFractionMin: 15,
  cctvPricePerHour: 25,
};
