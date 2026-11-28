"use client";

import { Banknote, CarFront, Clock, Footprints, MapPin, SquareParking, Star } from "lucide-react";
import { useRouter } from "next/navigation";
import { Map } from "@/components/map/Map";
import { Button, Header, InfoRow } from "@/components/ui";
import { useRequireSelection } from "@/components/useRequireSelection";
import { S } from "@/constants/strings";
import { formatKm } from "@/lib/geo";
import { useBlitzparkStore } from "@/store/useBlitzparkStore";

/** Pantalla 4 · Detalle del cajón seleccionado. */
export default function DetailPage() {
  const router = useRouter();
  const p = useRequireSelection();
  const destination = useBlitzparkStore((s) => s.destination);
  if (!p) return <main className="screen" />;

  return (
    <main className="screen">
      <Header title={S.detail} onBack={() => router.push("/buscar")} />

      <div className="scroll pad">
        <div className="detail-media">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.image} alt={`Fachada de ${p.name}`} />
          <div className="detail-mini-map">
            <Map center={p} zoom={16} pins={[p]} pinVariant="red" interactive={false} />
          </div>
        </div>

        <div className="detail-card">
          <ul className="info-list">
            <InfoRow icon={MapPin}>
              {p.name} <small>· {p.address}</small>
            </InfoRow>
            <InfoRow icon={SquareParking}>
              Cajón {p.slotNumber} <small>· {p.level}</small>
            </InfoRow>
            <InfoRow icon={CarFront}>
              <span style={{ textTransform: "capitalize" }}>{p.type}</span>
            </InfoRow>
            <InfoRow icon={Banknote}>${p.price} MXN/h</InfoRow>
            <InfoRow icon={Clock}>{p.eta} min de llegada</InfoRow>
            <InfoRow icon={Footprints}>
              {p.walkMin} min caminando <small>· {formatKm(p.distanceKm)} a {destination ? destination.name : "tu destino"}</small>
            </InfoRow>
            <InfoRow icon={Star}>
              <span className="stars">{"★".repeat(Math.round(p.rating))}</span> {p.rating.toFixed(1)}{" "}
              <small>({p.reviews} reseñas)</small>
            </InfoRow>
          </ul>
        </div>

        <div className="chips">
          {p.amenities.map((a) => (
            <span key={a} className="chip">
              {a}
            </span>
          ))}
          <span className="chip">{p.slots} cajones libres</span>
        </div>
      </div>

      <div className="footer-actions">
        <Button variant="secondary" onClick={() => router.push("/buscar")} style={{ flex: 1 }}>
          {S.goBack}
        </Button>
        <Button onClick={() => router.push("/ruta")} style={{ flex: 2 }}>
          {S.goNow}
        </Button>
      </div>
    </main>
  );
}
