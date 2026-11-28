"use client";

import { Banknote, CreditCard, Smartphone, Wallet, type LucideIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button, Header } from "@/components/ui";
import { useRequireSelection } from "@/components/useRequireSelection";
import { APP_CONFIG } from "@/constants/config";
import { useBlitzparkStore } from "@/store/useBlitzparkStore";

const methods: { id: string; label: string; icon: LucideIcon }[] = [
  { id: "card", label: "Tarjeta •••• 4242", icon: CreditCard },
  { id: "apple", label: "Apple Pay", icon: Smartphone },
  { id: "google", label: "Google Pay", icon: Wallet },
  { id: "cash", label: "Efectivo en caseta", icon: Banknote },
];

const money = (n: number) => `$${n.toFixed(2)}`;

/** Pantalla 10 · Resumen y pago (simulado, no procesa pagos reales). */
export default function PaymentPage() {
  const router = useRouter();
  const p = useRequireSelection();
  const { stayStartedAt, stayEndedAt, pay } = useBlitzparkStore();
  const [method, setMethod] = useState("card");
  const [processing, setProcessing] = useState(false);
  if (!p) return <main className="screen" />;

  const minutes = Math.max(1, Math.ceil(((stayEndedAt ?? Date.now()) - (stayStartedAt ?? Date.now())) / 60000));
  const fractions = Math.ceil(minutes / APP_CONFIG.billingFractionMin);
  const billedHours = (fractions * APP_CONFIG.billingFractionMin) / 60;
  const parking = billedHours * p.price;
  const fee = 5;
  const total = parking + fee;

  const submit = () => {
    setProcessing(true);
    setTimeout(() => {
      pay(total);
      router.push("/salida");
    }, 1300);
  };

  return (
    <main className="screen">
      <Header title="Pago" onBack={() => router.push("/estancia")} />

      <div className="scroll pad">
        <section className="summary">
          <h2>{p.name}</h2>
          <div className="summary-row">
            <span>Tiempo estacionado</span>
            <b>{minutes} min</b>
          </div>
          <div className="summary-row">
            <span>
              Tarifa ({fractions} × {APP_CONFIG.billingFractionMin} min · ${p.price}/h)
            </span>
            <b>{money(parking)}</b>
          </div>
          <div className="summary-row">
            <span>Cuota de servicio</span>
            <b>{money(fee)}</b>
          </div>
          <div className="summary-row">
            <span>Servicios adicionales</span>
            <b>{money(0)}</b>
          </div>
          <div className="summary-total">
            <span>Total</span>
            <span>{money(total)} MXN</span>
          </div>
        </section>

        <h3 className="section-title">Método de pago</h3>
        <fieldset className="methods" style={{ border: 0, padding: 0, margin: 0 }}>
          <legend className="sr-only" style={{ position: "absolute", left: -9999 }}>
            Método de pago
          </legend>
          {methods.map(({ id, label, icon: Icon }) => (
            <label key={id} className="method">
              <Icon size={22} />
              {label}
              <input type="radio" name="method" value={id} checked={method === id} onChange={() => setMethod(id)} />
            </label>
          ))}
        </fieldset>
        <p className="disclaimer">Prototipo: el pago es simulado y no se realiza ningún cargo.</p>
      </div>

      <div className="footer-actions">
        <Button block size="lg" onClick={submit} disabled={processing} aria-busy={processing}>
          {processing ? <span className="spinner" aria-label="Procesando" /> : `Pagar ${money(total)}`}
        </Button>
      </div>
    </main>
  );
}
