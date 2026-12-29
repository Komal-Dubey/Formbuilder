export function AuthArt() {
  return (
    <svg viewBox="0 0 360 260" className="w-full max-w-md" aria-hidden>
      <defs>
        <linearGradient id="board" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8b8cff" />
          <stop offset="1" stopColor="#3b2fd6" />
        </linearGradient>
        <linearGradient id="paper" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#d9dcff" />
        </linearGradient>
      </defs>

      <ellipse cx="170" cy="236" rx="110" ry="12" fill="#050824" opacity=".35" />

      <g transform="rotate(-9 170 140)">
        <rect x="88" y="42" width="160" height="190" rx="18" fill="url(#board)" />
        <rect x="100" y="58" width="136" height="162" rx="10" fill="url(#paper)" />
        <rect x="136" y="32" width="64" height="26" rx="9" fill="#23235c" />
        <circle cx="168" cy="34" r="9" fill="none" stroke="#23235c" strokeWidth="6" />
        {[82, 128, 174].map((y) => (
          <g key={y}>
            <rect x="114" y={y} width="26" height="26" rx="7" fill="#5b55f0" />
            <path
              d={`M120 ${y + 13}l5 5 9-10`}
              fill="none"
              stroke="#fff"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect x="152" y={y + 4} width="68" height="6" rx="3" fill="#8f92e8" />
            <rect x="152" y={y + 16} width="44" height="6" rx="3" fill="#bdc0f5" />
          </g>
        ))}
      </g>

      <path d="M262 70l70-36-26 74-16-26z" fill="#f4f5ff" />
      <path d="M290 82l42-48-52 40z" fill="#b4b8f7" />
      <path
        d="M286 104c-6 26-22 40-44 46"
        fill="none"
        stroke="#9ea5ff"
        strokeWidth="2"
        strokeDasharray="5 7"
        strokeLinecap="round"
      />
      <path d="M58 88l4 12 12 4-12 4-4 12-4-12-12-4 12-4z" fill="#ffc069" />
      <path d="M306 160l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" fill="#ffc069" />
    </svg>
  );
}
