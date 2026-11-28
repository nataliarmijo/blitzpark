import type { LatLng } from "@/lib/geo";

export type MapPin = LatLng & { id: string; name: string; slots: number; price: number };

export type MapProps = {
  center: LatLng;
  zoom?: number;
  pins?: MapPin[];
  /** "label": pin azul con slots y precio. "red": pin rojo del estacionamiento elegido. */
  pinVariant?: "label" | "red";
  activePinId?: string;
  user?: LatLng;
  destination?: LatLng | null;
  solidRoute?: LatLng[];
  dashedRoute?: LatLng[];
  /** Si se pasa, el mapa encuadra estos puntos en lugar de centrar. */
  fitTo?: LatLng[];
  interactive?: boolean;
  onPinClick?: (pin: MapPin) => void;
};
