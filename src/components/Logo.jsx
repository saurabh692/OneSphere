// A gradient sphere with a ring orbiting around it (ring passes behind, then in front).
export default function Logo() {
  return (
    <div className="logo">
      <svg viewBox="-24 -24 48 48" aria-hidden="true">
        <defs>
          <linearGradient id="logo-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#a78bfa" />
            <stop offset="1" stopColor="#22d3ee" />
          </linearGradient>
        </defs>
        <g transform="rotate(-25)">
          <ellipse rx="21" ry="7.5" fill="none" stroke="#7c5cff" strokeWidth="2.4" />
          <circle r="13" fill="url(#logo-grad)" />
          <path d="M-21 0 A21 7.5 0 0 0 21 0" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      </svg>
      <span>OneSphere</span>
    </div>
  )
}
