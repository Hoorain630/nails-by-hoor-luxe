/**
 * Layered SVG nail-polish bottle — the "main character".
 * Each animatable layer carries a class hook for the GSAP scroll timeline:
 * .bottle-cap, .bottle-glow, .bottle-sparkles .spark, .neck-liquid
 */
export default function Bottle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 470"
      className={className}
      role="img"
      aria-label="Nails by Hoor blush pink nail polish bottle"
    >
      <defs>
        <linearGradient id="capGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#a5626c" />
          <stop offset="28%" stopColor="#e5ac9f" />
          <stop offset="50%" stopColor="#f9dccf" />
          <stop offset="72%" stopColor="#d8988b" />
          <stop offset="100%" stopColor="#9d5a64" />
        </linearGradient>
        <linearGradient id="glassGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="18%" stopColor="#fdeeea" stopOpacity="0.65" />
          <stop offset="55%" stopColor="#fbe3dd" stopOpacity="0.5" />
          <stop offset="88%" stopColor="#f3cfc6" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id="liquidGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f6cfc7" />
          <stop offset="55%" stopColor="#eeaea3" />
          <stop offset="100%" stopColor="#dd9186" />
        </linearGradient>
        <linearGradient id="neckLiquidGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f8d5cc" />
          <stop offset="100%" stopColor="#eba99d" />
        </linearGradient>
        <radialGradient id="glowGrad">
          <stop offset="0%" stopColor="#fff3ec" stopOpacity="0.95" />
          <stop offset="60%" stopColor="#f8cfc0" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#f8cfc0" stopOpacity="0" />
        </radialGradient>
        <clipPath id="bodyClip">
          <path d="M62 200 Q62 186 78 184 L162 184 Q178 186 178 200 L178 396 Q178 424 150 424 L90 424 Q62 424 62 396 Z" />
        </clipPath>
      </defs>

      {/* floor shadow */}
      <ellipse cx="120" cy="442" rx="72" ry="12" fill="#a6785c" opacity="0.16" />

      {/* glass body */}
      <path
        d="M62 200 Q62 186 78 184 L162 184 Q178 186 178 200 L178 396 Q178 424 150 424 L90 424 Q62 424 62 396 Z"
        fill="url(#glassGrad)"
        stroke="#e9c4ba"
        strokeWidth="1.5"
      />

      {/* polish inside body */}
      <g clipPath="url(#bodyClip)">
        <rect className="body-liquid" x="58" y="252" width="124" height="176" fill="url(#liquidGrad)" />
        <path
          className="body-liquid-wave"
          d="M58 252 Q90 244 120 252 T182 252 L182 260 L58 260 Z"
          fill="#f6cfc7"
          opacity="0.85"
        />
        {/* inner glow when opened */}
        <ellipse className="bottle-glow" cx="120" cy="230" rx="46" ry="30" fill="url(#glowGrad)" opacity="0" />
      </g>

      {/* glass reflections */}
      <rect x="72" y="196" width="10" height="216" rx="5" fill="#ffffff" opacity="0.55" />
      <rect x="88" y="204" width="4" height="200" rx="2" fill="#ffffff" opacity="0.35" />
      <rect x="162" y="204" width="5" height="200" rx="2.5" fill="#ffffff" opacity="0.3" />

      {/* label */}
      <text
        x="120"
        y="320"
        textAnchor="middle"
        fontFamily="var(--font-cormorant), 'Cormorant Garamond', serif"
        fontSize="21"
        letterSpacing="4"
        fill="#2e2624"
      >
        NAILS
      </text>
      <text
        x="120"
        y="342"
        textAnchor="middle"
        fontFamily="var(--font-cormorant), 'Cormorant Garamond', serif"
        fontSize="14"
        letterSpacing="3.4"
        fill="#2e2624"
      >
        BY HOOR
      </text>
      <line x1="96" y1="352" x2="144" y2="352" stroke="#c08577" strokeWidth="0.8" />

      {/* polish rising through the neck (grows upward on scroll) */}
      <rect className="neck-liquid" x="104" y="184" width="32" height="0" rx="4" fill="url(#neckLiquidGrad)" />

      {/* neck + threads */}
      <rect x="100" y="130" width="40" height="56" fill="url(#glassGrad)" stroke="#e9c4ba" strokeWidth="1" />
      <rect x="100" y="138" width="40" height="3" rx="1.5" fill="#e9c4ba" opacity="0.7" />
      <rect x="100" y="146" width="40" height="3" rx="1.5" fill="#e9c4ba" opacity="0.7" />

      {/* metallic cap (twists + lifts on scroll) */}
      <g className="bottle-cap">
        <rect x="92" y="26" width="56" height="108" rx="13" fill="url(#capGrad)" />
        <ellipse cx="120" cy="28" rx="28" ry="6" fill="#f3c9b8" />
        <rect x="101" y="34" width="5" height="92" rx="2.5" fill="#ffffff" opacity="0.5" />
        <rect x="132" y="36" width="3" height="88" rx="1.5" fill="#ffffff" opacity="0.28" />
      </g>

      {/* sparkles that emerge when the cap opens */}
      <g className="bottle-sparkles" fill="#f7d5c8">
        {[
          [78, 120, 1],
          [166, 104, 1.3],
          [148, 66, 0.9],
          [92, 74, 0.8],
          [178, 150, 0.7],
          [62, 158, 0.9],
        ].map(([x, y, s], i) => (
          <path
            key={i}
            className="spark"
            opacity="0"
            transform={`translate(${x} ${y}) scale(${s})`}
            d="M0 -7 L1.8 -1.8 L7 0 L1.8 1.8 L0 7 L-1.8 1.8 L-7 0 L-1.8 -1.8 Z"
          />
        ))}
      </g>
    </svg>
  );
}
