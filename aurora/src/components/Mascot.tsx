// Tochi: mascota original (gatito blanco con orejas y cola coral).
// Las etapas de evolución se añaden en la etapa 4.
type Props = { label: string; size?: number; stage?: 0 | 1 | 2 | 3 };

export default function Mascot({ label, size = 220, stage = 0 }: Props) {
  const line = { stroke: "var(--ink)", strokeWidth: 3 } as const;
  return (
    <svg role="img" aria-label={label} width={size} height={size * 1.1} viewBox="0 0 200 220"
      className="tochi" strokeLinejoin="round" strokeLinecap="round">
      <path d="M52 190 C14 190 8 140 38 128 C52 124 54 150 66 158" fill="var(--coral)" {...line} />
      <ellipse cx="100" cy="168" rx="46" ry="44" fill="var(--cream-white)" {...line} />
      <ellipse cx="82" cy="206" rx="15" ry="9" fill="var(--cream-white)" {...line} />
      <ellipse cx="118" cy="206" rx="15" ry="9" fill="var(--cream-white)" {...line} />
      <path d="M48 78 L52 28 L90 56 Z" fill="var(--coral)" {...line} />
      <path d="M152 78 L148 28 L110 56 Z" fill="var(--coral)" {...line} />
      <path d="M57 66 L58 41 L77 55 Z" fill="var(--blush)" />
      <path d="M143 66 L142 41 L123 55 Z" fill="var(--blush)" />
      <ellipse cx="100" cy="100" rx="58" ry="48" fill="var(--cream-white)" {...line} />
      <path d="M92 54 Q100 46 108 54 Q104 62 100 64 Q96 62 92 54Z" fill="var(--coral)" opacity=".85" />
      <ellipse cx="76" cy="100" rx="11" ry="14" fill="#3B2A4A" />
      <ellipse cx="124" cy="100" rx="11" ry="14" fill="#3B2A4A" />
      <circle cx="80" cy="95" r="4.5" fill="#fff" />
      <circle cx="128" cy="95" r="4.5" fill="#fff" />
      <circle cx="73" cy="105" r="2" fill="#fff" />
      <circle cx="121" cy="105" r="2" fill="#fff" />
      <ellipse cx="58" cy="118" rx="9" ry="5.5" fill="var(--blush)" />
      <ellipse cx="142" cy="118" rx="9" ry="5.5" fill="var(--blush)" />
      <ellipse cx="100" cy="114" rx="4" ry="3" fill="var(--coral)" stroke="#3B2A4A" strokeWidth="1.5" />
      <path d="M100 117 L100 122 M100 122 Q93 130 87 124 M100 122 Q107 130 113 124" fill="none" stroke="#3B2A4A" strokeWidth="2.5" />
      <g stroke="#3B2A4A" strokeWidth="2" fill="none">
        <path d="M44 108 L16 102 M44 114 L14 116 M44 120 L18 130" />
        <path d="M156 108 L184 102 M156 114 L186 116 M156 120 L182 130" />
      </g>
      {stage >= 1 && (
        <g>
          <path d="M64 142 Q100 160 136 142 L134 154 Q100 172 66 154 Z" fill="var(--lavender)" {...line} />
          <path d="M118 160 L127 184 L112 181 Z" fill="var(--lavender)" {...line} />
        </g>
      )}
      {stage >= 2 && (
        <g>
          {[0, 72, 144, 216, 288].map((a) => (
            <circle key={a} cx={138 + 7 * Math.cos((a * Math.PI) / 180)} cy={54 + 7 * Math.sin((a * Math.PI) / 180)} r="5" fill="var(--blush)" stroke="#3B2A4A" strokeWidth="1.5" />
          ))}
          <circle cx="138" cy="54" r="4" fill="#F6D36B" stroke="#3B2A4A" strokeWidth="1.5" />
        </g>
      )}
      {stage >= 3 && (
        <g className="twinkle">
          <path d="M100 18 L104 28 L114 30 L106 36 L108 46 L100 40 L92 46 L94 36 L86 30 L96 28 Z" fill="#F6D36B" stroke="#3B2A4A" strokeWidth="2" />
          <path d="M22 62 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 Z" fill="#F6D36B" />
          <path d="M178 76 l2.5 6 6 2.5 -6 2.5 -2.5 6 -2.5 -6 -6 -2.5 6 -2.5 Z" fill="#F6D36B" />
        </g>
      )}
    </svg>
  );
}
