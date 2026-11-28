"use client";

import { ArrowLeft, ChevronRight, X, type LucideIcon } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { useEffect, type ButtonHTMLAttributes, type ReactNode } from "react";

/* ---------- Botones ---------- */

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "light";
  size?: "md" | "lg";
  block?: boolean;
};

export function Button({ variant = "primary", size = "md", block, className = "", ...rest }: ButtonProps) {
  return (
    <button
      type="button"
      className={`btn btn-${variant} btn-${size} ${block ? "btn-block" : ""} ${className}`}
      {...rest}
    />
  );
}

export function IconButton({
  icon: Icon,
  label,
  className = "",
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { icon: LucideIcon; label: string }) {
  return (
    <button type="button" aria-label={label} title={label} className={`icon-btn ${className}`} {...rest}>
      <Icon size={22} strokeWidth={2.2} />
    </button>
  );
}

/* ---------- Estructura ---------- */

export function Header({ title, onBack }: { title: string; onBack?: () => void }) {
  return (
    <header className="header">
      {onBack && <IconButton icon={ArrowLeft} label="Regresar" onClick={onBack} className="icon-btn-on-dark" />}
      <h1>{title}</h1>
    </header>
  );
}

export function BottomSheet({
  children,
  collapsed,
  onToggle,
  className = "",
}: {
  children: ReactNode;
  collapsed?: boolean;
  onToggle?: () => void;
  className?: string;
}) {
  return (
    <section className={`sheet ${collapsed ? "is-collapsed" : ""} ${className}`}>
      <button
        type="button"
        className="sheet-handle"
        onClick={onToggle}
        aria-label={collapsed ? "Expandir panel" : "Contraer panel"}
        aria-expanded={!collapsed}
        disabled={!onToggle}
      >
        <span />
      </button>
      <div className="sheet-body">{children}</div>
    </section>
  );
}

export function OptionCard({
  icon: Icon,
  title,
  meta,
  badge,
  highlight,
  onClick,
}: {
  icon: LucideIcon;
  title: string;
  meta: string;
  badge?: string;
  highlight?: boolean;
  onClick: () => void;
}) {
  return (
    <button type="button" className={`option-card ${highlight ? "is-highlight" : ""}`} onClick={onClick}>
      <span className="option-icon">
        <Icon size={22} strokeWidth={2} />
      </span>
      <span className="option-title">
        {title}
        {badge && <small>{badge}</small>}
      </span>
      <span className="option-meta">{meta}</span>
      <ChevronRight size={20} className="option-chevron" />
    </button>
  );
}

export function InfoRow({ icon: Icon, children }: { icon: LucideIcon; children: ReactNode }) {
  return (
    <li className="info-row">
      <Icon size={20} strokeWidth={2} />
      <span>{children}</span>
    </li>
  );
}

export function QRCard({ value, title, subtitle }: { value: string; title: string; subtitle: string }) {
  return (
    <div className="qr-card">
      <h2>{title}</h2>
      <div className="qr-frame">
        <QRCodeSVG value={value} size={184} fgColor="#0F1B2D" level="M" />
      </div>
      <p>{subtitle}</p>
      <code>{value}</code>
    </div>
  );
}

export function Modal({
  open,
  onClose,
  children,
  labelledBy,
}: {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  labelledBy: string;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        onClick={(e) => e.stopPropagation()}
      >
        <IconButton icon={X} label="Cerrar" onClick={onClose} className="modal-close" />
        {children}
      </div>
    </div>
  );
}

export function Toast({ children }: { children: ReactNode }) {
  return (
    <div className="toast" role="status">
      {children}
    </div>
  );
}
