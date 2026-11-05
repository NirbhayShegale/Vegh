"use client";

import React from "react";

// =========================================================================
// GOOGLE FORM REDIRECT CONFIGURATION
// Replace the URL below with your actual Google Form link when ready.
// =========================================================================
export const GOOGLE_FORM_URL = "https://forms.gle/fdF2VFzquQFvfm1FA";

export default function EarlyAccessForm() {
  return (
    <section
      id="early-access"
      className="relative min-h-[75vh] w-full flex flex-col justify-center items-center px-6 md:px-12 py-24 bg-black overflow-hidden border-t border-white/10 text-white select-none"
    >
      {/* Background Subtle Gradient Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,_rgba(0,240,255,0.06)_0%,_transparent_75%)] pointer-events-none" />

      <div className="relative z-10 max-w-xl w-full mx-auto text-center">
        {/* Header Badge */}
        <div className="inline-flex items-center gap-2 mb-4 px-3.5 py-1.5 rounded-full bg-black/80 border border-white/20 backdrop-blur-md">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF] animate-ping" />
          <span className="font-mono text-[10px] tracking-[0.3em] text-white uppercase">
            PROTOCOL // EARLY ENLISTMENT
          </span>
        </div>

        {/* Section Headline */}
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-black font-display uppercase tracking-tight text-white mb-4 drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)]">
          THE FIRST MOVE IS YOURS.
        </h2>

        {/* Supporting Copy */}
        <p className="text-sm sm:text-base text-[#888888] max-w-md mx-auto mb-10 leading-relaxed font-normal">
          VEGH is approaching. Be there before the world catches up and the
          first territories are claimed. Register your transmission via our
          official channel.
        </p>

        {/* Glass Card Container with Call to Action Button */}
        <div className="w-full bg-black/70 border border-white/15 rounded-2xl p-8 sm:p-12 backdrop-blur-xl shadow-2xl relative flex flex-col items-center">
          {/* Subtle Ambient Corner Accents */}
          <div className="absolute top-3 left-3 w-3 h-3 border-t border-l border-[#00F0FF]/40 pointer-events-none" />
          <div className="absolute top-3 right-3 w-3 h-3 border-t border-r border-[#00F0FF]/40 pointer-events-none" />
          <div className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-[#00F0FF]/40 pointer-events-none" />
          <div className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-[#00F0FF]/40 pointer-events-none" />

          {/* Primary Action Button Redirecting to Google Form */}
          <a
            href={GOOGLE_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center justify-center gap-3 w-full sm:w-auto px-8 sm:px-12 py-4 sm:py-5 rounded-xl bg-white text-black font-display font-bold text-xs sm:text-sm tracking-[0.25em] uppercase transition-all duration-300 hover:bg-[#00F0FF] hover:text-black hover:shadow-[0_0_35px_rgba(0,240,255,0.7)] hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
          >
            <span>REGISTER FOR EARLY ACCESS</span>
            <svg
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </a>

          {/* Security & Protocol Footer Indicator */}
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-2 w-full pt-6 border-t border-white/10 font-mono text-[10px] text-[#888888]">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF]" />
              OFFICIAL GOOGLE FORMS PROTOCOL
            </span>
            <span className="text-white/40 tracking-wider">
              ENCRYPTED // VERIFIED CHANNEL
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
