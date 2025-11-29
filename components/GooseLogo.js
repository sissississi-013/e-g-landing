export default function GooseLogo({ className = "w-12 h-12" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Egg shape body */}
      <ellipse
        cx="50"
        cy="55"
        rx="30"
        ry="38"
        fill="url(#eggGradient)"
      />

      {/* Goose neck */}
      <path
        d="M35 35 Q25 20 30 10 Q35 5 42 8 Q48 12 45 20 Q42 28 38 35"
        fill="#f97316"
        stroke="#ea580c"
        strokeWidth="1"
      />

      {/* Goose head */}
      <circle cx="36" cy="10" r="8" fill="#f97316" />

      {/* Beak */}
      <path
        d="M28 10 L22 8 L22 12 Z"
        fill="#fbbf24"
      />

      {/* Eye */}
      <circle cx="34" cy="8" r="2" fill="#1a1a1a" />
      <circle cx="34.5" cy="7.5" r="0.5" fill="white" />

      {/* Wing detail */}
      <path
        d="M55 45 Q70 50 65 65 Q60 70 50 65"
        fill="none"
        stroke="#ea580c"
        strokeWidth="2"
        strokeLinecap="round"
      />

      <defs>
        <linearGradient id="eggGradient" x1="20" y1="20" x2="80" y2="90">
          <stop offset="0%" stopColor="#fdba74" />
          <stop offset="50%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#ea580c" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export function EggIcon({ className = "w-8 h-8" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <ellipse
        cx="20"
        cy="28"
        rx="16"
        ry="20"
        fill="url(#smallEggGradient)"
      />
      <ellipse
        cx="15"
        cy="20"
        rx="4"
        ry="6"
        fill="rgba(255,255,255,0.2)"
      />
      <defs>
        <linearGradient id="smallEggGradient" x1="4" y1="8" x2="36" y2="48">
          <stop offset="0%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#f97316" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export function GooseHead({ className = "w-10 h-10" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 50 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Head */}
      <circle cx="30" cy="25" r="15" fill="#f97316" />

      {/* Beak */}
      <path
        d="M15 25 L5 22 L5 28 Z"
        fill="#fbbf24"
      />

      {/* Eye */}
      <circle cx="32" cy="22" r="4" fill="#1a1a1a" />
      <circle cx="33" cy="21" r="1.5" fill="white" />

      {/* Cheek */}
      <circle cx="25" cy="28" r="3" fill="#fdba74" opacity="0.5" />
    </svg>
  )
}
