"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui";
import { useRequireSelection } from "@/components/useRequireSelection";
import { S } from "@/constants/strings";
import { useBlitzparkStore } from "@/store/useBlitzparkStore";

const pad = (n: number) => String(n).padStart(2, "0");

/** Pantalla 9 · Estancia en curso: reloj grande + "Checkout?". */
export default function StayPage() {
  const router = useRouter();
  const p = useRequireSelection();
  const { stayStartedAt, startStay, endStay } = useBlitzparkStore();
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    startStay();
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [startStay]);

  if (!p) return <main className="screen" />;

  const seconds = Math.max(0, Math.floor((now - (stayStartedAt ?? now)) / 1000));
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  const cost = (seconds / 3600) * p.price;
  const ring = 2 * Math.PI * 140;

  return (
    <main className="screen stay">
      <div className="stay-top">
        <span>{p.name}</span>
        <span>Slot #{p.slotNumber}</span>
      </div>

      <div className="clock">
        <div className="clock-ring">
          <svg viewBox="0 0 300 300" aria-hidden>
            <circle cx="150" cy="150" r="140" stroke="rgba(255,255,255,.15)" strokeWidth="10" fill="none" />
            <circle
              cx="150"
              cy="150"
              r="140"
              stroke="#fff"
              strokeWidth="10"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={ring}
              strokeDashoffset={ring * (1 - s / 60)}
              style={{ transition: "stroke-dashoffset 1s linear" }}
            />
          </svg>
          <div style={{ textAlign: "center" }}>
            <div className="clock-time" role="timer" aria-live="off">
              {pad(h)}:{pad(m)}:{pad(s)}
            </div>
            <div className="clock-label">Tiempo transcurrido</div>
          </div>
        </div>
      </div>

      <div className="stay-cost">
        <span>
          Costo acumulado
          <br />
          <small style={{ opacity: 0.7 }}>${p.price} MXN/h</small>
        </span>
        <b>${cost.toFixed(2)}</b>
      </div>

      <Button
        block
        size="lg"
        variant="light"
        style={{ textTransform: "none" }}
        onClick={() => {
          endStay();
          router.push("/pago");
        }}
      >
        {S.checkout}
      </Button>
    </main>
  );
}
