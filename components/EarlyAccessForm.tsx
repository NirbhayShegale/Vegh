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

    // Simulate 500ms network verification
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
    }, 500);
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
      className="relative min-h-[85vh] w-full flex flex-col justify-center items-center px-6 md:px-12 py-24 bg-black overflow-hidden border-t border-white/10 text-white"
    >
      <div className="relative z-10 max-w-xl w-full mx-auto text-center">
        {/* Header Badges */}
        <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 rounded-full bg-black border border-white/20">
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
          <span className="font-mono text-[10px] tracking-[0.3em] text-white uppercase">
            PROTOCOL // EARLY ENLISTMENT
          </span>
        </div>

        <h2 className="text-3xl sm:text-5xl font-bold font-display uppercase tracking-tight text-white mb-4">
          THE FIRST MOVE IS YOURS.
        </h2>

        <p className="text-sm sm:text-base text-[#888888] max-w-md mx-auto mb-10 leading-relaxed font-normal">
          VEGH is approaching. Be there before the world catches up and the
          first territories are claimed.
        </p>

        {/* State 1: Form Input */}
        {!isSubmitted ? (
          <form
            onSubmit={handleSubmit}
            className="w-full bg-black border border-white/15 rounded-2xl p-6 sm:p-8 backdrop-blur-xl shadow-2xl relative"
          >
            <div className="space-y-4 text-left">
              <div>
                <label className="block font-mono text-[11px] text-[#888888] uppercase tracking-wider mb-2">
                  TRANSMISSION CHANNEL (EMAIL) <span className="text-white">*</span>
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="runner@vegh.life"
                  required
                  className="w-full px-4 py-3.5 rounded-xl bg-black border border-white/15 text-white font-mono text-sm placeholder:text-[#888888]/50 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all"
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] text-[#888888] uppercase tracking-wider mb-2">
                  OPERATIVE HANDLE <span className="text-white/30">(OPTIONAL)</span>
                </label>
                <input
                  type="text"
                  value={handle}
                  onChange={(e) => setHandle(e.target.value)}
                  placeholder="@velocity"
                  className="w-full px-4 py-3.5 rounded-xl bg-black border border-white/15 text-white font-mono text-sm placeholder:text-[#888888]/50 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all"
                />
              </div>

              {errorMsg && (
                <p className="font-mono text-xs text-white/90 tracking-wider uppercase pt-1">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full mt-4 px-6 py-4 rounded-xl bg-white text-black font-mono font-bold text-xs tracking-[0.25em] uppercase transition-all duration-300 hover:bg-neutral-200 active:scale-[0.98] cursor-pointer disabled:opacity-50"
              >
                {isLoading ? "SYNCHRONIZING..." : "CLAIM YOUR SIGNAL"}
              </button>
            </div>

            <div className="mt-4 flex items-center justify-between font-mono text-[10px] text-[#888888]">
              <span>SECURE PROTOCOL</span>
              <span>ZERO SPAM. ONLY THE SIGNAL.</span>
            </div>
          </form>
        ) : (
          /* State 2: Success Signal Confirmation */
          <div className="w-full bg-black border border-white/30 rounded-2xl p-8 backdrop-blur-xl shadow-2xl text-center animate-fade-in">
            <div className="w-12 h-12 rounded-full bg-white/10 border border-white mx-auto flex items-center justify-center mb-4">
              <span className="text-white text-xl">✓</span>
            </div>

            <h3 className="text-2xl font-bold font-display uppercase tracking-wide text-white mb-2">
              SIGNAL RECEIVED.
            </h3>

            <p className="text-sm text-white font-mono tracking-widest uppercase mb-4">
              YOU ARE ON THE LIST.
            </p>

            <p className="text-xs text-[#888888] max-w-sm mx-auto mb-6 leading-relaxed">
              The future is closer than you think. Keep your telemetry open. We
              will transmit the launch coordinates when the arena unlocks.
            </p>

            {/* Operative Token Pass */}
            <div className="bg-black border border-white/20 rounded-xl p-4 max-w-xs mx-auto mb-6 flex items-center justify-between font-mono">
              <div className="text-left">
                <span className="text-[9px] text-[#888888] block uppercase tracking-wider">
                  SIGNAL ID
                </span>
                <span className="text-white text-sm font-bold tracking-widest">
                  {signalId}
                </span>
              </div>
              <button
                onClick={handleCopyCode}
                className="px-3 py-1.5 rounded-lg border border-white/20 text-[10px] uppercase tracking-wider text-white hover:border-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                {copied ? "COPIED" : "COPY"}
              </button>
            </div>

            <button
              onClick={handleReset}
              className="font-mono text-[10px] text-[#888888] hover:text-white tracking-widest uppercase underline transition-colors cursor-pointer"
            >
              REGISTER ANOTHER TRANSMISSION
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
