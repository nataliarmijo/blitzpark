"use client";

import { Check } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button, Header, Modal, Toast } from "@/components/ui";
import { useRequireSelection } from "@/components/useRequireSelection";
import { APP_CONFIG } from "@/constants/config";
import { S } from "@/constants/strings";
import { useBlitzparkStore } from "@/store/useBlitzparkStore";
import { colors } from "@/theme/theme";

/**
 * Pantalla 7 · Guía dentro del estacionamiento hasta el cajón → "You've arrived!".
 * Pantalla 8 · Pop-up "Watch out!" (CCTV, solo ilustrativo).
 */
export default function GuidePage() {
  const router = useRouter();
  const p = useRequireSelection();
  const startStay = useBlitzparkStore((s) => s.startStay);
  const [step, setStep] = useState(0);
  const [showUpsell, setShowUpsell] = useState(false);
  const [toast, setToast] = useState(false);

  const steps = p
    ? [
        "Avanza recto desde la entrada",
        p.level === "Planta baja" ? "Sigue por el pasillo principal" : `Sube por la rampa al ${p.level.toLowerCase()}`,
        `Gira a la ${p.side.includes("izquierdo") ? "izquierda" : "derecha"}`,
        `Tu cajón: Slot #${p.slotNumber}`,
      ]
    : [];
  const arrived = step >= steps.length;

  // Avance automático de la guía.
  useEffect(() => {
    if (arrived) return;
    const t = setTimeout(() => setStep((s) => s + 1), 1800);
    return () => clearTimeout(t);
  }, [step, arrived]);

  useEffect(() => {
    if (!arrived) return;
    startStay();
    const t = setTimeout(() => setShowUpsell(true), 1500);
    return () => clearTimeout(t);
  }, [arrived, startStay]);

  if (!p) return <main className="screen" />;

  const closeUpsell = () => {
    setShowUpsell(false);
    router.push("/estancia");
  };

  return (
    <main className="screen">
      <Header title="Guía al cajón" />

      <div className="scroll pad">
        {arrived ? (
          <div className="arrived-card" role="status">
            <h2>{S.arrived}</h2>
            <p>
              {p.level}, {p.side}
            </p>
            <strong>Slot #{p.slotNumber}</strong>
          </div>
        ) : (
          <FloorPlan step={step} slot={p.slotNumber} level={p.level} side={p.side} />
        )}

        <ol className="steps">
          {steps.map((s, i) => (
            <li key={s} className={i < step ? "is-done" : i === step ? "is-current" : ""}>
              <span className="num">{i < step ? <Check size={16} /> : i + 1}</span>
              {s}
            </li>
          ))}
        </ol>
      </div>

      <div className="footer-actions">
        {arrived ? (
          <Button block onClick={() => setShowUpsell(true)}>
            Continuar
          </Button>
        ) : (
          <Button block variant="secondary" onClick={() => setStep(steps.length)}>
            Ya estoy en mi cajón
          </Button>
        )}
      </div>

      <Modal open={showUpsell} onClose={closeUpsell} labelledBy="upsell-title">
        <div className="cctv-art" aria-hidden>
          <span className="rec">REC · CAM 02</span>
          <CctvCamera />
        </div>
        <h2 id="upsell-title">{S.watchOut}</h2>
        <p>{S.cctvText.replace("+$25.00", `+$${APP_CONFIG.cctvPricePerHour.toFixed(2)}`)}</p>
        <Button block onClick={() => setToast(true)}>
          {S.watchHere}
        </Button>
        {toast && <Toast>Vigilancia CCTV · Próximamente</Toast>}
      </Modal>
    </main>
  );
}

function FloorPlan({ step, slot, level, side }: { step: number; slot: number; level: string; side: string }) {
  const left = side.includes("izquierdo");
  const slotX = left ? 40 : 250;
  const path = left ? "M175 260 L175 150 L175 70 L95 70" : "M175 260 L175 150 L175 70 L255 70";
  const progress = [0.05, 0.45, 0.75, 1][Math.min(step, 3)];

  return (
    <div className="floor-plan">
      <div className="floor-label">
        {level}
        <small>{side}</small>
      </div>
      <svg viewBox="0 0 350 290" role="img" aria-label={`Plano: cajón ${slot}, ${level}, ${side}`}>
        <rect x="0" y="0" width="350" height="290" fill="#F2F5F9" />
        <rect x="135" y="40" width="80" height="250" fill="#fff" />
        <rect x="20" y="40" width="310" height="60" fill="#fff" />
        {[0, 1, 2, 3].map((i) => (
          <g key={`l${i}`}>
            <rect x={20} y={110 + i * 42} width={100} height={36} rx="4" fill="#E3E9F2" />
            <rect x={230} y={110 + i * 42} width={100} height={36} rx="4" fill="#E3E9F2" />
          </g>
        ))}
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={i} x1={20 + i * 70} y1="0" x2={20 + i * 70} y2="34" stroke="#D3DCE7" strokeWidth="2" />
        ))}
        <rect x={slotX} y="4" width="60" height="30" rx="5" fill={colors.danger} />
        <text x={slotX + 30} y="24" textAnchor="middle" fill="#fff" fontWeight="800" fontSize="14">
          #{slot}
        </text>
        <path d={path} stroke="#CFE0F8" strokeWidth="10" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path
          d={path}
          stroke={colors.accent}
          strokeWidth="10"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset={1 - progress}
          style={{ transition: "stroke-dashoffset 1.2s ease" }}
        />
        <text x="175" y="284" textAnchor="middle" fontSize="11" fill={colors.muted} fontWeight="700">
          ENTRADA
        </text>
      </svg>
    </div>
  );
}

function CctvCamera() {
  return (
    <svg width="96" height="72" viewBox="0 0 96 72" fill="none" aria-hidden>
      <rect x="8" y="14" width="56" height="26" rx="6" fill="#fff" transform="rotate(12 36 27)" />
      <circle cx="64" cy="36" r="7" fill="#2F80ED" />
      <path d="M30 44 L26 62 H6" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}
