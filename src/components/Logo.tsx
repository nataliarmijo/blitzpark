/** Isotipo de Blitzpark: auto en línea (placeholder hasta tener branding definitivo). */
export function Logo({ size = 64, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size * 0.55} viewBox="0 0 110 60" fill="none" aria-hidden>
      <path
        d="M8 42c0-6 3-9 9-10l12-2 13-12c3-3 7-4 11-4h17c5 0 9 2 12 6l8 10 8 2c4 1 6 4 6 8v4c0 2-2 4-4 4h-6"
        stroke={color}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M8 42v4c0 2 2 4 4 4h8M40 50h30" stroke={color} strokeWidth="4" strokeLinecap="round" />
      <circle cx="30" cy="50" r="7" stroke={color} strokeWidth="4" />
      <circle cx="80" cy="50" r="7" stroke={color} strokeWidth="4" />
      <path d="M48 28l7-8h14v8H48zM74 20h7l6 8H74v-8z" fill={color} opacity=".9" />
    </svg>
  );
}
