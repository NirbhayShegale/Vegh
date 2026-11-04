"use client";

import React, { useState, useEffect } from "react";
import VeghEmblem from "./VeghEmblem";
import SignalIndicator from "./SignalIndicator";

interface HeroSectionProps {
  onExploreClick: () => void;
  onEarlyAccessClick: () => void;
}

export default function HeroSection({
  onExploreClick,
  onEarlyAccessClick,
}: HeroSectionProps) {
  const [act1Done, setAct1Done] = useState(false);
  const [signalStage, setSignalStage] = useState<
    "detecting" | "locked" | "materializing" | "active"
  >("detecting");

  useEffect(() => {
    // Act I: 1.5s seamless cinematic signal ignition
    const timer1 = setTimeout(() => setSignalStage("locked"), 450);
    const timer2 = setTimeout(() => setSignalStage("materializing"), 900);
    const timer3 = setTimeout(() => {
      setSignalStage("active");
      setAct1Done(true);
    }, 1400);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  return (
    <section className="relative min-h-screen w-full flex flex-col justify-between items-center px-4 sm:px-6 md:px-12 pt-8 pb-10 overflow-hidden bg-[#0B0F19]">
      {/* Subtle Atmospheric Grid Background */}
      <div className="absolute inset-0 bg-radar-grid opacity-30 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,240,255,0.06)_0%,transparent_70%)] pointer-events-none" />

      {/* Top Telemetry Bar */}
      <header className="w-full max-w-6xl mx-auto flex items-center justify-between z-20">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-md border border-[#00F0FF]/30 bg-[#05080E] flex items-center justify-center p-1">
            <svg viewBox="0 0 1024 1024" className="w-full h-full">
              <path
                fill="#FFFFFF"
                fillRule="evenodd"
                d="M 511.9 43.6 C 515.7 47.9, 579.9 144.6, 587.9 193.6 C 637.9 250.6, 768.9 446.6, 751.9 426.6 C 646.9 540.6, 584.9 707.6, 512.9 977.6 C 440.9 824.6, 375.9 487.6, 255.9 429.6 C 351.9 242.6, 442.9 147.6, 511.9 43.6 Z"
              />
              <circle cx="512" cy="512" r="90" fill="#00F0FF" />
            </svg>
          </div>
          <span className="font-mono text-xs tracking-[0.25em] text-[#F4F6F8] font-semibold">
            VEGH
          </span>
        </div>

        <SignalIndicator />

        <div className="hidden sm:flex items-center gap-2 font-mono text-[11px] text-[#777777]">
          <span>PHASE:</span>
          <span className="text-[#00F0FF] tracking-wider">PRE-LAUNCH 0.1</span>
        </div>
      </header>

      {/* Act I: Initial Splash Flash Overlay (Only for the first 1.3 seconds) */}
      {!act1Done && (
        <div className="fixed inset-0 z-50 bg-[#0B0F19] flex flex-col items-center justify-center pointer-events-none transition-opacity duration-700">
          <div className="flex flex-col items-center gap-4">
            <div className="w-3 h-3 rounded-full bg-[#00F0FF] animate-ping" />
            <p className="font-mono text-xs tracking-[0.4em] text-[#00F0FF] uppercase animate-pulse">
              {signalStage === "detecting" && "SEARCHING FREQUENCIES..."}
              {signalStage === "locked" && "SIGNAL DETECTED."}
              {signalStage === "materializing" && "VEGH // SYNCHRONIZING"}
            </p>
          </div>
        </div>
      )}

      {/* Central Hero Core */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center my-6 max-w-4xl mx-auto">
        {/* Emblem Component */}
        <div className="relative mb-6 sm:mb-8 flex justify-center items-center">
          <VeghEmblem
            className="w-[240px] h-[240px] sm:w-[320px] sm:h-[320px] md:w-[360px] md:h-[360px]"
            size="100%"
            isIgnited={act1Done}
            showRadar={true}
            interactive={true}
          />
        </div>

        {/* Micro Sanskrit Lineage Root */}
        <div className="inline-flex items-center gap-2 mb-3 px-3 py-1 rounded-full bg-[#05080E]/60 border border-white/5">
          <span className="font-mono text-[10px] tracking-[0.3em] text-[#777777] uppercase">
            ORIGIN:
          </span>
          <span className="text-xs font-serif tracking-widest text-[#00F0FF]">
            वेग • VEGA
          </span>
          <span className="text-[10px] text-[#777777] hidden sm:inline">
            — THE IMPETUS OF MOTION
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#F4F6F8] font-display uppercase mb-4 leading-none">
          VEGH<span className="text-[#00F0FF]">:</span>{" "}
          <span className="tracking-normal text-transparent bg-clip-text bg-gradient-to-r from-[#F4F6F8] via-[#F4F6F8] to-[#777777]">
            BE VAGUE.
          </span>
        </h1>

        {/* Supporting Slogan */}
        <p className="font-mono text-sm sm:text-base md:text-lg text-[#00F0FF] tracking-[0.2em] uppercase mb-4 font-medium">
          THE WORLD IS YOUR UNFINISHED MAP.
        </p>

        {/* Small Supporting Statement */}
        <p className="text-sm sm:text-base text-[#777777] max-w-md mx-auto mb-8 font-normal leading-relaxed">
          A new form of competition is approaching. Physical movement meets the
          untamed arena.
        </p>

        {/* Action CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <button
            onClick={onExploreClick}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gradient-to-r from-[#00F0FF] to-[#00B4D8] text-[#0B0F19] font-semibold text-xs tracking-[0.2em] uppercase transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,240,255,0.4)] hover:scale-105 active:scale-95 cursor-pointer"
          >
            ENTER THE UNKNOWN
          </button>

          <button
            onClick={onEarlyAccessClick}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#05080E]/90 border border-white/20 text-[#F4F6F8] font-medium text-xs tracking-[0.2em] uppercase transition-all duration-300 hover:border-[#00F0FF] hover:text-[#00F0FF] hover:bg-[#00F0FF]/5 active:scale-95 cursor-pointer"
          >
            CLAIM YOUR SIGNAL
          </button>
        </div>
      </div>

      {/* Hero Bottom Telemetry & Navigation Prompt */}
      <footer className="w-full max-w-6xl mx-auto flex items-center justify-between text-[#777777] font-mono text-[10px] tracking-widest z-10 pt-4 border-t border-white/5">
        <div className="flex items-center gap-2">
          <span className="text-[#00F0FF]">[V]</span>
          <span className="hidden sm:inline">KEYBOARD SYNC TRIGGER</span>
        </div>

        <button
          onClick={onExploreClick}
          className="flex items-center gap-2 hover:text-[#00F0FF] transition-colors cursor-pointer group uppercase"
        >
          <span>DESCEND</span>
          <span className="group-hover:translate-y-1 transition-transform duration-300">
            ↓
          </span>
        </button>

        <div>
          <span>LOC: STREETS // ARENA</span>
        </div>
      </footer>
    </section>
  );
}
