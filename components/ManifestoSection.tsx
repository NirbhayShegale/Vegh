"use client";

import React, { useState } from "react";

export default function ManifestoSection() {
  const [activePillar, setActivePillar] = useState<number | null>(null);

  const pillars = [
    {
      word: "EXPLORE",
      sanskrit: "अन्वेषण",
      transcription: "Anveshana",
      tagline: "THE PHYSICAL OVERWORLD",
      desc: "Turn your urban landscape into an undiscovered open world. Landmarks become checkpoints; streets become uncharted corridors.",
    },
    {
      word: "COMPETE",
      sanskrit: "स्पर्धा",
      transcription: "Spardha",
      tagline: "REAL-TIME HEAD-TO-HEAD",
      desc: "Your next rival is on the same asphalt. GPS sprint duels, zone captures, and raw stamina encounters without virtual proxies.",
    },
    {
      word: "MOVE",
      sanskrit: "वेग",
      transcription: "Vega",
      tagline: "VELOCITY OVER VIRTUAL",
      desc: "True athletic momentum. The ancient science of speed brought directly into contemporary competitive gaming.",
    },
  ];

  return (
    <section className="relative min-h-screen w-full flex flex-col justify-center items-center px-6 md:px-16 py-32 bg-[#0B0F19] overflow-hidden">
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#00F0FF]/5 rounded-full blur-[140px] pointer-events-none" />

      {/* ACT IV: THE REAL-WORLD REVEAL */}
      <div className="relative z-10 max-w-4xl mx-auto text-center mb-28">
        <span className="font-mono text-xs tracking-[0.4em] text-[#00F0FF] uppercase mb-4 block">
          ACT IV // THE MANIFESTO
        </span>

        <h2 className="text-4xl sm:text-6xl md:text-7xl font-bold font-display tracking-tight text-[#F4F6F8] uppercase mb-8">
          VELOCITY OVER VIRTUAL.
        </h2>

        {/* Minimalist 4-line Staccato Ethos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto text-center my-10">
          {[
            { label: "01", text: "THE SPIRIT OF GAMING" },
            { label: "02", text: "THE ENERGY OF MOVEMENT" },
            { label: "03", text: "THE THRILL OF COMPETITION" },
            { label: "04", text: "A WORLD TO BE EXPLORED" },
          ].map((item, idx) => (
            <div
              key={idx}
              className="p-4 rounded-lg bg-[#05080E]/60 border border-white/5 hover:border-[#00F0FF]/30 transition-all duration-300"
            >
              <span className="font-mono text-[10px] text-[#00F0FF] tracking-widest block mb-2">
                // {item.label}
              </span>
              <p className="font-mono text-xs text-[#F4F6F8] tracking-wider uppercase font-semibold">
                {item.text}
              </p>
            </div>
          ))}
        </div>

        <p className="text-sm sm:text-base text-[#777777] max-w-lg mx-auto font-normal leading-relaxed mt-6">
          VEGH is bringing competition beyond the screen. The streets are not a
          backdrop—they are the arena.
        </p>
      </div>

      {/* ACT V: THE CLASSIFIED SECTION (EXPLORE. COMPETE. MOVE.) */}
      <div className="relative z-10 w-full max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <span className="font-mono text-[11px] tracking-[0.35em] text-[#777777] uppercase block mb-2">
            ACT V // CLASSIFIED DIRECTIVES
          </span>
          <p className="text-xs font-mono text-[#00F0FF]/80 tracking-widest uppercase">
            THREE CHAPTERS OF KINETIC ASCENT
          </p>
        </div>

        {/* Thin Kinetic Cyan Line */}
        <div className="relative w-full h-[1px] bg-white/10 mb-12 hidden md:block">
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#00F0FF] to-transparent animate-laser-sweep" />
        </div>

        {/* The Three Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((pillar, index) => {
            const isHovered = activePillar === index;
            return (
              <div
                key={pillar.word}
                onMouseEnter={() => setActivePillar(index)}
                onMouseLeave={() => setActivePillar(null)}
                className={`relative group p-8 rounded-2xl bg-[#05080E]/90 border transition-all duration-500 flex flex-col justify-between min-h-[320px] ${
                  isHovered
                    ? "border-[#00F0FF] shadow-[0_0_35px_rgba(0,240,255,0.15)] -translate-y-1.5"
                    : "border-white/10 hover:border-white/20"
                }`}
              >
                {/* Tactical Top Identifier */}
                <div className="flex items-center justify-between font-mono text-[11px] text-[#777777] mb-6">
                  <span className="text-[#00F0FF]">0{index + 1}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-[#F4F6F8] font-serif text-sm">
                      {pillar.sanskrit}
                    </span>
                    <span className="text-[10px] tracking-wider text-[#777777]">
                      [{pillar.transcription}]
                    </span>
                  </div>
                </div>

                {/* Main Word */}
                <div className="my-auto">
                  <h3 className="text-4xl sm:text-5xl font-black font-display tracking-tight text-[#F4F6F8] group-hover:text-[#00F0FF] transition-colors duration-300">
                    {pillar.word}.
                  </h3>
                  <p className="font-mono text-[10px] tracking-[0.25em] text-[#00F0FF] uppercase mt-2">
                    {pillar.tagline}
                  </p>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-[#777777] group-hover:text-[#F4F6F8]/80 transition-colors duration-300 leading-relaxed mt-6">
                  {pillar.desc}
                </p>

                {/* Bottom Corner Accent */}
                <div className="absolute bottom-2 right-2 w-2 h-2 border-r border-b border-[#00F0FF]/30 group-hover:border-[#00F0FF] transition-colors" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
