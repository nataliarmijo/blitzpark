"use client";

import L from "leaflet";
import { useEffect, useMemo } from "react";
import { MapContainer, Marker, Polyline, TileLayer, useMap } from "react-leaflet";
import type { LatLng } from "@/lib/geo";
import { colors } from "@/theme/theme";
import type { MapPin, MapProps } from "./types";

const toTuple = (p: LatLng): [number, number] => [p.latitude, p.longitude];

const userIcon = L.divIcon({
  className: "",
  html: `<div class="map-user"><span></span></div>`,
  iconSize: [56, 56],
  iconAnchor: [28, 28],
});

const destinationIcon = L.divIcon({
  className: "",
  html: `<div class="map-destination"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"/></svg></div>`,
  iconSize: [34, 34],
  iconAnchor: [17, 17],
});

function pinIcon(pin: MapPin, variant: "label" | "red", active: boolean) {
  if (variant === "red") {
    return L.divIcon({
      className: "",
      html: `<div class="map-pin-red"><span>P</span></div>`,
      iconSize: [36, 46],
      iconAnchor: [18, 44],
    });
  }
  return L.divIcon({
    className: "",
    html: `<div class="map-pin ${active ? "is-active" : ""}"><b>P</b><span>${pin.slots} · $${pin.price}</span></div>`,
    iconSize: [86, 34],
    iconAnchor: [43, 34],
  });
}

function CameraController({ center, zoom, fitTo }: Pick<MapProps, "center" | "zoom" | "fitTo">) {
  const map = useMap();
  const fitKey = fitTo?.map((p) => `${p.latitude.toFixed(5)},${p.longitude.toFixed(5)}`).join("|");

  useEffect(() => {
    if (fitTo && fitTo.length > 1) {
      map.fitBounds(L.latLngBounds(fitTo.map(toTuple)), { padding: [48, 48], paddingBottomRight: [48, 260] });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fitKey, map]);

  useEffect(() => {
    if (!fitTo || fitTo.length < 2) {
      map.flyTo(toTuple(center), zoom ?? map.getZoom(), { duration: 0.8 });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [center.latitude, center.longitude, zoom, map]);

  // El contenedor puede cambiar de tamaño (marco de teléfono, bottom sheet).
  useEffect(() => {
    const ro = new ResizeObserver(() => map.invalidateSize());
    ro.observe(map.getContainer());
    return () => ro.disconnect();
  }, [map]);

  return null;
}

export default function LeafletMap({
  center,
  zoom = 15,
  pins = [],
  pinVariant = "label",
  activePinId,
  user,
  destination,
  solidRoute,
  dashedRoute,
  fitTo,
  interactive = true,
  onPinClick,
}: MapProps) {
  const icons = useMemo(
    () => new Map(pins.map((p) => [p.id, pinIcon(p, pinVariant, p.id === activePinId)])),
    [pins, pinVariant, activePinId],
  );

  return (
    <MapContainer
      center={toTuple(center)}
      zoom={zoom}
      zoomControl={false}
      attributionControl
      dragging={interactive}
      scrollWheelZoom={interactive}
      doubleClickZoom={interactive}
      touchZoom={interactive}
      className="leaflet-root"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        maxZoom={19}
      />
      <CameraController center={center} zoom={zoom} fitTo={fitTo} />

      {solidRoute && solidRoute.length > 1 && (
        <>
          <Polyline positions={solidRoute.map(toTuple)} pathOptions={{ color: "#fff", weight: 10, opacity: 0.9 }} />
          <Polyline positions={solidRoute.map(toTuple)} pathOptions={{ color: colors.accent, weight: 6 }} />
        </>
      )}
      {dashedRoute && dashedRoute.length > 1 && (
        <Polyline
          positions={dashedRoute.map(toTuple)}
          pathOptions={{ color: colors.accent, weight: 4, dashArray: "2 10", lineCap: "round" }}
        />
      )}

      {destination && <Marker position={toTuple(destination)} icon={destinationIcon} />}

      {pins.map((p) => (
        <Marker
          key={p.id}
          position={toTuple(p)}
          icon={icons.get(p.id)!}
          zIndexOffset={p.id === activePinId ? 1000 : 0}
          eventHandlers={onPinClick ? { click: () => onPinClick(p) } : undefined}
          keyboard
          title={`${p.name}: ${p.slots} lugares, $${p.price} por hora`}
        />
      ))}

      {user && <Marker position={toTuple(user)} icon={userIcon} zIndexOffset={2000} interactive={false} />}
    </MapContainer>
  );
}
