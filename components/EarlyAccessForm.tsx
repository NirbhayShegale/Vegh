"use client";

import React, { useState } from "react";

// Kept exported for backwards compatibility
export const GOOGLE_FORM_URL = "https://forms.gle/fdF2VFzquQFvfm1FA";

const DISCOVERY_OPTIONS = [
  "Instagram",
  "Facebook",
  "X(Twitter)",
  "Blog or Article",
  "Other",
] as const;

type DiscoveryOption = (typeof DISCOVERY_OPTIONS)[number];

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
}

interface SubmissionRecord {
  signalId: string;
  name: string;
  email: string;
  phone: string;
  discoverySource: string;
  thoughts: string;
  submittedAt: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_CHARS_PATTERN = /^[+\d\s\-().]+$/;
const MAX_THOUGHTS_LENGTH = 500;

export default function EarlyAccessForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [discoverySource, setDiscoverySource] = useState<DiscoveryOption | "">("");
  const [otherSource, setOtherSource] = useState("");
  const [thoughts, setThoughts] = useState("");

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submission, setSubmission] = useState<SubmissionRecord | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!name.trim()) {
      nextErrors.name = "PLEASE ENTER YOUR NAME.";
    }

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      nextErrors.email = "PLEASE ENTER YOUR EMAIL ADDRESS.";
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      nextErrors.email = "ENTER A VALID EMAIL ADDRESS (E.G. YOU@DOMAIN.COM).";
    }

    const trimmedPhone = phone.trim();
    if (!trimmedPhone) {
      nextErrors.phone = "PLEASE ENTER YOUR PHONE NUMBER.";
    } else {
      const digitCount = trimmedPhone.replace(/\D/g, "").length;
      if (
        !PHONE_CHARS_PATTERN.test(trimmedPhone) ||
        digitCount < 7 ||
        digitCount > 15
      ) {
        nextErrors.phone = "ENTER A VALID PHONE NUMBER.";
      }
    }

    return nextErrors;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitError("");
    setIsSubmitting(true);

    const resolvedSource =
      discoverySource === "Other" && otherSource.trim()
        ? `Other: ${otherSource.trim()}`
        : discoverySource;

    try {
      const response = await fetch("/api/early-access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          source: resolvedSource,
          thoughts: thoughts.trim(),
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        error?: string;
        fieldErrors?: FormErrors;
        signalId?: string;
        submittedAt?: string;
      };

      if (!response.ok) {
        if (data.fieldErrors) {
          setErrors(data.fieldErrors);
        }
        setSubmitError(
          data.error || "TRANSMISSION FAILED. PLEASE TRY AGAIN."
        );
        return;
      }

      const signalId =
        data.signalId || `VGH-${Math.floor(1000 + Math.random() * 9000)}`;
      const record: SubmissionRecord = {
        signalId,
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        discoverySource: resolvedSource,
        thoughts: thoughts.trim(),
        submittedAt: data.submittedAt || new Date().toISOString(),
      };

      try {
        localStorage.setItem("vegh_early_signal", JSON.stringify(record));
      } catch {
        // Ignore storage restrictions
      }

      setSubmission(record);
    } catch {
      setSubmitError(
        "NETWORK ERROR: UNABLE TO REACH SERVER. PLEASE TRY AGAIN."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopySignal = async () => {
    if (!submission) return;
    try {
      await navigator.clipboard.writeText(submission.signalId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setPhone("");
    setDiscoverySource("");
    setOtherSource("");
    setThoughts("");
    setErrors({});
    setSubmitError("");
    setSubmission(null);
    setCopied(false);
  };

  return (
    <section
      id="early-access"
      className="relative min-h-[85vh] w-full flex flex-col justify-center items-center px-6 md:px-12 py-24 sm:py-28 bg-black overflow-hidden border-t border-white/10 text-white"
    >
      {/* Background Subtle Tactical Radar Grid */}
      <div className="absolute inset-0 bg-radar-grid opacity-15 pointer-events-none" />

      {/* Background Subtle Radial Cyan Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_45%,_rgba(0,240,255,0.06)_0%,_transparent_75%)] pointer-events-none" />

      {/* Floating Tactical Corner Coordinates (Desktop) */}
      <div className="hidden lg:block absolute top-12 left-12 font-mono text-[10px] text-[#888888] tracking-[0.25em] uppercase pointer-events-none select-none">
        <p className="text-white/60">{"// PROTOCOL: 06-ENLIST"}</p>
        <p>CHANNEL: EARLY ACCESS</p>
      </div>
      <div className="hidden lg:block absolute bottom-12 right-12 font-mono text-[10px] text-[#888888] tracking-[0.25em] uppercase text-right pointer-events-none select-none">
        <p>STATUS: OPEN</p>
        <p className="text-white/60">{"// ENCRYPTED UPLINK"}</p>
      </div>

      <div className="relative z-10 max-w-2xl w-full mx-auto text-center">
        {/* Header Badge */}
        <div className="inline-flex items-center gap-2 mb-4 px-3.5 py-1.5 rounded-full bg-black/80 border border-white/20 backdrop-blur-md select-none">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00F0FF] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00F0FF]" />
          </span>
          <span className="font-mono text-[10px] tracking-[0.3em] text-white uppercase">
            PROTOCOL // EARLY ENLISTMENT
          </span>
        </div>

        {/* Section Headline */}
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-black font-display uppercase tracking-tight text-white mb-4 drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)]">
          THE FIRST MOVE IS YOURS.
        </h2>

        {/* Supporting Copy */}
        <p className="text-sm sm:text-base text-[#888888] max-w-lg mx-auto mb-10 leading-relaxed font-normal">
          VEGH is approaching. Be there before the world catches up and the
          first territories are claimed. Complete your transmission below to
          enlist for early access.
        </p>

        {/* Glassmorphic Tactical Card Container */}
        <div className="w-full bg-[#06070A]/85 border border-white/15 rounded-2xl p-6 sm:p-10 backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.9)] relative text-left">
          {/* Ambient Cyan Corner Accents */}
          <div className="absolute top-3 left-3 w-3 h-3 border-t border-l border-[#00F0FF]/40 pointer-events-none" />
          <div className="absolute top-3 right-3 w-3 h-3 border-t border-r border-[#00F0FF]/40 pointer-events-none" />
          <div className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-[#00F0FF]/40 pointer-events-none" />
          <div className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-[#00F0FF]/40 pointer-events-none" />

          {!submission ? (
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
              {/* Form Telemetry Header */}
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/10 font-mono text-[10px] tracking-[0.2em] uppercase">
                <span className="text-[#888888]">ENLISTMENT FORM</span>
                <span className="text-white/50">
                  <span className="text-[#00F0FF]">*</span> REQUIRED
                </span>
              </div>

              {/* 01 // Name */}
              <div>
                <label
                  htmlFor="ea-name"
                  className="block mb-2.5">
                  <span className="text-sm sm:text-[15px] font-medium text-white">
                    What is your name?
                  </span>
                  <span
                    className="text-[#00F0FF] ml-1 font-mono font-bold"
                    aria-hidden="true"
                  >
                    *
                  </span>
                </label>
                <input
                  id="ea-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) {
                      setErrors((prev) => ({ ...prev, name: undefined }));
                    }
                  }}
                  placeholder="Enter your name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "ea-name-error" : undefined}
                  className={`w-full px-4 py-3.5 rounded-xl bg-black/90 border text-white text-sm placeholder:text-[#888888]/50 focus:outline-none transition-all duration-200 ${
                    errors.name
                      ? "border-red-500/70 focus:border-red-400 focus:ring-1 focus:ring-red-400/40"
                      : "border-white/15 hover:border-white/30 focus:border-[#00F0FF] focus:ring-1 focus:ring-[#00F0FF]/50 focus:shadow-[0_0_20px_rgba(0,240,255,0.12)]"
                  }`}
                />
                {errors.name && (
                  <p
                    id="ea-name-error"
                    role="alert"
                    className="mt-2 font-mono text-[11px] tracking-wider text-red-400 uppercase"
                  >
                    {errors.name}
                  </p>
                )}
              </div>

              {/* 02 // Email Address */}
              <div>
                <label
                  htmlFor="ea-email"
                  className="block mb-2.5">
                  <span className="text-sm sm:text-[15px] font-medium text-white">
                    What is your email address?
                  </span>
                  <span
                    className="text-[#00F0FF] ml-1 font-mono font-bold"
                    aria-hidden="true"
                  >
                    *
                  </span>
                </label>
                <input
                  id="ea-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) {
                      setErrors((prev) => ({ ...prev, email: undefined }));
                    }
                  }}
                  placeholder="runner@vegh.life"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "ea-email-error" : undefined}
                  className={`w-full px-4 py-3.5 rounded-xl bg-black/90 border text-white text-sm placeholder:text-[#888888]/50 focus:outline-none transition-all duration-200 ${
                    errors.email
                      ? "border-red-500/70 focus:border-red-400 focus:ring-1 focus:ring-red-400/40"
                      : "border-white/15 hover:border-white/30 focus:border-[#00F0FF] focus:ring-1 focus:ring-[#00F0FF]/50 focus:shadow-[0_0_20px_rgba(0,240,255,0.12)]"
                  }`}
                />
                {errors.email && (
                  <p
                    id="ea-email-error"
                    role="alert"
                    className="mt-2 font-mono text-[11px] tracking-wider text-red-400 uppercase"
                  >
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Phone Number */}
              <div>
                <label
                  htmlFor="ea-phone"
                  className="block mb-2.5"
                >
                  <span className="text-sm sm:text-[15px] font-medium text-white">
                    What is your phone number?
                  </span>
                  <span
                    className="text-[#00F0FF] ml-1 font-mono font-bold"
                    aria-hidden="true"
                  >
                    *
                  </span>
                </label>
                <input
                  id="ea-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  required
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone) {
                      setErrors((prev) => ({ ...prev, phone: undefined }));
                    }
                  }}
                  placeholder="+91 98765 43210"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? "ea-phone-error" : undefined}
                  className={`w-full px-4 py-3.5 rounded-xl bg-black/90 border text-white text-sm placeholder:text-[#888888]/50 focus:outline-none transition-all duration-200 ${
                    errors.phone
                      ? "border-red-500/70 focus:border-red-400 focus:ring-1 focus:ring-red-400/40"
                      : "border-white/15 hover:border-white/30 focus:border-[#00F0FF] focus:ring-1 focus:ring-[#00F0FF]/50 focus:shadow-[0_0_20px_rgba(0,240,255,0.12)]"
                  }`}
                />
                {errors.phone && (
                  <p
                    id="ea-phone-error"
                    role="alert"
                    className="mt-2 font-mono text-[11px] tracking-wider text-red-400 uppercase"
                  >
                    {errors.phone}
                  </p>
                )}
              </div>

              {/* 03 // Discovery Source */}
              <fieldset className="border-0 p-0 min-w-0">
                <legend className="block w-full mb-3">
                  <span className="text-sm sm:text-[15px] font-medium text-white">
                    How did you come to know about the application?
                  </span>
                </legend>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {DISCOVERY_OPTIONS.map((option, idx) => {
                    const isSelected = discoverySource === option;
                    const isOther = option === "Other";

                    return (
                      <label
                        key={option}
                        className={`group relative flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl border cursor-pointer transition-all duration-200 focus-within:ring-1 focus-within:ring-[#00F0FF] ${
                          isOther ? "sm:col-span-2" : ""
                        } ${
                          isSelected
                            ? "bg-[#00F0FF]/[0.08] border-[#00F0FF]/80 text-white shadow-[0_0_22px_rgba(0,240,255,0.14)]"
                            : "bg-black/80 border-white/15 text-white/75 hover:border-white/35 hover:bg-white/[0.03] hover:text-white"
                        }`}
                      >
                        <input
                          type="radio"
                          name="discoverySource"
                          value={option}
                          checked={isSelected}
                          onChange={() => setDiscoverySource(option)}
                          className="sr-only"
                        />

                        <span className="flex items-center gap-3">
                          {/* Custom Tactical Radio Indicator */}
                          <span
                            aria-hidden="true"
                            className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 transition-all duration-200 ${
                              isSelected
                                ? "border-[#00F0FF] bg-[#00F0FF]/15"
                                : "border-white/30 group-hover:border-white/60"
                            }`}
                          >
                            <span
                              className={`w-2 h-2 rounded-full bg-[#00F0FF] transition-transform duration-200 ${
                                isSelected
                                  ? "scale-100 shadow-[0_0_8px_#00F0FF]"
                                  : "scale-0"
                              }`}
                            />
                          </span>
                          <span className="text-sm font-medium">{option}</span>
                        </span>

                        <span
                          className={`font-mono text-[10px] tracking-widest uppercase transition-colors ${
                            isSelected
                              ? "text-[#00F0FF]"
                              : "text-white/25 group-hover:text-white/50"
                          }`}
                        >
                          {isSelected ? "LOCKED" : `0${idx + 1}`}
                        </span>
                      </label>
                    );
                  })}
                </div>

                {/* Optional Specify Field when "Other" is Selected */}
                {discoverySource === "Other" && (
                  <div className="mt-3">
                    <label htmlFor="ea-other-source" className="sr-only">
                      Please specify how you found the application
                    </label>
                    <input
                      id="ea-other-source"
                      name="otherSource"
                      type="text"
                      value={otherSource}
                      onChange={(e) => setOtherSource(e.target.value)}
                      placeholder="Specify source (optional)"
                      className="w-full px-4 py-3 rounded-xl bg-black/90 border border-white/15 hover:border-white/30 text-white text-sm placeholder:text-[#888888]/50 focus:outline-none focus:border-[#00F0FF] focus:ring-1 focus:ring-[#00F0FF]/50 focus:shadow-[0_0_20px_rgba(0,240,255,0.12)] transition-all duration-200"
                    />
                  </div>
                )}
              </fieldset>

              {/* 04 // Initial Thoughts or Expectations */}
              <div className="13px">
                <div className="flex items-end justify-between gap-3 mb-2.5">
                  <label htmlFor="ea-thoughts" className="block">
                    <span className="text-sm sm:text-[15px] font-medium text-white">
                      What are your initial thoughts or expectations about the
                      application?
                    </span>
                  </label>
                </div>
                <textarea
                  id="ea-thoughts"
                  name="thoughts"
                  rows={4}
                  maxLength={MAX_THOUGHTS_LENGTH}
                  value={thoughts}
                  onChange={(e) => setThoughts(e.target.value)}
                  placeholder="Share what excites you or what you expect from the VEGH arena..."
                  className="w-full px-4 py-3.5 rounded-xl bg-black/90 border border-white/15 hover:border-white/30 text-white text-sm placeholder:text-[#888888]/50 focus:outline-none focus:border-[#00F0FF] focus:ring-1 focus:ring-[#00F0FF]/50 focus:shadow-[0_0_20px_rgba(0,240,255,0.12)] transition-all duration-200 resize-y min-h-[116px] leading-relaxed"
                />
                <div className="mt-1.5 flex items-center justify-between font-mono text-[10px] text-[#888888]">
                  <span className="tracking-wider">
                    {thoughts.length} / {MAX_THOUGHTS_LENGTH}
                  </span>
                </div>
              </div>

              {/* Submission Error Alert */}
              {submitError && (
                <div
                  role="alert"
                  className="px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/40 font-mono text-[11px] tracking-wider text-red-400 uppercase"
                >
                  {submitError}
                </div>
              )}

              {/* Submit Action Button */}
              <div className="pt-1">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group relative inline-flex items-center justify-center gap-3 w-full px-8 py-4 sm:py-5 rounded-xl font-display font-bold text-xs sm:text-sm tracking-[0.25em] uppercase select-none cursor-pointer bg-white text-black shadow-lg transition-all duration-300 hover:bg-[#FFE600] hover:text-black hover:shadow-[0_0_35px_rgba(255,230,0,0.65)] hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:shadow-none disabled:hover:scale-100"
                >
                  {isSubmitting ? (
                    <>
                      <span
                        aria-hidden="true"
                        className="w-4 h-4 rounded-full border-2 border-black/30 border-t-black animate-spin"
                      />
                      <span>TRANSMITTING SIGNAL...</span>
                    </>
                  ) : (
                    <>
                      <span>REGISTER FOR EARLY ACCESS</span>
                      <svg
                        className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M14 5l7 7m0 0l-7 7m7-7H3"
                        />
                      </svg>
                    </>
                  )}
                </button>
              </div>

              {/* Security & Protocol Footer Indicator */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-2 w-full pt-5 border-t border-white/10 font-mono text-[10px] text-[#888888]">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF]" />
                  DIRECT ENLISTMENT PROTOCOL
                </span>
                <span className="text-white/40 tracking-wider">
                  ENCRYPTED // ZERO SPAM
                </span>
              </div>
            </form>
          ) : (
            /* Confirmation State */
            <div className="py-4 sm:py-6 text-center">
              <div className="w-14 h-14 rounded-full bg-[#00F0FF]/10 border border-[#00F0FF] mx-auto flex items-center justify-center mb-5 shadow-[0_0_30px_rgba(0,240,255,0.25)]">
                <svg
                  className="w-6 h-6 text-[#00F0FF]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black font-display uppercase tracking-tight text-white mb-2">
                SIGNAL RECEIVED.
              </h3>

              <p className="text-xs sm:text-sm text-[#00F0FF] font-mono tracking-[0.25em] uppercase mb-4">
                WELCOME TO THE ARENA, {submission.name}.
              </p>

              <p className="text-xs sm:text-sm text-[#888888] max-w-md mx-auto mb-7 leading-relaxed">
                Your early access transmission has been logged. We will send
                your launch coordinates to{" "}
                <span className="text-white">{submission.email}</span> when the
                arena unlocks.
              </p>

              {/* Operative Signal Pass */}
              <div className="bg-black/90 border border-white/15 rounded-xl p-4 sm:p-5 max-w-md mx-auto mb-7 text-left space-y-3">
                <div className="flex items-center justify-between gap-3 pb-3 border-b border-white/10 font-mono">
                  <div>
                    <span className="text-[9px] text-[#888888] block uppercase tracking-widest">
                      SIGNAL ID
                    </span>
                    <span className="text-[#00F0FF] text-base font-bold tracking-[0.2em]">
                      {submission.signalId}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopySignal}
                    className="px-3 py-1.5 rounded-lg border border-white/20 font-mono text-[10px] uppercase tracking-wider text-white hover:border-[#00F0FF] hover:text-[#00F0FF] transition-colors cursor-pointer"
                  >
                    {copied ? "COPIED" : "COPY ID"}
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-[11px]">
                  <div>
                    <span className="text-[9px] text-[#888888] block uppercase tracking-wider">
                      OPERATIVE
                    </span>
                    <span className="text-white truncate block">
                      {submission.name}
                    </span>
                  </div>
                  {submission.phone && (
                    <div>
                      <span className="text-[9px] text-[#888888] block uppercase tracking-wider">
                        PHONE
                      </span>
                      <span className="text-white truncate block">
                        {submission.phone}
                      </span>
                    </div>
                  )}
                  {submission.discoverySource && (
                    <div>
                      <span className="text-[9px] text-[#888888] block uppercase tracking-wider">
                        SOURCE
                      </span>
                      <span className="text-white truncate block">
                        {submission.discoverySource}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="font-mono text-[11px] text-[#888888] hover:text-white tracking-[0.2em] uppercase underline underline-offset-4 transition-colors cursor-pointer"
              >
                SUBMIT ANOTHER RESPONSE
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
