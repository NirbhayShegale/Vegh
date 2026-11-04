"use client";

import React, { useEffect } from "react";

export default function Footer() {
  // Easter egg: Console transmission
  useEffect(() => {
    console.log(
      `%c
   /\\
  /  \\    VEGH // BE VAGUE
 / /\\ \\   VELOCITY OVER VIRTUAL
/_/  \\_\\  SIGNAL DETECTED: 28.6139°N
`,
      "color: #00F0FF; font-family: monospace; font-size: 11px; font-weight: bold;"
    );
    console.log(
      "%c[TRANSMISSION]: You found the signal. Not everything is visible. The arena is closer than you think.",
      "color: #777777; font-family: monospace; font-size: 10px;"
    );
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full bg-[#05080E] border-t border-white/5 py-16 px-6 md:px-12 text-[#777777] font-mono text-xs">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Left: Small Emblem and Brand Lockup */}
        <div className="flex items-center gap-4 cursor-pointer" onClick={scrollToTop}>
          <div className="w-8 h-8 rounded-lg bg-[#0B0F19] border border-[#00F0FF]/30 p-1 flex items-center justify-center">
            <svg viewBox="0 0 1024 1024" className="w-full h-full">
              <path
                fill="#FFFFFF"
                fillRule="evenodd"
                d="M 511.9 43.6 C 515.7 47.9, 579.9 144.6, 587.9 193.6 C 637.9 250.6, 768.9 446.6, 751.9 426.6 C 646.9 540.6, 584.9 707.6, 512.9 977.6 C 440.9 824.6, 375.9 487.6, 255.9 429.6 C 351.9 242.6, 442.9 147.6, 511.9 43.6 Z"
              />
              <circle cx="512" cy="512" r="90" fill="#00F0FF" />
            </svg>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[#F4F6F8] font-bold tracking-[0.25em]">VEGH</span>
              <span className="text-white/20">|</span>
              <span className="text-[#00F0FF] tracking-widest text-[10px]">BE VAGUE</span>
            </div>
            <p className="text-[10px] text-[#777777] tracking-wider uppercase mt-0.5">
              ROOT: वेग [VEGA] • SPEED & IMPETUS
            </p>
          </div>
        </div>

        {/* Center: Movement Statement */}
        <div className="text-center">
          <p className="text-[11px] text-[#F4F6F8]/80 tracking-[0.2em] uppercase font-medium">
            THE NEXT MOVEMENT BEGINS SOON.
          </p>
          <p className="text-[10px] text-[#777777] tracking-widest mt-1">
            VELOCITY OVER VIRTUAL © 2026 VEGH
          </p>
        </div>

        {/* Right: Direct Connected Channels */}
        <div className="flex items-center gap-6">
          <a
            href="https://instagram.com/vegh.life"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-[#00F0FF] transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF]/60" />
            <span>INSTAGRAM: @vegh.life</span>
          </a>

          <a
            href="mailto:vegh.life@gmail.com"
            className="flex items-center gap-1.5 hover:text-[#00F0FF] transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
            <span>DISPATCH</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
