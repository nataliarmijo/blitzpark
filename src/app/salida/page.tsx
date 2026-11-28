"use client";

import { useRouter } from "next/navigation";
import { useMemo } from "react";
import { Map } from "@/components/map/Map";
import { BottomSheet, Button, QRCard } from "@/components/ui";
import { useRequireSelection } from "@/components/useRequireSelection";
import { streetRoute } from "@/lib/geo";
import { useBlitzparkStore } from "@/store/useBlitzparkStore";

/** Pantalla 11 · Ruta más corta a la salida + QR de salida como comprobante de pago. */
export default function ExitPage() {
  const router = useRouter();
  const p = useRequireSelection();
  const paidTotal = useBlitzparkStore((s) => s.paidTotal);

  const exitPoint = useMemo(() => (p ? { latitude: p.latitude - 0.0009, longitude: p.longitude + 0.0011 } : null), [p]);
  const route = useMemo(() => (p && exitPoint ? streetRoute(p, exitPoint) : []), [p, exitPoint]);

  if (!p || !exitPoint) return <main className="screen" />;

  // El estado del viaje se limpia al llegar a /inicio.
  const finish = () => router.push("/inicio");

  return (
    <main className="screen">
      <div style={{ position: "absolute", inset: 0, bottom: "45%" }}>
        <Map center={p} user={p} destination={exitPoint} solidRoute={route} fitTo={route} zoom={17} />
      </div>

      <BottomSheet className="exit-sheet">
        <div className="sheet-title">
          <h2>Salida más próxima · 1 min</h2>
          <small>{paidTotal != null ? `Pagado $${paidTotal.toFixed(2)}` : ""}</small>
        </div>
        <QRCard
          value={`BLITZPARK-OUT-${p.id.toUpperCase()}-PAID`}
          title="QR de salida"
          subtitle="Muéstralo en la caseta como comprobante de pago."
        />
        <div style={{ height: 14 }} />
        <Button block size="lg" onClick={finish}>
          Finalizar
        </Button>
      </BottomSheet>
    </main>
  );
}
