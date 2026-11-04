"use client";

import React, { useState, useEffect } from "react";

export default function PhoneElement() {
  const [velocity, setVelocity] = useState(24.8);
  const [activeTab, setActiveTab] = useState<"duel" | "radar" | "quest">("duel");
  const [pulse, setPulse] = useState(false);

  // Subtle live telemetry fluctuation
  useEffect(() => {
    const interval = setInterval(() => {
      setVelocity((prev) => {
        const delta = (Math.random() - 0.48) * 0.8;
        return Number(Math.min(31.2, Math.max(18.5, prev + delta)).toFixed(1));
      });
      setPulse((p) => !p);
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative mx-auto w-[290px] sm:w-[330px] md:w-[350px] lg:w-[370px] select-none group">
      {/* Subtle Phone Outer Glow */}
      <div className="absolute -inset-1 rounded-[50px] bg-gradient-to-b from-white/10 to-transparent blur-md opacity-40 pointer-events-none" />

      {/* Realistic Smartphone Chassis Frame */}
      <div className="relative rounded-[48px] p-3 bg-[#111111] border-2 border-white/20 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9),0_0_40px_rgba(255,255,255,0.05)] overflow-hidden">
        {/* Antenna Band Highlights & Edge Bevels */}
        <div className="absolute top-24 -left-[2px] w-[2px] h-10 bg-white/30 rounded-r" />
        <div className="absolute top-38 -left-[2px] w-[2px] h-10 bg-white/30 rounded-r" />
        <div className="absolute top-28 -right-[2px] w-[2px] h-14 bg-white/30 rounded-l" />

        {/* Inner Phone Screen Canvas */}
        <div className="relative rounded-[40px] bg-black border border-white/10 p-4 pt-3 flex flex-col justify-between min-h-[640px] overflow-hidden text-white font-sans">
          {/* Dynamic Island / Camera Pill */}
          <div className="flex items-center justify-between px-3 pt-1 pb-2">
            <span className="font-mono text-[11px] text-[#888888] font-medium tracking-tight">
              7:33
            </span>

            {/* Dynamic Notch Pill */}
            <div className="w-24 h-5 rounded-full bg-[#161616] border border-white/10 flex items-center justify-center gap-1.5 px-2">
              <div className="w-2.5 h-2.5 rounded-full bg-[#050505] flex items-center justify-center">
                <div className="w-1 h-1 rounded-full bg-[#00F0FF]" />
              </div>
              <span className="font-mono text-[8px] tracking-widest text-[#00F0FF] uppercase">
                GPS LOCKED
              </span>
            </div>

            {/* System Status Indicators */}
            <div className="flex items-center gap-1.5 text-[10px] text-[#888888]">
              <span className="font-mono text-[9px]">5G</span>
              <div className="w-4 h-2 rounded-sm border border-white/40 p-[1px] flex items-center">
                <div className="w-2.5 h-full bg-white rounded-[1px]" />
              </div>
            </div>
          </div>

          {/* App Top Brand Header */}
          <div className="flex items-center justify-between pt-1 pb-3 px-1 border-b border-white/10">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded bg-white/10 p-0.5 flex items-center justify-center">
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
                <span className="font-mono text-xs font-bold tracking-[0.2em] text-white block leading-none">
                  VEGH
                </span>
                <span className="font-mono text-[8px] text-[#888888] tracking-widest uppercase">
                  ARENA OS v1.0
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/5 border border-white/10 font-mono text-[9px] text-white/80">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF] animate-ping" />
              <span>LIVE DUEL</span>
            </div>
          </div>

          {/* Mode Switcher Tabs (Like FitMatrix AI tabs) */}
          <div className="flex items-center justify-between p-1 bg-[#141414] rounded-xl my-2 border border-white/5">
            {[
              { id: "duel", label: "DUEL 1v1" },
              { id: "radar", label: "RADAR MAP" },
              { id: "quest", label: "SECTOR QUEST" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-1 py-1.5 text-[10px] font-mono tracking-wider rounded-lg uppercase transition-all duration-200 cursor-pointer ${
                  activeTab === tab.id
                    ? "bg-white text-black font-bold shadow-sm"
                    : "text-[#888888] hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Central Athletic Velocity Gauge */}
          <div className="relative rounded-2xl bg-[#0D0D0D] border border-white/10 p-4 my-1 flex flex-col items-center justify-center text-center">
            <span className="font-mono text-[9px] text-[#888888] tracking-[0.2em] uppercase mb-1">
              REAL-TIME KINETIC VELOCITY
            </span>

            {/* Circular Gauge Ring */}
            <div className="relative w-36 h-36 flex items-center justify-center my-2">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                {/* Background Ring */}
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  stroke="#222222"
                  strokeWidth="6"
                  fill="none"
                />
                {/* Active Cyan Speed Arc */}
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  stroke="#00F0FF"
                  strokeWidth="6"
                  strokeDasharray="264"
                  strokeDashoffset={264 - (velocity / 35) * 264}
                  strokeLinecap="round"
                  fill="none"
                  className="transition-all duration-700 ease-out"
                />
              </svg>

              {/* In-Ring Digital Readout */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-black font-display tracking-tight text-white leading-none">
                  {velocity}
                </span>
                <span className="font-mono text-[9px] tracking-widest text-[#00F0FF] uppercase mt-1">
                  KM / H
                </span>
                <span className="font-mono text-[8px] text-[#888888] mt-0.5">
                  PACE: 2&apos;42&quot;/KM
                </span>
              </div>
            </div>

            {/* Dual Telemetry Stat Sub-Grid */}
            <div className="grid grid-cols-2 gap-2 w-full pt-2 border-t border-white/10 font-mono text-[10px]">
              <div className="text-left pl-2">
                <span className="text-[8px] text-[#888888] block uppercase">
                  SPRINT DISTANCE
                </span>
                <span className="text-white font-bold tracking-wider">
                  240 / 400M
                </span>
              </div>
              <div className="text-right pr-2">
                <span className="text-[8px] text-[#888888] block uppercase">
                  RIVAL DISTANCE
                </span>
                <span className="text-[#00F0FF] font-bold tracking-wider">
                  -18M BEHIND
                </span>
              </div>
            </div>
          </div>

          {/* Active Rival Encounter Card */}
          <div className="rounded-xl bg-[#0D0D0D] border border-white/10 p-3 my-1">
            <div className="flex items-center justify-between mb-2 font-mono text-[10px]">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#00F0FF] animate-pulse" />
                <span className="text-white font-bold uppercase tracking-wider">
                  RIVAL: @PHANTOM_9
                </span>
              </div>
              <span className="text-[#888888] text-[9px]">ZONE 04</span>
            </div>

            {/* Progress Battle Bar */}
            <div className="w-full bg-[#222222] h-1.5 rounded-full overflow-hidden flex">
              <div className="bg-white h-full w-[65%]" />
              <div className="bg-[#00F0FF] h-full w-[35%]" />
            </div>

            <div className="flex items-center justify-between font-mono text-[8px] text-[#888888] mt-1.5">
              <span>YOU (65%)</span>
              <span>100M FINISH LINE</span>
              <span className="text-[#00F0FF]">RIVAL (58%)</span>
            </div>
          </div>

          {/* Quick Action Button */}
          <button className="w-full py-3 rounded-xl bg-white text-black font-mono font-bold text-[11px] tracking-[0.2em] uppercase transition-all duration-200 hover:bg-neutral-200 active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2 shadow-md">
            <span>⚡ BURST SPRINT SENSOR</span>
          </button>

          {/* Bottom App Navigation Dock */}
          <div className="flex items-center justify-around pt-2 px-1 border-t border-white/10 text-[9px] font-mono text-[#888888]">
            <div className="flex flex-col items-center gap-0.5 text-white font-semibold cursor-pointer">
              <span className="text-xs">⌖</span>
              <span>ARENA</span>
            </div>
            <div className="flex flex-col items-center gap-0.5 hover:text-white transition-colors cursor-pointer">
              <span className="text-xs">⚔</span>
              <span>DUELS</span>
            </div>
            <div className="w-7 h-7 rounded-full bg-white text-black font-bold flex items-center justify-center -translate-y-1 shadow-md cursor-pointer">
              +
            </div>
            <div className="flex flex-col items-center gap-0.5 hover:text-white transition-colors cursor-pointer">
              <span className="text-xs">▲</span>
              <span>RANKS</span>
            </div>
            <div className="flex flex-col items-center gap-0.5 hover:text-white transition-colors cursor-pointer">
              <span className="text-xs">◈</span>
              <span>CODEX</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

