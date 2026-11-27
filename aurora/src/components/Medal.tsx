type Props = { glyph: string; earned: boolean };

// Medalla decorativa: el nombre y el estado se leen en el texto de la tarjeta.
export default function Medal({ glyph, earned }: Props) {
  const size = glyph.length >= 3 ? 24 : glyph.length === 2 ? 30 : 36;
  return (
    <svg width="84" height="100" viewBox="0 0 100 120" aria-hidden="true" className={earned ? "medal-svg pop" : "medal-svg"}>
      <path d="M32 78 L22 116 L40 108 L50 118 L50 80 Z" fill={earned ? "var(--coral)" : "var(--cream)"} stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" />
      <path d="M68 78 L78 116 L60 108 L50 118 L50 80 Z" fill={earned ? "var(--lavender)" : "var(--cream)"} stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" />
      <circle cx="50" cy="48" r="38" fill={earned ? "#F6D36B" : "var(--cream)"} stroke="var(--ink)" strokeWidth="3" strokeDasharray={earned ? undefined : "6 6"} />
      <circle cx="50" cy="48" r="29" fill="none" stroke={earned ? "#3B2A4A" : "var(--ink-soft)"} strokeWidth="2" opacity={earned ? 0.5 : 0.6} />
      <text x="50" y="48" textAnchor="middle" dominantBaseline="central" fontSize={size} fontWeight="800"
        fill={earned ? "#3B2A4A" : "var(--ink-soft)"} style={{ fontFamily: "var(--font-display), sans-serif" }}>
        {glyph}
      </text>
    </svg>
  );
}
