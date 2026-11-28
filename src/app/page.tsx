"use client";

import { ChevronUp } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { Logo } from "@/components/Logo";
import { S } from "@/constants/strings";

/** Pantalla 1 · Splash: logo + "Desliza para iniciar" (swipe, clic o tecla). */
export default function SplashPage() {
  const router = useRouter();
  const startY = useRef<number | null>(null);
  const go = () => router.push("/inicio");

  useEffect(() => {
    router.prefetch("/inicio");
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowUp", "Enter", " "].includes(e.key)) go();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <main
      className="screen splash"
      onPointerDown={(e) => (startY.current = e.clientY)}
      onPointerUp={(e) => {
        if (startY.current !== null && startY.current - e.clientY > 50) go();
        startY.current = null;
      }}
      onWheel={(e) => e.deltaY > 20 && go()}
    >
      <div className="logo">
        <Logo size={92} />
        <span className="logo-word">BLITZPARK</span>
        <span className="logo-tag">Estaciónate en minutos</span>
      </div>
      <button type="button" className="swipe-hint" onClick={go} aria-label="Iniciar Blitzpark">
        <ChevronUp size={34} strokeWidth={2.6} />
        {S.swipe}
      </button>
    </main>
  );
}
