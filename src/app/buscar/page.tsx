"use client";

import { Car, CarFront, Crown, LocateFixed, MapPin, Search, X, type LucideIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Map } from "@/components/map/Map";
import { BottomSheet, IconButton, OptionCard } from "@/components/ui";
import { S } from "@/constants/strings";
import { destinations, type Destination } from "@/data/mock";
import { formatKm } from "@/lib/geo";
import { getLocation } from "@/services/location";
import { getParkingsNear, recommend, type Parking, type QuickPick } from "@/services/recommendations";
import { useBlitzparkStore } from "@/store/useBlitzparkStore";

const pickIcons: Record<QuickPick["key"], LucideIcon> = { standard: Car, compact: CarFront, premium: Crown };

/** Pantalla 3 · Mapa + "¿A dónde vamos?" + 3 opciones de selección rápida. */
export default function SearchPage() {
  const router = useRouter();
  const { location, locationFallback, destination, setLocation, setDestination, select } = useBlitzparkStore();
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState(destination?.name ?? "");
  const [focused, setFocused] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    router.prefetch("/detalle");
    getLocation().then(({ position, fallback }) => {
      setLocation(position, fallback);
      setLoading(false);
    });
  }, [router, setLocation]);

  const target = destination ?? location;
  const parkings = useMemo(() => getParkingsNear(target, location), [target, location]);
  const picks = useMemo(() => recommend(parkings), [parkings]);

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!focused) return [];
    return destinations.filter((d) => !q || d.name.toLowerCase().includes(q) || d.address.toLowerCase().includes(q));
  }, [query, focused]);

  const chooseDestination = (d: Destination) => {
    setDestination(d);
    setQuery(d.name);
    setFocused(false);
    setCollapsed(false);
  };

  const clearDestination = () => {
    setDestination(null);
    setQuery("");
  };

  const choose = (p: Parking) => {
    select(p);
    router.push("/detalle");
  };

  return (
    <main className="screen">
      <Map
        center={target}
        zoom={15}
        user={location}
        destination={destination}
        pins={parkings}
        onPinClick={(pin) => choose(parkings.find((p) => p.id === pin.id)!)}
      />

      <div className="search-wrap">
        <div className="search-box">
          <label className="search-field">
            <Search size={20} strokeWidth={2.4} />
            <input
              type="text"
              inputMode="search"
              value={query}
              placeholder={S.searchTitle}
              aria-label={S.searchTitle}
              autoComplete="off"
              enterKeyHint="search"
              onFocus={() => setFocused(true)}
              onBlur={() => setTimeout(() => setFocused(false), 150)}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && suggestions[0] && chooseDestination(suggestions[0])}
            />
            {(query || destination) && (
              <button type="button" className="search-clear" aria-label="Borrar destino" onClick={clearDestination}>
                <X size={18} />
              </button>
            )}
          </label>
          {suggestions.length > 0 && (
            <ul className="suggestions" role="listbox">
              {suggestions.map((d) => (
                <li key={d.id}>
                  <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => chooseDestination(d)}>
                    <span className="suggestion-icon">
                      <MapPin size={18} />
                    </span>
                    <span>
                      <strong>{d.name}</strong>
                      <small>{d.address}</small>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <IconButton
          icon={LocateFixed}
          label="Centrar en mi ubicación"
          onClick={() => {
            clearDestination();
            setLoading(true);
            getLocation().then(({ position, fallback }) => {
              setLocation(position, fallback);
              setLoading(false);
            });
          }}
        />
      </div>

      {!loading && locationFallback && !destination && <div className="banner">{S.locationDenied}</div>}

      <BottomSheet collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)}>
        <div className="sheet-title">
          <h2>{S.quickPick}</h2>
          <small>
            {loading ? S.searching : `${parkings.length} lugares · cerca de ${destination ? destination.name : "ti"}`}
          </small>
        </div>

        {!loading && picks.length === 0 && <p className="empty">{S.noPlaces}</p>}

        {picks.map(({ key, label, parking }) => (
          <OptionCard
            key={key}
            icon={pickIcons[key]}
            title={label}
            badge={`${parking.name} · ${formatKm(parking.distanceKm)}`}
            meta={`$${parking.price}/h · ${parking.eta} min`}
            highlight={key === "premium"}
            onClick={() => choose(parking)}
          />
        ))}
      </BottomSheet>
    </main>
  );
}
