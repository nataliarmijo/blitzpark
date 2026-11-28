"use client";

import dynamic from "next/dynamic";
import type { MapProps } from "./types";

/** Leaflet usa `window`, así que el mapa solo se renderiza en el cliente. */
const LeafletMap = dynamic(() => import("./LeafletMap"), {
  ssr: false,
  loading: () => <div className="map-skeleton" aria-label="Cargando mapa" />,
});

export function Map(props: MapProps) {
  return (
    <div className="map">
      <LeafletMap {...props} />
    </div>
  );
}

export type { MapPin, MapProps } from "./types";
