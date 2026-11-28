import { APP_CONFIG } from "@/constants/config";
import { parkingSeeds, type ParkingSeed } from "@/data/mock";
import { distanceKm, driveMinutes, walkMinutes, type LatLng } from "@/lib/geo";

export type Parking = Omit<ParkingSeed, "offset"> &
  LatLng & {
    /** Distancia del estacionamiento al destino (km). */
    distanceKm: number;
    /** Minutos manejando desde la ubicación del usuario. */
    eta: number;
    /** Minutos caminando del estacionamiento al destino. */
    walkMin: number;
  };

/**
 * Coloca los estacionamientos mock alrededor del destino (o de la ubicación del usuario)
 * y calcula distancia, ETA y caminata. Sustituible por una API real.
 */
export function getParkingsNear(target: LatLng, user: LatLng): Parking[] {
  return parkingSeeds
    .map(({ offset, ...seed }) => {
      const pos = { latitude: target.latitude + offset.dLat, longitude: target.longitude + offset.dLng };
      const toTarget = distanceKm(pos, target);
      return {
        ...seed,
        ...pos,
        distanceKm: toTarget,
        eta: driveMinutes(distanceKm(user, pos)),
        walkMin: walkMinutes(toTarget),
      };
    })
    .filter((p) => p.distanceKm <= APP_CONFIG.searchRadiusKm && p.slots > 0);
}

export type QuickPick = { key: "standard" | "compact" | "premium"; label: string; parking: Parking };

/**
 * Las 3 opciones de "selección rápida":
 * - Estándar: mejor relación precio / cercanía.
 * - Compacto: el más barato (cajón compacto), aunque quede más lejos.
 * - Premium: el más cercano al destino o con mejor rating.
 */
export function recommend(list: Parking[]): QuickPick[] {
  if (!list.length) return [];
  const used = new Set<string>();
  const pick = (sorted: Parking[]) => {
    const p = sorted.find((x) => !used.has(x.id)) ?? sorted[0];
    used.add(p.id);
    return p;
  };

  const premium = pick([...list].sort((a, b) => a.distanceKm - b.distanceKm || b.rating - a.rating));
  const compact = pick(
    [...list].sort((a, b) => Number(b.type === "compacto") - Number(a.type === "compacto") || a.price - b.price),
  );
  const standard = pick([...list].sort((a, b) => valueScore(a) - valueScore(b)));

  return [
    { key: "standard", label: "Estándar", parking: standard },
    { key: "compact", label: "Compacto", parking: compact },
    { key: "premium", label: "Premium", parking: premium },
  ];
}

function valueScore(p: Parking) {
  return p.price + p.distanceKm * 6 - p.rating * 2;
}
