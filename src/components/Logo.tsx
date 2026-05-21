/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface LogoProps {
  className?: string;
  iconOnly?: boolean;
}

export default function Logo({ className = '', iconOnly = false }: LogoProps) {
  return (
    <div className={`flex items-center gap-3 select-none ${className}`} id="albandar-logo">
      {/* Golden Crest Shield and Scales SVG */}
      <div className="relative flex items-center justify-center w-12 h-12 transition-transform duration-300 hover:scale-105" id="logo-crest">
        {/* Shield background */}
        <svg
          viewBox="0 0 100 100"
          className="absolute inset-0 w-full h-full text-brand-gold fill-none stroke-current"
          style={{ strokeWidth: 1.5 }}
        >
          {/* Elegant geometric shield/crest */}
          <path d="M 50,5 C 75,5 95,20 95,50 C 95,75 75,92 50,95 C 25,92 5,75 5,50 C 5,20 25,5 50,5 Z" />
          <path d="M 50,8 C 72,8 90,22 90,50 C 90,72 72,88 50,91 C 28,91 10,72 10,50 C 10,22 28,8 50,8 Z" className="opacity-40" style={{ strokeWidth: 1.2 }} />
        </svg>

        {/* Scales of justice built in SVG with beautiful detail */}
        <svg
          viewBox="0 0 64 64"
          className="w-7 h-7 text-brand-gold z-10"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Main pillar */}
          <line x1="32" y1="12" x2="32" y2="52" />
          {/* Pedestal */}
          <path d="M20 52h24M24 48h16" strokeWidth="2" />
          {/* Balance beam */}
          <line x1="12" y1="20" x2="52" y2="20" />
          {/* Top circle crown */}
          <circle cx="32" cy="11" r="2" fill="currentColor" />
          
          {/* Left scale */}
          <line x1="12" y1="20" x2="6" y2="34" strokeWidth="1.5" />
          <line x1="12" y1="20" x2="18" y2="34" strokeWidth="1.5" />
          <path d="M4 34c0 3 4 3 8 3s8 0 8-3H4" fill="currentColor" fillOpacity="0.1" />

          {/* Right scale */}
          <line x1="52" y1="20" x2="46" y2="34" strokeWidth="1.5" />
          <line x1="52" y1="20" x2="58" y2="34" strokeWidth="1.5" />
          <path d="M44 34c0 3 4 3 8 3s8 0 8-3H44" fill="currentColor" fillOpacity="0.1" />
        </svg>
      </div>

      {!iconOnly && (
        <div className="flex flex-col text-right justify-center font-sans tracking-wide" id="logo-text">
          <span className="text-lg font-extrabold leading-tight tracking-wide text-white font-display">
            البندر <span className="text-brand-gold font-normal">للمحاماة</span>
          </span>
          <span className="text-xs font-semibold tracking-[0.03em] text-[#9ca3af] leading-none uppercase">
            والاستشارات القانونية
          </span>
          <span className="text-[9px] font-medium tracking-[0.18em] text-brand-gold leading-none mt-1 uppercase opacity-90 block">
            AL BANDAR LAW FIRM
          </span>
        </div>
      )}
    </div>
  );
}
