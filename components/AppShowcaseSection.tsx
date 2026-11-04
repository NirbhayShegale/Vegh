"use client";

import React from "react";
import PhoneElement from "./PhoneElement";

export default function AppShowcaseSection() {
  return (
    <section
      id="app-showcase"
      className="relative min-h-screen w-full flex flex-col justify-center items-center bg-black text-white px-6 sm:px-10 md:px-16 py-28 border-t border-white/10 overflow-hidden"
    >
      {/* Background Subtle Tactical Grid Matrix */}
      <div className="absolute inset-0 bg-radar-grid opacity-15 pointer-events-none" />

      {/* Atmospheric Radial Dim Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-white/[0.02] rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col items-center text-center">
        {/* Section Pill Badge */}
        <div className="inline-flex items-center gap-2 mb-4 px-3.5 py-1.5 rounded-full bg-[#0D0D0D] border border-white/15">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF] animate-ping" />
          <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.25em] text-[#888888] uppercase">
            CHAPTER 01 // THE CLIENT
          </span>
        </div>

        {/* Section Headline */}
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold font-display uppercase tracking-tight text-white mb-3">
          REAL-TIME PHYSICAL TELEMETRY.
        </h2>

        {/* Sub-Headline */}
        <p className="font-mono text-xs sm:text-sm text-[#888888] tracking-[0.2em] uppercase max-w-xl mx-auto mb-14">
          GPS-POWERED SPRINT DUELS • URBAN MAP EXPLORATION • SENSOR-LOCKED VELOCITY
        </p>

        {/* The Phone Showcase Element */}
        <div className="relative flex justify-center items-center my-4">
          <PhoneElement />
        </div>

        {/* Bottom Technical Telemetry Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto w-full mt-14 font-mono text-[11px] text-[#888888]">
          <div className="p-3.5 rounded-xl bg-[#0D0D0D] border border-white/10">
            <span className="text-[9px] text-[#00F0FF] block uppercase tracking-wider mb-1">
              // 01 SENSOR FUSION
            </span>
            <p className="text-white font-medium">Sub-Second GPS Velocity Lock</p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#0D0D0D] border border-white/10">
            <span className="text-[9px] text-[#00F0FF] block uppercase tracking-wider mb-1">
              // 02 DUEL ENGINE
            </span>
            <p className="text-white font-medium">Real-World 1v1 Sprint Proximity</p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#0D0D0D] border border-white/10">
            <span className="text-[9px] text-[#00F0FF] block uppercase tracking-wider mb-1">
              // 03 TERRITORY OS
            </span>
            <p className="text-white font-medium">City-Scale Zone Capture Quests</p>
          </div>
        </div>
      </div>
    </section>
  );
}

