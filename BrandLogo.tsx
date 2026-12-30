import React from 'react';

// --- Official IT Outcomes Company Logo ---
export const BrandLogo = ({ 
  className = "w-7 h-7 text-[#ff3b4e]",
  showWordmark = false,
  glow = true
}: { 
  className?: string;
  showWordmark?: boolean;
  glow?: boolean;
}) => {
  if (showWordmark) {
    return (
      <div className="inline-flex flex-col items-center select-none group">
        <svg 
          viewBox="0 0 350 320" 
          className={className} 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          style={glow ? { filter: 'drop-shadow(0 0 10px rgba(255, 59, 78, 0.4))' } : undefined}
        >
          {/* Central Upward Hero Arrow with Slanted Base */}
          <path 
            d="M 175 22 L 232 94 H 200 V 176 L 150 214 V 94 H 118 Z" 
            fill="currentColor" 
          />
          {/* Top-Left Process Node */}
          <rect 
            x="44" 
            y="106" 
            width="52" 
            height="52" 
            rx="8" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="11" 
            strokeLinejoin="round" 
          />
          {/* Top-Left Feeder Arrow */}
          <line 
            x1="96" 
            y1="132" 
            x2="132" 
            y2="132" 
            stroke="currentColor" 
            strokeWidth="11" 
            strokeLinecap="round" 
          />
          <polygon 
            points="126,118 148,132 126,146" 
            fill="currentColor" 
          />
          {/* Bottom-Left Origin Node */}
          <rect 
            x="44" 
            y="236" 
            width="52" 
            height="52" 
            rx="8" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="11" 
            strokeLinejoin="round" 
          />
          {/* Right Outcome Node */}
          <rect 
            x="232" 
            y="164" 
            width="52" 
            height="52" 
            rx="8" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="11" 
            strokeLinejoin="round" 
          />
          {/* Interconnect Bus Trunk */}
          <path 
            d="M 96 262 H 247 A 11 11 0 0 0 258 251 V 216" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="11" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
          />
          {/* Vertical Bus Tap into Arrow Base */}
          <line 
            x1="175" 
            y1="262" 
            x2="175" 
            y2="224" 
            stroke="currentColor" 
            strokeWidth="11" 
            strokeLinecap="round" 
          />
          {/* Inline Flow Chevron */}
          <polygon 
            points="203,250 225,262 203,274" 
            fill="currentColor" 
          />
        </svg>
        <div className="mt-1 text-center font-black tracking-wider text-xs uppercase font-sans">
          <span className="text-[#ff3b4e]">IT </span>
          <span className="text-white">OUTCOMES</span>
        </div>
      </div>
    );
  }

  return (
    <svg 
      viewBox="0 0 350 320" 
      className={className} 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      style={glow ? { filter: 'drop-shadow(0 0 8px rgba(255, 59, 78, 0.45))' } : undefined}
    >
      {/* Central Upward Hero Arrow with Slanted Base */}
      <path 
        d="M 175 22 L 232 94 H 200 V 176 L 150 214 V 94 H 118 Z" 
        fill="currentColor" 
      />
      {/* Top-Left Process Node */}
      <rect 
        x="44" 
        y="106" 
        width="52" 
        height="52" 
        rx="8" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="11" 
        strokeLinejoin="round" 
      />
      {/* Top-Left Feeder Arrow */}
      <line 
        x1="96" 
        y1="132" 
        x2="132" 
        y2="132" 
        stroke="currentColor" 
        strokeWidth="11" 
        strokeLinecap="round" 
      />
      <polygon 
        points="126,118 148,132 126,146" 
        fill="currentColor" 
      />
      {/* Bottom-Left Origin Node */}
      <rect 
        x="44" 
        y="236" 
        width="52" 
        height="52" 
        rx="8" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="11" 
        strokeLinejoin="round" 
      />
      {/* Right Outcome Node */}
      <rect 
        x="232" 
        y="164" 
        width="52" 
        height="52" 
        rx="8" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="11" 
        strokeLinejoin="round" 
      />
      {/* Interconnect Bus Trunk */}
      <path 
        d="M 96 262 H 247 A 11 11 0 0 0 258 251 V 216" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="11" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />
      {/* Vertical Bus Tap into Arrow Base */}
      <line 
        x1="175" 
        y1="262" 
        x2="175" 
        y2="224" 
        stroke="currentColor" 
        strokeWidth="11" 
        strokeLinecap="round" 
      />
      {/* Inline Flow Chevron */}
      <polygon 
        points="203,250 225,262 203,274" 
        fill="currentColor" 
      />
    </svg>
  );
};
