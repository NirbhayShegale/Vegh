"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import VeghEmblem from "./VeghEmblem";
import AtmosphericWeatherFX from "./AtmosphericWeatherFX";

interface HeroSectionProps {
  onExploreClick?: () => void;
  onEarlyAccessClick?: () => void;
}

export default function HeroSection({
  onExploreClick,
  onEarlyAccessClick,
}: HeroSectionProps) {
  // Device viewport detection for responsive defaults
  const [isMobile, setIsMobile] = useState<boolean>(false);

  // Launching Soon Badge & Cinematic Dark Vignette States
  const [badgeState, setBadgeState] = useState<"idle" | "ignited" | "cooling">("idle");
  const [badgeColor, setBadgeColor] = useState<"cyan" | "yellow">("cyan");
  const [isVignetteActive, setIsVignetteActive] = useState<boolean>(false);
  const badgeRef = useRef<HTMLButtonElement | null>(null);
  const manualTargetStrikeRef = useRef<((forcedColor?: "cyan" | "yellow") => void) | null>(null);
  const isCooldownLocked = useRef<boolean>(false);

  // Calculate pixel-exact viewport center of the badge for canvas lightning targeting
  const getBadgeTarget = useCallback(() => {
    if (!badgeRef.current) return null;
    const rect = badgeRef.current.getBoundingClientRect();
    return {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };
  }, []);

  // Kinetic lightning impact handler with extended shine time
  const handleTargetStrikeImpact = useCallback((color: "cyan" | "yellow" = "cyan") => {
    setBadgeColor(color);
    setBadgeState("ignited");
    setIsVignetteActive(true);

    // Extended peak shine hold: 2200ms
    setTimeout(() => {
      setBadgeState("cooling");
      setIsVignetteActive(false);
    }, 2200);

    // Smooth transition back to stealth black: 1800ms later (total 4000ms)
    setTimeout(() => {
      setBadgeState("idle");
      isCooldownLocked.current = false;
    }, 4000);
  }, []);

  // Interactive Click-to-Strike with cooldown timeout protection
  const handleBadgeClick = useCallback(() => {
    if (isCooldownLocked.current || badgeState !== "idle") return;
    isCooldownLocked.current = true;
    manualTargetStrikeRef.current?.();
  }, [badgeState]);

  // Smooth mouse coordinates with linear interpolation
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const targetPos = useRef({ x: 0, y: 0 });
  const currentPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 640);
    };
    handleResize();
    window.addEventListener("resize", handleResize);

    const handleMouseMove = (e: MouseEvent) => {
      // Normalized coordinates from -1 to 1 centered on viewport
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      targetPos.current = { x: nx, y: ny };
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    let animationFrameId: number;
    const updateMotion = () => {
      // Smooth LERP (Factor = 0.06 for buttery damping)
      currentPos.current.x += (targetPos.current.x - currentPos.current.x) * 0.06;
      currentPos.current.y += (targetPos.current.y - currentPos.current.y) * 0.06;

      setMousePos({
        x: currentPos.current.x,
        y: currentPos.current.y,
      });

      animationFrameId = requestAnimationFrame(updateMotion);
    };

    animationFrameId = requestAnimationFrame(updateMotion);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Parallax offsets based on depth planes (Intensity: 1.0x standard)
  const sunX = mousePos.x * 4;
  const sunY = mousePos.y * 2;
  const birdsX = mousePos.x * 12;
  const birdsY = mousePos.y * 6;
  const mountainX = mousePos.x * 10;
  const mountainY = mousePos.y * 6;
  const brandX = mousePos.x * 14;
  const brandY = mousePos.y * 8;
  const riverX = mousePos.x * 20;
  const riverY = mousePos.y * 12;
  const treeX = mousePos.x * 38;
  const treeY = mousePos.y * 22;

  // Configuration Presets (From Approved Test HUD Settings):
  // - Brand Background Separation: Glass Card
  // - Anime Weather FX: Rain: Off | Speed: Normal | Lightning: Dramatic
  // - Parallax Intensity: 1.0x
  // - Brand Placement: Sandwich Mode (Behind foreground trees, in front of mountains)
  const activeSunScale = isMobile ? 275 : 310;

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full bg-black text-white overflow-hidden select-none flex flex-col justify-center items-center"
    >
      {/* Flight Glide Animation Styles */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes birdGlide {
          0%, 100% {
            transform: translate3d(0, 0, 0);
          }
          50% {
            transform: translate3d(10px, -6px, 0);
          }
        }
        .animate-bird-glide {
          animation: birdGlide 9s ease-in-out infinite;
        }
      `}} />

      {/* ============================================================== */}
      {/* 5-PLANE SCENERY PARALLAX STAGE                                  */}
      {/* ============================================================== */}
      <div className="relative w-full h-screen overflow-hidden flex items-center justify-center">
        {/* Ambient Top Dusk Gradient / Sky Glow */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#080B10] via-[#050608] to-black pointer-events-none z-0" />

        {/* Atmospheric Weather FX Engine (Config: Rain Off, Dramatic Ambient Lightning + Targeted Strike) */}
        <AtmosphericWeatherFX
          rainMode="off"
          rainSpeed="normal"
          lightningMode="dramatic"
          manualTargetStrikeRef={manualTargetStrikeRef}
          getTargetPoint={getBadgeTarget}
          targetStrikeProbability={0.35}
          onTargetStrikeImpact={handleTargetStrikeImpact}
        />

        {/* ------------------------------------------------------------ */}
        {/* PLANE 0 (CELESTIAL): Sun with Wispy Clouds                     */}
        {/* Mobile default: top-right sky (70% X, 25% Y)                  */}
        {/* Desktop default: behind mountain right shoulder (65% X, 48% Y) */}
        {/* Rendered at z-5 strictly behind Plane 2 Mountains (z-10)      */}
        {/* ------------------------------------------------------------ */}
        <div
          className="absolute pointer-events-none will-change-transform z-5 flex items-center justify-center left-[70%] top-[25%] sm:left-[65%] sm:top-[48%]"
          style={{
            transform: `translate3d(calc(-50% + ${sunX}px), calc(-50% + ${sunY}px), 0)`,
          }}
        >
          {/* Ambient Sun Corona Glow */}
          <div
            className="absolute rounded-full blur-3xl pointer-events-none bg-white/15"
            style={{
              width: `${activeSunScale * 1.15}px`,
              height: `${activeSunScale * 1.15}px`,
            }}
          />

          <img
            src="/hero/sun_luminous.png"
            alt="Sun with Wispy Cloud Streaks"
            style={{
              width: `${activeSunScale}px`,
              maxWidth: `${activeSunScale}px`,
            }}
            className="h-auto object-contain filter drop-shadow(0 0 45px rgba(255,255,255,0.45)) opacity-95"
          />
        </div>

        {/* ------------------------------------------------------------ */}
        {/* PLANE 1 (AVIAN): Soaring Birds Flock (Upper-Right Box)       */}
        {/* Clean asset with 0 gradients and compact realistic scale     */}
        {/* ------------------------------------------------------------ */}
        <div
          className="absolute pointer-events-none will-change-transform z-8 flex items-center justify-center left-[68%] top-[17%]"
          style={{
            transform: `translate3d(calc(-50% + ${birdsX}px), calc(-50% + ${birdsY}px), 0)`,
          }}
        >
          <div className="animate-bird-glide w-full flex justify-center">
            <img
              src="/hero/birds.png"
              alt="Flock of Soaring Black Birds"
              className="w-[180px] sm:w-[230px] md:w-[270px] max-w-[300px] h-auto object-contain filter drop-shadow(0 4px 10px rgba(0,0,0,0.85)) opacity-95"
            />
          </div>
        </div>

        {/* ------------------------------------------------------------ */}
        {/* PLANE 2 (BACK): Misty Layered Mountain Peaks (100% OPAQUE)   */}
        {/* Responsive: Height-scaled & peak-centered on mobile (< md)    */}
        {/* ------------------------------------------------------------ */}
        <div
          className="absolute inset-x-0 bottom-0 pointer-events-none will-change-transform z-10 flex items-end justify-center overflow-hidden h-[48vh] sm:h-[55vh] md:h-auto"
          style={{
            transform: `translate3d(${mountainX}px, ${mountainY}px, 0) scale(1.04)`,
          }}
        >
          <img
            src="/hero/mountains.png"
            alt="Misty Layered Mountain Peaks"
            className="h-full w-auto min-w-[1200px] sm:min-w-[1600px] md:w-full md:max-w-[2400px] md:max-h-[75vh] max-w-none object-cover object-bottom relative left-1/2 -translate-x-[54%] md:left-0 md:translate-x-0 filter contrast-110 drop-shadow(0 0 40px rgba(0,0,0,0.8)) opacity-100"
          />
        </div>

        {/* ------------------------------------------------------------ */}
        {/* BRAND IDENTITY (SANDWICHED: In front of mountains, behind trees) */}
        {/* ------------------------------------------------------------ */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none will-change-transform -translate-y-6 sm:-translate-y-2 md:translate-y-0 z-25"
          style={{
            transform: `translate3d(${brandX}px, ${brandY}px, 0)`,
          }}
        >
          {/* Subtle Brand Background Separation UI Glass Card */}
          <div className="relative flex flex-col items-center px-4 py-3 sm:px-8 sm:py-5 md:px-12 md:py-7">
            <div className="absolute inset-0 rounded-2xl bg-black/40 backdrop-blur-[5px] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.9)] pointer-events-none -z-10" />

            {/* Minimalist Micro Corner Accents */}
            <div className="absolute top-2.5 left-2.5 w-3 h-3 border-t border-l border-[#00F0FF]/40 pointer-events-none" />
            <div className="absolute top-2.5 right-2.5 w-3 h-3 border-t border-r border-[#00F0FF]/40 pointer-events-none" />
            <div className="absolute bottom-2.5 left-2.5 w-3 h-3 border-b border-l border-[#00F0FF]/40 pointer-events-none" />
            <div className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b border-r border-[#00F0FF]/40 pointer-events-none" />

            {/* Centered Master Emblem (Natural Contrast) */}
            <div className="w-[115px] h-[115px] sm:w-[160px] sm:h-[160px] md:w-[220px] md:h-[220px] mb-2 sm:mb-3 md:mb-5 flex justify-center items-center mx-auto filter drop-shadow(0 4px 18px rgba(0,0,0,0.9)) pointer-events-auto">
              <VeghEmblem
                size={220}
                className="w-full h-full max-w-[220px] max-h-[220px]"
                isIgnited={true}
                interactive={true}
              />
            </div>

            {/* App Title with Subtle Metallic Highlight Gradient */}
            <h1 className="text-5xl sm:text-7xl md:text-9xl lg:text-[10.5rem] font-black font-display uppercase tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white via-[#f0f0f0] to-[#8c8c8c] leading-none drop-shadow-[0_12px_24px_rgba(0,0,0,0.95)]">
              VEGH
            </h1>

            {/* Primary Tagline: Subtle White Gradient & Matching Subtle Cyan Gradient */}
            <p className="text-2xl sm:text-4xl md:text-6xl lg:text-7xl font-black font-display uppercase tracking-tight mt-1.5 sm:mt-2 md:mt-3 leading-none drop-shadow-[0_6px_14px_rgba(0,0,0,0.9)]">
              <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-[#f0f0f0] to-[#9c9c9c]">
                BE{" "}
              </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-b from-[#8cf7ff] via-[#00F0FF] to-[#009bb0]">
                VAGUE.
              </span>
            </p>

            {/* Supporting Tagline Flanked by Minimalist Hairlines */}
            <div className="flex items-center gap-2 sm:gap-4 mt-2.5 sm:mt-3 md:mt-5 select-none">
              <div className="w-4 sm:w-10 h-[1px] bg-gradient-to-r from-transparent to-white/40" />
              <p className="font-mono text-[9.5px] sm:text-xs md:text-sm tracking-[0.25em] sm:tracking-[0.3em] uppercase text-white font-medium drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                THE WORLD IS YOUR UNFINISHED MAP.
              </p>
              <div className="w-4 sm:w-10 h-[1px] bg-gradient-to-l from-transparent to-white/40" />
            </div>

            {/* Minimalist 6px Launching Soon Element (Interactive Click-to-Strike) */}
            <button
              type="button"
              ref={badgeRef}
              onClick={handleBadgeClick}
              title={badgeState === "idle" ? "Click to summon lightning strike" : undefined}
              className={`relative inline-flex items-center justify-center px-3.5 py-1 sm:px-4 sm:py-1.5 rounded-[6px] font-display text-[11px] sm:text-xs font-semibold tracking-wide select-none transition-all duration-300 mt-3 sm:mt-4 md:mt-5 pointer-events-auto ${
                badgeState === "ignited"
                  ? badgeColor === "yellow"
                    ? "bg-[#FFE600] text-black shadow-[0_0_35px_#FFE600,0_0_75px_rgba(255,230,0,0.85)] scale-[1.05] cursor-default"
                    : "bg-[#00F0FF] text-black shadow-[0_0_35px_#00F0FF,0_0_70px_rgba(0,240,255,0.85)] scale-[1.04] cursor-default"
                  : badgeState === "cooling"
                  ? badgeColor === "yellow"
                    ? "bg-[#ffea40] text-black shadow-[0_0_24px_rgba(255,230,0,0.5)] transition-colors duration-1000 cursor-default"
                    : "bg-[#00e1f0] text-black shadow-[0_0_20px_rgba(0,240,255,0.5)] transition-colors duration-1000 cursor-default"
                  : "bg-black/75 text-white/90 border border-white/15 backdrop-blur-md shadow-[0_4px_16px_rgba(0,0,0,0.6)] cursor-pointer hover:border-[#00F0FF]/60 hover:shadow-[0_0_15px_rgba(0,240,255,0.3)] hover:scale-[1.02] active:scale-95"
              }`}
            >
              launching soon v.01
            </button>
          </div>
        </div>

        {/* Dynamic Dark Vignette Layer (Dims scenery when lightning strikes badge) */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-700 ease-out z-23"
          style={{
            opacity: isVignetteActive ? 0.85 : 0,
            background:
              "radial-gradient(ellipse 55% 45% at 50% 50%, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.7) 45%, rgba(0,0,0,0.95) 90%)",
          }}
        />

        {/* ------------------------------------------------------------ */}
        {/* PLANE 3 (MIDDLE): Monochrome Mountain River Reflection        */}
        {/* ------------------------------------------------------------ */}
        <div
          className="absolute inset-x-0 bottom-0 pointer-events-none will-change-transform z-20 flex items-end justify-center overflow-hidden h-[43vh] sm:h-[50vh] md:h-auto"
          style={{
            transform: `translate3d(${riverX}px, ${riverY}px, 0) scale(1.06)`,
          }}
        >
          <img
            src="/hero/river.png"
            alt="Monochrome Mountain River Reflection"
            className="h-full w-auto min-w-[1200px] sm:min-w-[1600px] md:w-full md:max-w-[2400px] md:max-h-[65vh] max-w-none object-cover object-bottom relative left-1/2 -translate-x-1/2 md:left-0 md:translate-x-0 filter brightness-105 contrast-110"
          />
        </div>

        {/* ------------------------------------------------------------ */}
        {/* PLANE 4 (FOREGROUND): Black Pine Forest Silhouette in Valley */}
        {/* ------------------------------------------------------------ */}
        <div
          className="absolute inset-x-0 bottom-0 pointer-events-none will-change-transform z-30 flex items-end justify-center overflow-hidden h-[41vh] sm:h-[48vh] md:h-auto"
          style={{
            transform: `translate3d(${treeX}px, ${treeY}px, 0) scale(1.08)`,
          }}
        >
          <img
            src="/hero/trees.png"
            alt="Black Pine Forest Silhouette in Valley"
            className="h-full w-auto min-w-[1250px] sm:min-w-[1650px] md:w-full md:max-w-[2400px] md:max-h-[58vh] max-w-none object-cover object-bottom relative left-1/2 -translate-x-1/2 md:left-0 md:translate-x-0 filter drop-shadow(0 -15px 30px rgba(0,0,0,0.95))"
          />
        </div>

        {/* Bottom Vignette to merge seamlessly into black base */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black via-black/80 to-transparent pointer-events-none z-35" />
      </div>

      {/* Sleek Scroll Down Cue */}
      {onExploreClick && (
        <button
          onClick={onExploreClick}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-1.5 text-white/50 hover:text-white transition-colors cursor-pointer group pointer-events-auto"
          aria-label="Scroll to App Showcase"
        >
          <span className="font-mono text-[9px] tracking-[0.25em] uppercase text-white/40 group-hover:text-white/80 transition-colors">
            EXPEDITION // SCROLL
          </span>
          <div className="w-4 h-6 rounded-full border border-white/20 flex items-start justify-center p-1">
            <span className="w-1 h-1.5 rounded-full bg-[#00F0FF] animate-bounce" />
          </div>
        </button>
      )}
    </section>
  );
}
