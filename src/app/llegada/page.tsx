"use client";

import { Check, MapPin } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button, Header, QRCard } from "@/components/ui";
import { useRequireSelection } from "@/components/useRequireSelection";
import { S } from "@/constants/strings";

type Step = "confirm" | "qr" | "gate";

/** Pantalla 6 · Confirmar llegada → QR de entrada → pluma levantada. */
export default function ArrivalPage() {
  const router = useRouter();
  const p = useRequireSelection();
  const [step, setStep] = useState<Step>("confirm");
  if (!p) return <main className="screen" />;

  const scan = () => {
    setStep("gate");
    setTimeout(() => router.push("/guia"), 1400);
  };

  return (
    <main className="screen">
      <Header title={p.name} onBack={() => router.push("/ruta")} />

      {step === "confirm" && (
        <div className="center-screen">
          <span className="big-icon">
            <MapPin size={44} />
          </span>
          <h2>{S.arrivedQuestion}</h2>
          <p>Detectamos que estás a menos de 50 m de {p.name}.</p>
          <Button block size="lg" onClick={() => setStep("qr")}>
            Sí, llegué
          </Button>
          <Button variant="ghost" onClick={() => router.push("/ruta")}>
            Aún no
          </Button>
        </div>
      )}

      {step !== "confirm" && (
        <div className="scroll pad" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <QRCard
            value={`BLITZPARK-IN-${p.id.toUpperCase()}-${p.slotNumber}`}
            title="Código de entrada"
            subtitle="Escanéalo en la caseta. La cámara registrará tus placas y las ligará a tu cuenta."
          />
          {step === "qr" ? (
            <Button block onClick={scan}>
              Simular escaneo en caseta
            </Button>
          ) : (
            <p className="gate" role="status">
              <Check size={22} /> Pluma levantada · ¡Bienvenido!
            </p>
          )}
        </div>
      )}
    </main>
  );
}
