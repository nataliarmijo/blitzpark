"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { APP_CONFIG } from "@/constants/config";
import type { Destination } from "@/data/mock";
import type { LatLng } from "@/lib/geo";
import type { Parking } from "@/services/recommendations";

type State = {
  location: LatLng;
  locationFallback: boolean;
  destination: Destination | null;
  selected: Parking | null;
  stayStartedAt: number | null;
  stayEndedAt: number | null;
  paidTotal: number | null;
  setLocation: (location: LatLng, fallback: boolean) => void;
  setDestination: (d: Destination | null) => void;
  select: (p: Parking) => void;
  startStay: () => void;
  endStay: () => void;
  pay: (total: number) => void;
  reset: () => void;
};

/** Estado del flujo de reserva. Se guarda en sessionStorage para sobrevivir recargas. */
export const useBlitzparkStore = create<State>()(
  persist(
    (set, get) => ({
      location: APP_CONFIG.defaultLocation,
      locationFallback: true,
      destination: null,
      selected: null,
      stayStartedAt: null,
      stayEndedAt: null,
      paidTotal: null,
      setLocation: (location, locationFallback) => set({ location, locationFallback }),
      setDestination: (destination) => set({ destination }),
      select: (selected) => set({ selected }),
      startStay: () => {
        if (!get().stayStartedAt) set({ stayStartedAt: Date.now(), stayEndedAt: null });
      },
      endStay: () => set({ stayEndedAt: Date.now() }),
      pay: (paidTotal) => set({ paidTotal }),
      reset: () =>
        set({ destination: null, selected: null, stayStartedAt: null, stayEndedAt: null, paidTotal: null }),
    }),
    {
      name: "blitzpark",
      storage: createJSONStorage(() => sessionStorage),
      skipHydration: true,
    },
  ),
);
