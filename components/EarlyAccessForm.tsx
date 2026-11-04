"use client";

import React, { useState, useEffect } from "react";

export default function EarlyAccessForm() {
  const [email, setEmail] = useState("");
  const [handle, setHandle] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [signalId, setSignalId] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [copied, setCopied] = useState(false);

  // Check if previously registered in local storage
  useEffect(() => {
    try {
      const stored = localStorage.getItem("vegh_early_signal");
      if (stored) {
        const parsed = JSON.parse(stored);
        setSignalId(parsed.signalId);
        setEmail(parsed.email);
        setIsSubmitted(true);
      }
    } catch {
      // Ignore local storage error
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!email || !email.includes("@") || !email.includes(".")) {
      setErrorMsg("ENTER A VALID TRANSMISSION FREQUENCY (EMAIL).");
      return;
    }

    setIsLoading(true);

    // Simulate 600ms network verification
    setTimeout(() => {
      const randomCode =
        "VGH-" + Math.floor(1000 + Math.random() * 9000);
      const submissionData = {
        email,
        handle: handle.trim() ? handle.trim() : "OPERATIVE",
        signalId: randomCode,
        timestamp: new Date().toISOString(),
      };

      try {
        localStorage.setItem(
          "vegh_early_signal",
          JSON.stringify(submissionData)
        );
      } catch {
        // Safe fallback
      }

      setSignalId(randomCode);
      setIsLoading(false);
      setIsSubmitted(true);
    }, 600);
  };

  const handleCopyCode = () => {
    if (!signalId) return;
    navigator.clipboard.writeText(signalId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    localStorage.removeItem("vegh_early_signal");
    setEmail("");
    setHandle("");
    setIsSubmitted(false);
    setSignalId("");
  };

  return (
    <section
      id="early-access"
      className="relative min-h-[85vh] w-full flex flex-col justify-center items-center px-6 md:px-12 py-24 bg-[#05080E] overflow-hidden border-t border-white/5"
    >
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(0,240,255,0.08)_0%,transparent_60%)] pointer-events-none" />

      <div className="relative z-10 max-w-xl w-full mx-auto text-center">
        {/* Header Badges */}
        <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 rounded-full bg-[#0B0F19] border border-[#00F0FF]/30">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF] animate-ping" />
          <span className="font-mono text-[10px] tracking-[0.3em] text-[#00F0FF] uppercase">
            PROTOCOL // EARLY ENLISTMENT
          </span>
        </div>

        <h2 className="text-3xl sm:text-5xl font-bold font-display uppercase tracking-tight text-[#F4F6F8] mb-4">
          THE FIRST MOVE IS YOURS.
        </h2>

        <p className="text-sm sm:text-base text-[#777777] max-w-md mx-auto mb-10 leading-relaxed font-normal">
          VEGH is approaching. Be there before the world catches up and the
          first territories are claimed.
        </p>

        {/* State 1: Form Input */}
        {!isSubmitted ? (
          <form
            onSubmit={handleSubmit}
            className="w-full bg-[#0B0F19]/90 border border-white/10 rounded-2xl p-6 sm:p-8 backdrop-blur-xl shadow-2xl relative"
          >
            <div className="space-y-4 text-left">
              <div>
                <label className="block font-mono text-[11px] text-[#777777] uppercase tracking-wider mb-2">
                  TRANSMISSION CHANNEL (EMAIL) <span className="text-[#00F0FF]">*</span>
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="runner@vegh.life"
                  required
                  className="w-full px-4 py-3.5 rounded-xl bg-[#05080E] border border-white/10 text-[#F4F6F8] font-mono text-sm placeholder:text-[#777777]/50 focus:outline-none focus:border-[#00F0FF] focus:ring-1 focus:ring-[#00F0FF] transition-all"
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] text-[#777777] uppercase tracking-wider mb-2">
                  OPERATIVE HANDLE <span className="text-white/30">(OPTIONAL)</span>
                </label>
                <input
                  type="text"
                  value={handle}
                  onChange={(e) => setHandle(e.target.value)}
                  placeholder="@velocity"
                  className="w-full px-4 py-3.5 rounded-xl bg-[#05080E] border border-white/10 text-[#F4F6F8] font-mono text-sm placeholder:text-[#777777]/50 focus:outline-none focus:border-[#00F0FF] focus:ring-1 focus:ring-[#00F0FF] transition-all"
                />
              </div>

              {errorMsg && (
                <p className="font-mono text-xs text-[#FF5500] tracking-wider uppercase pt-1">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full mt-4 px-6 py-4 rounded-xl bg-gradient-to-r from-[#00F0FF] to-[#0096C7] text-[#0B0F19] font-mono font-bold text-xs tracking-[0.25em] uppercase transition-all duration-300 hover:shadow-[0_0_25px_rgba(0,240,255,0.4)] hover:brightness-110 active:scale-[0.98] cursor-pointer disabled:opacity-50"
              >
                {isLoading ? "SYNCHRONIZING..." : "CLAIM YOUR SIGNAL"}
              </button>
            </div>

            <div className="mt-4 flex items-center justify-between font-mono text-[10px] text-[#777777]">
              <span>SECURE PROTOCOL</span>
              <span>ZERO SPAM. ONLY THE SIGNAL.</span>
            </div>
          </form>
        ) : (
          /* State 2: Success Signal Confirmation */
          <div className="w-full bg-[#0B0F19]/90 border border-[#00F0FF]/40 rounded-2xl p-8 backdrop-blur-xl shadow-[0_0_40px_rgba(0,240,255,0.15)] text-center animate-fade-in">
            <div className="w-12 h-12 rounded-full bg-[#00F0FF]/10 border border-[#00F0FF] mx-auto flex items-center justify-center mb-4">
              <span className="text-[#00F0FF] text-xl">✓</span>
            </div>

            <h3 className="text-2xl font-bold font-display uppercase tracking-wide text-[#F4F6F8] mb-2">
              SIGNAL RECEIVED.
            </h3>

            <p className="text-sm text-[#00F0FF] font-mono tracking-widest uppercase mb-4">
              YOU ARE ON THE LIST.
            </p>

            <p className="text-xs text-[#777777] max-w-sm mx-auto mb-6 leading-relaxed">
              The future is closer than you think. Keep your telemetry open. We
              will transmit the launch coordinates when the arena unlocks.
            </p>

            {/* Operative Token Pass */}
            <div className="bg-[#05080E] border border-white/10 rounded-xl p-4 max-w-xs mx-auto mb-6 flex items-center justify-between font-mono">
              <div className="text-left">
                <span className="text-[9px] text-[#777777] block uppercase tracking-wider">
                  SIGNAL ID
                </span>
                <span className="text-[#00F0FF] text-sm font-bold tracking-widest">
                  {signalId}
                </span>
              </div>
              <button
                onClick={handleCopyCode}
                className="px-3 py-1.5 rounded-lg border border-white/10 text-[10px] uppercase tracking-wider text-[#F4F6F8] hover:border-[#00F0FF] hover:text-[#00F0FF] transition-colors cursor-pointer"
              >
                {copied ? "COPIED" : "COPY"}
              </button>
            </div>

            <button
              onClick={handleReset}
              className="font-mono text-[10px] text-[#777777] hover:text-[#F4F6F8] tracking-widest uppercase underline transition-colors cursor-pointer"
            >
              REGISTER ANOTHER TRANSMISSION
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
