"use client";

import React, { useState, useEffect } from "react";

interface SignalIndicatorProps {
  className?: string;
}

export default function SignalIndicator({ className = "" }: SignalIndicatorProps) {
  const [time, setTime] = useState("");
  const [signalStrength, setSignalStrength] = useState("99.4%");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        })
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className={`inline-flex items-center gap-3 px-3 py-1.5 rounded-full bg-[#05080E]/70 border border-[#00F0FF]/20 backdrop-blur-md font-mono text-[11px] text-[#777777] ${className}`}
    >
      <div className="flex items-center gap-1.5">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00F0FF] opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00F0FF]" />
        </span>
        <span className="text-[#00F0FF] font-medium tracking-wider">LIVE</span>
      </div>

      <span className="text-white/20">|</span>

      <span className="tracking-widest text-[#F4F6F8]/80">
        GRID: <span className="text-[#00F0FF]/90">28.6139°N</span>
      </span>

      <span className="hidden sm:inline text-white/20">|</span>

      <span className="hidden sm:inline tracking-wider">
        ROOT: <span className="text-[#F4F6F8]">वेग</span>
      </span>

      {time && (
        <>
          <span className="hidden md:inline text-white/20">|</span>
          <span className="hidden md:inline text-[#777777]">{time} UTC</span>
        </>
      )}
    </div>
  );
}
