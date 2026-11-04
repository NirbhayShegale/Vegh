"use client";

import React, { useEffect, useRef, useState } from "react";

export default function MysterySection() {
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.25 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="mystery"
      ref={sectionRef}
      className="relative min-h-[90vh] w-full flex flex-col justify-center items-center px-6 md:px-16 py-28 bg-[#05080E] overflow-hidden border-t border-white/5"
    >
      {/* Subtle GPS / Vector Contour Grid Background */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <svg
          className="w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
          width="100%"
          height="100%"
        >
          <defs>
            <pattern
              id="mystery-grid"
              width="60"
              height="60"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="30" cy="30" r="0.8" fill="#00F0FF" />
              <path
                d="M 60 0 L 0 0 0 60"
                fill="none"
                stroke="rgba(255,255,255,0.03)"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#mystery-grid)" />
        </svg>
      </div>

      {/* Floating Tactical Coordinate Markers */}
      <div className="absolute top-12 left-8 md:left-16 font-mono text-[10px] text-[#777777] tracking-[0.25em] uppercase">
        <p className="text-[#00F0FF]/60">// SECTOR: 0X-PHYSICAL</p>
        <p>ELEVATION: AMBIENT</p>
      </div>

      <div className="absolute bottom-12 right-8 md:right-16 font-mono text-[10px] text-[#777777] tracking-[0.25em] uppercase text-right">
        <p>FREQUENCY: 432 MHZ</p>
        <p className="text-[#00F0FF]/60">// TRANSMISSION ENCRYPTED</p>
      </div>

      {/* Narrative Typography Center */}
      <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
        {/* Subtle Devanagari / Ancient Imprint Accent */}
        <span className="font-mono text-xs tracking-[0.4em] text-[#00F0FF] uppercase mb-6 opacity-75">
          CHAPTER 01 // DISCOVERY
        </span>

        <h2 className="text-3xl sm:text-5xl md:text-7xl font-bold font-display uppercase tracking-tight text-[#777777] transition-all duration-1000 transform">
          <span className="block text-white/90 mb-3">YOU KNOW THE GAME.</span>
          <span
            className={`block text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] via-[#F4F6F8] to-[#00F0FF] transition-all duration-1000 delay-300 ${
              inView
                ? "opacity-100 translate-y-0"
                : "opacity-20 translate-y-4"
            }`}
          >
            YOU DON’T KNOW THE ARENA.
          </span>
        </h2>

        {/* Narrative Divider Beam */}
        <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#00F0FF] to-transparent my-10" />

        {/* Supporting Copy */}
        <div className="space-y-4 max-w-xl text-center">
          <p className="text-base sm:text-lg md:text-xl text-[#F4F6F8]/80 font-normal leading-relaxed">
            The next competition won’t stay behind a glowing glass screen.
          </p>
          <p className="font-mono text-sm sm:text-base text-[#00F0FF] tracking-widest uppercase">
            It is already out there. In every corridor, every street, every sprint.
          </p>
          <p className="text-xs sm:text-sm text-[#777777] tracking-wider uppercase font-mono pt-4">
            NO SIMULATION. NO RESPAWN. PURE VELOCITY.
          </p>
        </div>
      </div>
    </section>
  );
}
