import { APP_CONFIG } from "@/constants/config";
import type { LatLng } from "@/lib/geo";

export type LocationResult = { position: LatLng; fallback: boolean };

/** Geolocalización del navegador con fallback a CDMX (requiere HTTPS en producción). */
export function getLocation(): Promise<LocationResult> {
  return new Promise((resolve) => {
    const fallback = () => resolve({ position: APP_CONFIG.defaultLocation, fallback: true });
    if (typeof navigator === "undefined" || !navigator.geolocation) return fallback();
    const timer = setTimeout(fallback, APP_CONFIG.locationTimeoutMs);
    navigator.geolocation.getCurrentPosition(
      (p) => {
        clearTimeout(timer);
        resolve({ position: { latitude: p.coords.latitude, longitude: p.coords.longitude }, fallback: false });
      },
      () => {
        clearTimeout(timer);
        fallback();
      },
      { enableHighAccuracy: true, timeout: APP_CONFIG.locationTimeoutMs, maximumAge: 60000 },
    );
  });
}
