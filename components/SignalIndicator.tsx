"use client";

import React, { useState, useEffect } from "react";

interface SignalIndicatorProps {
  className?: string;
}

export default function SignalIndicator({ className = "" }: SignalIndicatorProps) {
  const [time, setTime] = useState("");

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
      className={`inline-flex items-center gap-3 px-3 py-1.5 rounded-full bg-black border border-white/20 backdrop-blur-md font-mono text-[11px] text-[#888888] ${className}`}
    >
      <div className="flex items-center gap-1.5">
        <span className="relative flex h-1.5 w-1.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-white" />
        </span>
        <span className="text-white font-medium tracking-wider">LIVE</span>
      </div>

      <span className="text-white/20">|</span>

      <span className="tracking-widest text-white/90">
        GRID: 28.6139°N
      </span>

      <span className="hidden sm:inline text-white/20">|</span>

      <span className="hidden sm:inline tracking-wider">
        ROOT: <span className="text-white font-semibold">वेग</span>
      </span>

      {time && (
        <>
          <span className="hidden md:inline text-white/20">|</span>
          <span className="hidden md:inline text-[#888888]">{time} UTC</span>
        </>
      )}
    </div>
  );
}
