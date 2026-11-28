"use client";

import { CircleUserRound } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import { Button, IconButton, Toast } from "@/components/ui";
import { S } from "@/constants/strings";
import { useBlitzparkStore } from "@/store/useBlitzparkStore";

/** Pantalla 2 · Opciones de búsqueda: Book Now (activo) y Book Later (deshabilitado en v1). */
export default function OptionsPage() {
  const router = useRouter();
  const [toast, setToast] = useState<string | null>(null);

  const reset = useBlitzparkStore((s) => s.reset);

  // Cada visita a esta pantalla empieza un viaje nuevo.
  useEffect(() => {
    reset();
    router.prefetch("/buscar");
  }, [router, reset]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  return (
    <main className="screen options">
      <div className="options-top">
        <span className="brand-mini">
          <Logo size={34} /> BLITZPARK
        </span>
        <IconButton
          icon={CircleUserRound}
          label="Perfil (próximamente)"
          onClick={() => setToast("Cuentas Blitzpark · Próximamente")}
        />
      </div>

      <div className="options-main">
        <h2>¿Listo para estacionarte?</h2>
        <p>Encuentra un cajón libre cerca de tu destino en segundos.</p>

        <Button size="lg" block onClick={() => router.push("/buscar")}>
          {S.bookNow}
        </Button>

        <div className="book-later">
          <Button size="lg" variant="primary" block disabled aria-describedby="later-badge">
            {S.bookLater}
          </Button>
          <span className="badge" id="later-badge">
            {S.upcoming}
          </span>
        </div>
      </div>

      <p className="guest-note">Entras como invitado · no necesitas cuenta para Book Now</p>
      {toast && <Toast>{toast}</Toast>}
    </main>
  );
}
