"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useBlitzparkStore } from "@/store/useBlitzparkStore";

/** Si se abre una pantalla del flujo sin haber elegido cajón (p. ej. link directo), regresa al buscador. */
export function useRequireSelection() {
  const selected = useBlitzparkStore((s) => s.selected);
  const router = useRouter();
  useEffect(() => {
    if (!selected) router.replace("/buscar");
  }, [selected, router]);
  return selected;
}
