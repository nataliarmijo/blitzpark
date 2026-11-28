import { APP_CONFIG } from "@/constants/config";

export type LatLng = { latitude: number; longitude: number };

/** Distancia en km entre dos coordenadas (Haversine). */
export function distanceKm(a: LatLng, b: LatLng): number {
  const R = 6371;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(b.latitude - a.latitude);
  const dLng = toRad(b.longitude - a.longitude);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.latitude)) * Math.cos(toRad(b.latitude)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

/** Minutos estimados manejando en ciudad (mínimo 2). */
export function driveMinutes(km: number): number {
  return Math.max(2, Math.round((km / APP_CONFIG.citySpeedKmh) * 60) + 2);
}

/** Minutos estimados caminando. */
export function walkMinutes(km: number): number {
  return Math.max(1, Math.round((km / APP_CONFIG.walkSpeedKmh) * 60));
}

export function lerp(a: LatLng, b: LatLng, t: number): LatLng {
  return {
    latitude: a.latitude + (b.latitude - a.latitude) * t,
    longitude: a.longitude + (b.longitude - a.longitude) * t,
  };
}

/** Ruta simulada "tipo calle": quiebra el trayecto en tramos en L. */
export function streetRoute(from: LatLng, to: LatLng): LatLng[] {
  const mid1 = { latitude: from.latitude, longitude: from.longitude + (to.longitude - from.longitude) * 0.45 };
  const mid2 = { latitude: to.latitude + (from.latitude - to.latitude) * 0.35, longitude: mid1.longitude };
  const mid3 = { latitude: mid2.latitude, longitude: to.longitude };
  return [from, mid1, mid2, mid3, to];
}

/** Punto a lo largo de una polilínea, t ∈ [0,1]. */
export function pointAlong(path: LatLng[], t: number): LatLng {
  if (path.length < 2) return path[0];
  const segs = path.slice(1).map((p, i) => distanceKm(path[i], p));
  const total = segs.reduce((s, d) => s + d, 0) || 1;
  let target = total * Math.min(1, Math.max(0, t));
  for (let i = 0; i < segs.length; i++) {
    if (target <= segs[i] || i === segs.length - 1) {
      return lerp(path[i], path[i + 1], segs[i] ? target / segs[i] : 1);
    }
    target -= segs[i];
  }
  return path[path.length - 1];
}

export function formatKm(km: number): string {
  return km < 1 ? `${Math.round(km * 1000)} m` : `${km.toFixed(1)} km`;
}
