"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useBlitzparkStore } from "@/store/useBlitzparkStore";

/**
 * En celular la app ocupa toda la pantalla; en escritorio se muestra dentro de un marco de teléfono.
 * También rehidrata el estado guardado en sessionStorage antes de pintar las pantallas.
 */
export function PhoneFrame({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    Promise.resolve(useBlitzparkStore.persist.rehydrate()).finally(() => setReady(true));
  }, []);

  return (
    <div className="stage">
      <div className="phone">{ready ? children : <div className="screen screen-blank" />}</div>
    </div>
  );
}
