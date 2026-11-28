import type { LatLng } from "@/lib/geo";

export type SlotType = "compacto" | "estándar" | "premium";

/** Estacionamiento base. Se posiciona relativo al punto de búsqueda (offset en grados). */
export type ParkingSeed = {
  id: string;
  name: string;
  address: string;
  offset: { dLat: number; dLng: number };
  slots: number;
  price: number;
  rating: number;
  reviews: number;
  type: SlotType;
  slotNumber: number;
  level: string;
  side: string;
  amenities: string[];
  image: string;
};

export type Destination = LatLng & { id: string; name: string; address: string };

export const destinations: Destination[] = [
  { id: "d1", name: "Museo Soumaya", address: "Miguel de Cervantes Saavedra 303, Granada, CDMX", latitude: 19.4405, longitude: -99.2047 },
  { id: "d2", name: "Zócalo · Centro Histórico", address: "Plaza de la Constitución, Centro, CDMX", latitude: 19.4326, longitude: -99.1332 },
  { id: "d3", name: "Parque México", address: "Av. México, Hipódromo Condesa, CDMX", latitude: 19.4118, longitude: -99.1697 },
  { id: "d4", name: "Ángel de la Independencia", address: "Paseo de la Reforma, Juárez, CDMX", latitude: 19.427, longitude: -99.1677 },
  { id: "d5", name: "Estadio Banorte", address: "Calz. de Tlalpan 3465, Santa Úrsula Coapa, CDMX", latitude: 19.3029, longitude: -99.1505 },
  { id: "d6", name: "Plaza Antara", address: "Av. Ejército Nacional 843, Polanco, CDMX", latitude: 19.4392, longitude: -99.2027 },
];

export const parkingSeeds: ParkingSeed[] = [
  {
    id: "p1",
    name: "Estacionamiento La Villa",
    address: "Calle Robles 120",
    offset: { dLat: 0.0012, dLng: -0.0016 },
    slots: 6,
    price: 20,
    rating: 4.9,
    reviews: 312,
    type: "premium",
    slotNumber: 34,
    level: "Planta baja",
    side: "lado derecho",
    amenities: ["Techado", "Valet", "Cargador EV"],
    image: "https://images.unsplash.com/photo-1590674899484-d5640e854abe?auto=format&fit=crop&w=900&q=70",
  },
  {
    id: "p2",
    name: "Garage Alameda",
    address: "Av. Juárez 45",
    offset: { dLat: -0.0042, dLng: 0.0051 },
    slots: 11,
    price: 15,
    rating: 4.4,
    reviews: 198,
    type: "compacto",
    slotNumber: 8,
    level: "Segundo piso",
    side: "lado izquierdo",
    amenities: ["Techado", "Vigilancia"],
    image: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=900&q=70",
  },
  {
    id: "p3",
    name: "Park Centro",
    address: "Calle 5 de Mayo 210",
    offset: { dLat: 0.0031, dLng: 0.0029 },
    slots: 14,
    price: 18,
    rating: 4.6,
    reviews: 421,
    type: "estándar",
    slotNumber: 21,
    level: "Primer piso",
    side: "lado izquierdo",
    amenities: ["Techado", "Vigilancia", "Baños"],
    image: "https://images.unsplash.com/photo-1573348722427-f1d6819fdf98?auto=format&fit=crop&w=900&q=70",
  },
  {
    id: "p4",
    name: "Plaza Parking Norte",
    address: "Av. Insurgentes 980",
    offset: { dLat: 0.0058, dLng: -0.0047 },
    slots: 3,
    price: 17,
    rating: 4.2,
    reviews: 87,
    type: "estándar",
    slotNumber: 12,
    level: "Sótano 1",
    side: "lado derecho",
    amenities: ["Vigilancia"],
    image: "https://images.unsplash.com/photo-1470224114660-3f6686c562eb?auto=format&fit=crop&w=900&q=70",
  },
  {
    id: "p5",
    name: "EcoPark Sur",
    address: "Calle Pino 33",
    offset: { dLat: -0.0067, dLng: -0.0038 },
    slots: 9,
    price: 13,
    rating: 4.1,
    reviews: 64,
    type: "compacto",
    slotNumber: 5,
    level: "Planta baja",
    side: "lado izquierdo",
    amenities: ["Al aire libre"],
    image: "https://images.unsplash.com/photo-1545179605-1296651e9d43?auto=format&fit=crop&w=900&q=70",
  },
];
