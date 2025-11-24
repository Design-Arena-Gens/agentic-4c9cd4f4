"use client";

import React, { forwardRef } from 'react';

export type DesignId = 'sentinel-dawn' | 'mountain-patrol' | 'tricolor-waves';

export const allDesigns: { id: DesignId; title: string; description: string }[] = [
  {
    id: 'sentinel-dawn',
    title: 'Sentinel at Dawn',
    description: 'A lone sentinel with the tricolor rising behind, cast in shadow.'
  },
  {
    id: 'mountain-patrol',
    title: 'Mountain Patrol',
    description: 'High-altitude silhouettes with a helicopter over rugged terrain.'
  },
  {
    id: 'tricolor-waves',
    title: 'Tricolor Waves',
    description: 'Abstract saffron, white, and green waves with a faint chakra.'
  }
];

export const DesignSVG = forwardRef<SVGSVGElement, { id: DesignId; width?: number; height?: number; className?: string }>(
  ({ id, width = 800, height = 500, className }, ref) => {
    switch (id) {
      case 'sentinel-dawn':
        return (
          <svg ref={ref} xmlns="http://www.w3.org/2000/svg" width={width} height={height} viewBox="0 0 800 500" className={className}>
            <defs>
              <radialGradient id="sun" cx="60%" cy="20%" r="60%">
                <stop offset="0%" stopColor="#FF9933" stopOpacity="0.65" />
                <stop offset="60%" stopColor="#FF9933" stopOpacity="0.15" />
                <stop offset="100%" stopColor="#000" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="groundGrad" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#0e131a" />
                <stop offset="100%" stopColor="#070b10" />
              </linearGradient>
              <filter id="softShadow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur in="SourceAlpha" stdDeviation="6" result="blur" />
                <feOffset dx="0" dy="2" />
                <feComponentTransfer>
                  <feFuncA type="linear" slope="0.5" />
                </feComponentTransfer>
                <feMerge>
                  <feMergeNode />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <rect width="800" height="500" fill="#0b0f14" />
            <rect width="800" height="500" fill="url(#sun)" />

            {/* distant hills */}
            <g fill="#0c1220">
              <path d="M0 340 C140 300, 220 320, 360 300 C480 285, 560 305, 800 270 L800 500 L0 500 Z" opacity="0.35" />
              <path d="M0 360 C160 320, 260 340, 380 330 C520 315, 600 335, 800 300 L800 500 L0 500 Z" opacity="0.45" />
            </g>

            {/* ground */}
            <rect y="380" width="800" height="120" fill="url(#groundGrad)" />

            {/* tricolor beam */}
            <g opacity="0.35">
              <rect x="100" y="100" width="420" height="10" fill="#FF9933" transform="rotate(-12 100 100)" />
              <rect x="100" y="120" width="420" height="10" fill="#e6edf3" transform="rotate(-12 100 120)" />
              <rect x="100" y="140" width="420" height="10" fill="#138808" transform="rotate(-12 100 140)" />
            </g>

            {/* soldier silhouette */}
            <g fill="#04070b" filter="url(#softShadow)">
              {/* boots and legs */}
              <path d="M420 360 l18 0 l6 20 l-40 0 Z" />
              <path d="M450 360 l18 0 l6 20 l-40 0 Z" />
              <rect x="430" y="300" width="20" height="70" rx="6" />
              <rect x="455" y="280" width="20" height="90" rx="6" />

              {/* torso */}
              <rect x="430" y="230" width="55" height="60" rx="10" />

              {/* head with helmet */}
              <circle cx="458" cy="215" r="18" />
              <rect x="440" y="200" width="36" height="10" rx="4" />

              {/* rifle */}
              <rect x="460" y="250" width="100" height="6" rx="2" transform="rotate(-10 460 250)" />
              <rect x="450" y="246" width="22" height="10" rx="2" transform="rotate(-10 450 246)" />

              {/* arms */}
              <rect x="430" y="245" width="30" height="12" rx="6" />
              <rect x="455" y="245" width="30" height="12" rx="6" transform="rotate(-15 455 245)" />
            </g>

            {/* shadow stretch */}
            <path d="M470 360 C520 370, 600 410, 800 460 L800 500 L400 500 Z" fill="#020305" opacity="0.6" />
          </svg>
        );

      case 'mountain-patrol':
        return (
          <svg ref={ref} xmlns="http://www.w3.org/2000/svg" width={width} height={height} viewBox="0 0 800 500" className={className}>
            <defs>
              <linearGradient id="sky" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#0a1220" />
                <stop offset="100%" stopColor="#070b10" />
              </linearGradient>
              <radialGradient id="glow" cx="80%" cy="10%" r="65%">
                <stop offset="0%" stopColor="#138808" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#000" stopOpacity="0" />
              </radialGradient>
              <filter id="blur1"><feGaussianBlur stdDeviation="2" /></filter>
            </defs>
            <rect width="800" height="500" fill="url(#sky)" />
            <rect width="800" height="500" fill="url(#glow)" />

            {/* mountains */}
            <g fill="#0c1726">
              <polygon points="0,420 120,300 260,420" />
              <polygon points="160,420 340,250 520,420" />
              <polygon points="400,420 560,280 800,420" />
            </g>
            <g fill="#0e1b2d">
              <polygon points="-20,460 120,340 260,460" />
              <polygon points="140,460 320,300 520,460" />
              <polygon points="420,460 600,320 820,460" />
            </g>

            {/* helicopter silhouette */}
            <g fill="#060a0e">
              <rect x="520" y="130" width="90" height="24" rx="8" />
              <rect x="540" y="120" width="50" height="10" rx="4" />
              <rect x="562" y="118" width="6" height="6" rx="3" />
              <rect x="610" y="138" width="12" height="34" rx="3" />
              <rect x="536" y="152" width="20" height="6" rx="3" />
              {/* rotor */}
              <rect x="505" y="116" width="130" height="4" rx="2" filter="url(#blur1)" />
            </g>

            {/* patrol silhouettes */}
            <g fill="#05080c">
              <rect x="120" y="360" width="14" height="40" rx="3" />
              <rect x="112" y="398" width="30" height="10" />
              <circle cx="127" cy="350" r="8" />
              <rect x="134" y="360" width="26" height="6" rx="2" />

              <rect x="180" y="355" width="14" height="45" rx="3" />
              <rect x="170" y="398" width="32" height="12" />
              <circle cx="187" cy="344" r="9" />
              <rect x="194" y="360" width="26" height="6" rx="2" />

              <rect x="240" y="362" width="14" height="38" rx="3" />
              <rect x="230" y="398" width="32" height="8" />
              <circle cx="247" cy="352" r="8" />
              <rect x="254" y="360" width="26" height="6" rx="2" />
            </g>

            {/* fog layer */}
            <rect y="420" width="800" height="80" fill="#0b0f14" opacity="0.7" />
          </svg>
        );

      case 'tricolor-waves':
        return (
          <svg ref={ref} xmlns="http://www.w3.org/2000/svg" width={width} height={height} viewBox="0 0 800 500" className={className}>
            <defs>
              <linearGradient id="bgGrad" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#0b0f14" />
                <stop offset="100%" stopColor="#080c11" />
              </linearGradient>
              <filter id="softGlow">
                <feGaussianBlur stdDeviation="8" />
              </filter>
            </defs>
            <rect width="800" height="500" fill="url(#bgGrad)" />

            {/* waves */}
            <path d="M0 220 C120 260, 240 180, 360 220 C480 260, 600 200, 800 230 L800 0 L0 0 Z" fill="#FF9933" opacity="0.25" />
            <path d="M0 260 C120 300, 240 220, 360 260 C480 300, 600 240, 800 270 L800 0 L0 0 Z" fill="#ffffff" opacity="0.12" />
            <path d="M0 300 C120 340, 240 260, 360 300 C480 340, 600 280, 800 310 L800 0 L0 0 Z" fill="#138808" opacity="0.22" />

            {/* chakra */}
            <g transform="translate(620, 120)" opacity="0.25">
              <circle r="48" fill="none" stroke="#0a3d91" strokeWidth="2" />
              <circle r="2" fill="#0a3d91" />
              {Array.from({ length: 24 }).map((_, i) => (
                <line key={i} x1="0" y1="0" x2={Math.cos((i * Math.PI) / 12) * 46} y2={Math.sin((i * Math.PI) / 12) * 46} stroke="#0a3d91" strokeWidth="1.5" />
              ))}
            </g>

            {/* ground shadow */}
            <ellipse cx="400" cy="460" rx="300" ry="30" fill="#000" opacity="0.3" filter="url(#softGlow)" />
          </svg>
        );

      default:
        return null;
    }
  }
);
DesignSVG.displayName = 'DesignSVG';
