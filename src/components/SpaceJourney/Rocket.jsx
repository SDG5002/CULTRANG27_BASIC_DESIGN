import { forwardRef } from 'react';

/** Futuristic rocket, drawn nose-up. Its position/rotation is set by the journey. */
const Rocket = forwardRef(function Rocket(_, ref) {
  return (
    <div ref={ref} className="sj-rocket" aria-hidden="true">
      <svg viewBox="0 0 60 130" className="sj-rocket-svg">
        <defs>
          <linearGradient id="sj-hull" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#f4f6ff" />
            <stop offset="0.45" stopColor="#c9d0ec" />
            <stop offset="0.75" stopColor="#6f78a8" />
            <stop offset="1" stopColor="#2b2f55" />
          </linearGradient>
          <linearGradient id="sj-fin" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#9b6bff" />
            <stop offset="1" stopColor="#3b1f8f" />
          </linearGradient>
          <radialGradient id="sj-window" cx="0.38" cy="0.35" r="0.7">
            <stop offset="0" stopColor="#e6fdff" />
            <stop offset="0.35" stopColor="#5ce1ff" />
            <stop offset="1" stopColor="#0b3d7a" />
          </radialGradient>
          <linearGradient id="sj-flame-outer" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#bff6ff" stopOpacity="0.95" />
            <stop offset="0.35" stopColor="#4cc9ff" stopOpacity="0.75" />
            <stop offset="0.75" stopColor="#8a5cff" stopOpacity="0.35" />
            <stop offset="1" stopColor="#8a5cff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="sj-flame-core" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.6" stopColor="#c8f7ff" stopOpacity="0.8" />
            <stop offset="1" stopColor="#c8f7ff" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* engine flame (scaled by thrust) */}
        <g className="sj-flame">
          <path d="M21 112 Q30 178 39 112 Z" fill="url(#sj-flame-outer)" />
          <path d="M25 112 Q30 150 35 112 Z" fill="url(#sj-flame-core)" />
        </g>

        {/* fins */}
        <path d="M17 74 C9 84 4 96 4 110 L18 102 Z" fill="url(#sj-fin)" />
        <path d="M43 74 C51 84 56 96 56 110 L42 102 Z" fill="url(#sj-fin)" />
        <path d="M28.5 86 L31.5 86 L31.5 112 L28.5 112 Z" fill="#5a3fd0" />

        {/* hull */}
        <path d="M30 3 C45 20 47 52 44 86 L41.5 106 L18.5 106 L16 86 C13 52 15 20 30 3 Z" fill="url(#sj-hull)" />
        <path d="M30 3 C24 12 20 26 19 40 L22 40 C23 26 26 14 30 3 Z" fill="#ffffff" opacity="0.55" />
        {/* nose cap + bands */}
        <path d="M30 3 C36 9 39.5 15 41.2 22 L18.8 22 C20.5 15 24 9 30 3 Z" fill="#8a5cff" opacity="0.9" />
        <rect x="16.4" y="64" width="27.2" height="2.2" rx="1" fill="#5ce1ff" opacity="0.9" />
        <rect x="16.8" y="70" width="26.4" height="1" rx="0.5" fill="#5ce1ff" opacity="0.5" />

        {/* window */}
        <circle cx="30" cy="42" r="8.2" fill="#1b1f40" />
        <circle cx="30" cy="42" r="6.4" fill="url(#sj-window)" />
        <circle cx="27.6" cy="39.6" r="1.6" fill="#ffffff" opacity="0.85" />

        {/* nozzle */}
        <path d="M20 106 L40 106 L37.5 114 L22.5 114 Z" fill="#2a2d4d" />
        <path d="M22.5 113 L37.5 113 L37 114.5 L23 114.5 Z" fill="#7fe6ff" />
      </svg>
    </div>
  );
});

export default Rocket;
