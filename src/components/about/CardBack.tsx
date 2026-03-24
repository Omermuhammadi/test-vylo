"use client";

export default function CardBack() {
  return (
    <div className="w-full h-full bg-[#2A3AD4] rounded-xl border-2 border-white p-3 relative overflow-hidden">
      {/* Inner frame border */}
      <div className="absolute inset-3 rounded-lg border border-white/40" />

      <svg
        viewBox="0 0 240 360"
        className="w-full h-full"
        fill="none"
        stroke="white"
        strokeWidth="1.5"
      >
        {/* ═══ CENTER LOGO ═══ */}
        <circle cx="120" cy="180" r="36" strokeWidth="2" />
        <circle cx="120" cy="180" r="28" strokeWidth="1.5" />
        <circle cx="120" cy="180" r="22" fill="#2A3AD4" stroke="white" strokeWidth="1" />
        <text
          x="120"
          y="188"
          textAnchor="middle"
          fill="white"
          fontSize="26"
          fontWeight="bold"
          fontFamily="sans-serif"
          stroke="none"
        >
          V
        </text>

        {/* Radiating lines from center circle */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
          const rad = (angle * Math.PI) / 180;
          const x1 = 120 + Math.cos(rad) * 38;
          const y1 = 180 + Math.sin(rad) * 38;
          const x2 = 120 + Math.cos(rad) * 48;
          const y2 = 180 + Math.sin(rad) * 48;
          return (
            <line
              key={angle}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              strokeWidth="1"
              opacity="0.4"
            />
          );
        })}

        {/* ═══ DIAMOND AROUND CENTER ═══ */}
        <path d="M 120 125 L 175 180 L 120 235 L 65 180 Z" strokeWidth="1.5" />
        <path d="M 120 135 L 165 180 L 120 225 L 75 180 Z" strokeWidth="0.8" opacity="0.4" />

        {/* Chevron arrows pointing outward */}
        <path d="M 48 180 L 60 168 L 60 192 Z" fill="white" stroke="none" opacity="0.5" />
        <path d="M 192 180 L 180 168 L 180 192 Z" fill="white" stroke="none" opacity="0.5" />

        {/* ═══ TOP DECORATIVE SECTION ═══ */}
        {/* Central axis dashed line */}
        <line x1="120" y1="18" x2="120" y2="125" strokeDasharray="2 6" opacity="0.35" />

        {/* Top crown / bunting */}
        <path d="M 55 42 L 120 14 L 185 42" strokeWidth="1.2" />
        <path d="M 65 48 L 120 24 L 175 48" strokeWidth="0.8" opacity="0.5" />
        <path d="M 75 54 L 120 34 L 165 54" strokeWidth="0.5" opacity="0.3" />

        {/* Top circle ornament */}
        <circle cx="120" cy="65" r="8" strokeWidth="1" />
        <circle cx="120" cy="65" r="3.5" fill="white" stroke="none" opacity="0.8" />

        {/* Top mid decorative diamond */}
        <path d="M 120 80 L 130 92 L 120 104 L 110 92 Z" strokeWidth="1" opacity="0.6" />
        <circle cx="120" cy="92" r="2" fill="white" stroke="none" opacity="0.5" />

        {/* Top horizontal accents */}
        <line x1="28" y1="95" x2="68" y2="95" strokeWidth="1.5" opacity="0.5" />
        <line x1="172" y1="95" x2="212" y2="95" strokeWidth="1.5" opacity="0.5" />
        <circle cx="28" cy="95" r="2" fill="white" stroke="none" opacity="0.4" />
        <circle cx="212" cy="95" r="2" fill="white" stroke="none" opacity="0.4" />

        {/* Top starburst dots */}
        <circle cx="85" cy="68" r="2" fill="white" stroke="none" opacity="0.35" />
        <circle cx="155" cy="68" r="2" fill="white" stroke="none" opacity="0.35" />
        <circle cx="75" cy="82" r="1.5" fill="white" stroke="none" opacity="0.25" />
        <circle cx="165" cy="82" r="1.5" fill="white" stroke="none" opacity="0.25" />

        {/* ═══ BOTTOM DECORATIVE SECTION (mirrored) ═══ */}
        <line x1="120" y1="235" x2="120" y2="342" strokeDasharray="2 6" opacity="0.35" />

        {/* Bottom crown / bunting */}
        <path d="M 55 318 L 120 346 L 185 318" strokeWidth="1.2" />
        <path d="M 65 312 L 120 336 L 175 312" strokeWidth="0.8" opacity="0.5" />
        <path d="M 75 306 L 120 326 L 165 306" strokeWidth="0.5" opacity="0.3" />

        {/* Bottom circle ornament */}
        <circle cx="120" cy="295" r="8" strokeWidth="1" />
        <circle cx="120" cy="295" r="3.5" fill="white" stroke="none" opacity="0.8" />

        {/* Bottom mid decorative diamond */}
        <path d="M 120 280 L 130 268 L 120 256 L 110 268 Z" strokeWidth="1" opacity="0.6" />
        <circle cx="120" cy="268" r="2" fill="white" stroke="none" opacity="0.5" />

        {/* Bottom horizontal accents */}
        <line x1="28" y1="265" x2="68" y2="265" strokeWidth="1.5" opacity="0.5" />
        <line x1="172" y1="265" x2="212" y2="265" strokeWidth="1.5" opacity="0.5" />
        <circle cx="28" cy="265" r="2" fill="white" stroke="none" opacity="0.4" />
        <circle cx="212" cy="265" r="2" fill="white" stroke="none" opacity="0.4" />

        {/* Bottom starburst dots */}
        <circle cx="85" cy="292" r="2" fill="white" stroke="none" opacity="0.35" />
        <circle cx="155" cy="292" r="2" fill="white" stroke="none" opacity="0.35" />
        <circle cx="75" cy="278" r="1.5" fill="white" stroke="none" opacity="0.25" />
        <circle cx="165" cy="278" r="1.5" fill="white" stroke="none" opacity="0.25" />

        {/* ═══ SIDE ORNAMENTS ═══ */}
        {/* Side dots along vertical center */}
        <circle cx="38" cy="140" r="2.5" fill="white" stroke="none" opacity="0.4" />
        <circle cx="202" cy="140" r="2.5" fill="white" stroke="none" opacity="0.4" />
        <circle cx="38" cy="220" r="2.5" fill="white" stroke="none" opacity="0.4" />
        <circle cx="202" cy="220" r="2.5" fill="white" stroke="none" opacity="0.4" />

        {/* Side mini diamonds */}
        <path d="M 38 155 L 44 162 L 38 169 L 32 162 Z" strokeWidth="0.8" opacity="0.3" />
        <path d="M 202 155 L 208 162 L 202 169 L 196 162 Z" strokeWidth="0.8" opacity="0.3" />
        <path d="M 38 198 L 44 205 L 38 212 L 32 205 Z" strokeWidth="0.8" opacity="0.3" />
        <path d="M 202 198 L 208 205 L 202 212 L 196 205 Z" strokeWidth="0.8" opacity="0.3" />

        {/* ═══ CORNER ORNAMENTS ═══ */}
        <path d="M 18 18 L 48 18 L 18 48" strokeWidth="1" opacity="0.3" />
        <path d="M 22 22 L 42 22 L 22 42" strokeWidth="0.6" opacity="0.2" />
        <path d="M 222 18 L 192 18 L 222 48" strokeWidth="1" opacity="0.3" />
        <path d="M 218 22 L 198 22 L 218 42" strokeWidth="0.6" opacity="0.2" />
        <path d="M 18 342 L 48 342 L 18 312" strokeWidth="1" opacity="0.3" />
        <path d="M 22 338 L 42 338 L 22 318" strokeWidth="0.6" opacity="0.2" />
        <path d="M 222 342 L 192 342 L 222 312" strokeWidth="1" opacity="0.3" />
        <path d="M 218 338 L 198 338 L 218 318" strokeWidth="0.6" opacity="0.2" />

        {/* Corner dots */}
        <circle cx="18" cy="18" r="1.5" fill="white" stroke="none" opacity="0.3" />
        <circle cx="222" cy="18" r="1.5" fill="white" stroke="none" opacity="0.3" />
        <circle cx="18" cy="342" r="1.5" fill="white" stroke="none" opacity="0.3" />
        <circle cx="222" cy="342" r="1.5" fill="white" stroke="none" opacity="0.3" />
      </svg>
    </div>
  );
}
