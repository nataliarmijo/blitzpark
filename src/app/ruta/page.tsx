"use client";

import { ArrowLeft, Car, Footprints } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Map } from "@/components/map/Map";
import { BottomSheet, Button, IconButton } from "@/components/ui";
import { useRequireSelection } from "@/components/useRequireSelection";
import { APP_CONFIG } from "@/constants/config";
import { distanceKm, formatKm, pointAlong, streetRoute } from "@/lib/geo";
import { useBlitzparkStore } from "@/store/useBlitzparkStore";
import { colors } from "@/theme/theme";

const TICK_MS = 250;

/** Pantalla 5 · Ruta: usuario (azul) → estacionamiento (pin rojo) → destino a pie (punteado). */
export default function RoutePage() {
  const router = useRouter();
  const p = useRequireSelection();
  const { location, destination } = useBlitzparkStore();
  const [progress, setProgress] = useState(0);

  const drive = useMemo(() => (p ? streetRoute(location, p) : []), [location, p]);
  const walk = useMemo(() => (p && destination ? [p, destination] : undefined), [p, destination]);
  const fitTo = useMemo(() => [...drive, ...(walk ?? [])], [drive, walk]);

  useEffect(() => {
    const step = TICK_MS / APP_CONFIG.driveSimulationMs;
    const id = setInterval(() => setProgress((v) => Math.min(1, v + step)), TICK_MS);
    return () => clearInterval(id);
  }, []);

  // Geofence simulado: al llegar, pasa a la pantalla de llegada.
  useEffect(() => {
    if (progress >= 1) {
      const t = setTimeout(() => router.push("/llegada"), 600);
      return () => clearTimeout(t);
    }
  }, [progress, router]);

  if (!p) return <main className="screen" />;

  const user = pointAlong(drive, progress);
  const remainingKm = distanceKm(user, p);
  const remainingMin = Math.max(0, Math.ceil(p.eta * (1 - progress)));

  return (
    <main className="screen">
      <Map
        center={p}
        user={user}
        pins={[p]}
        pinVariant="red"
        destination={destination}
        solidRoute={drive}
        dashedRoute={walk}
        fitTo={fitTo}
      />

      <IconButton icon={ArrowLeft} label="Regresar al detalle" className="float-back" onClick={() => router.push("/detalle")} />

      <BottomSheet>
        <div className="route-steps">
          <div className="route-step">
            <small>
              <Car size={14} /> Manejando
            </small>
            <b>{progress >= 1 ? "Llegaste" : `${remainingMin} min`}</b>
            <small>{formatKm(remainingKm)} · {p.name}</small>
          </div>
          <span />
          {destination && (
            <div className="route-step right">
              <small>
                <Footprints size={14} /> Luego a pie
              </small>
              <b>{p.walkMin} min</b>
              <small>a {destination.name}</small>
            </div>
          )}
        </div>

        <div className="route-progress" aria-label={`Progreso ${Math.round(progress * 100)}%`}>
          <span style={{ width: `${progress * 100}%` }} />
        </div>

        <div className="legend">
          <span>
            <i style={{ background: colors.accent }} />
            Tu ubicación y ruta
          </span>
          <span>
            <i style={{ background: colors.danger }} />
            Estacionamiento
          </span>
          {destination && (
            <span>
              <i style={{ background: colors.text }} />
              Destino final
            </span>
          )}
        </div>

        <Button block variant="secondary" onClick={() => router.push("/llegada")}>
          Simular llegada
        </Button>
      </BottomSheet>
    </main>
  );
}
