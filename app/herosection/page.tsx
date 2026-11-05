"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import VeghEmblem from "@/components/VeghEmblem";
import AtmosphericWeatherFX from "@/components/AtmosphericWeatherFX";

export default function SceneryHeroTestPage() {
  // Device viewport detection for responsive defaults
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const [sunCustomized, setSunCustomized] = useState<boolean>(false);

  // Layer visibility controls
  const [showSun, setShowSun] = useState(true);
  const [sunMode, setSunMode] = useState<"luminous" | "black">("luminous");
  const [sunXPercent, setSunXPercent] = useState<number>(65); // Desktop default 65%, mobile default 70%
  const [sunYPercent, setSunYPercent] = useState<number>(48); // Desktop default 48%, mobile default 25%
  const [sunScale, setSunScale] = useState<number>(310);      // Desktop default 310px, mobile default 275px
  const [showBirds, setShowBirds] = useState(true);
  const [showMountains, setShowMountains] = useState(true);
  const [showRiver, setShowRiver] = useState(true);
  const [showTrees, setShowTrees] = useState(true);
  const [sandwichMode, setSandwichMode] = useState(true); // Logo behind trees vs in front of all
  const [motionIntensity, setMotionIntensity] = useState<number>(1.0); // 0 (Off), 0.5 (Subtle), 1.0 (Standard), 1.8 (Dramatic)
  const [brandUIStyle, setBrandUIStyle] = useState<"glass" | "vignette" | "none">("glass");
  const [showControls, setShowControls] = useState(true);

  // Atmospheric Weather FX states (Anime Rain Droplets & Lightning)
  const [rainMode, setRainMode] = useState<"off" | "anime" | "cinematic" | "storm">("anime");
  const [rainSpeed, setRainSpeed] = useState<"slow" | "cinematic" | "normal">("cinematic");
  const [lightningMode, setLightningMode] = useState<"off" | "ambient" | "rare" | "dramatic">("ambient");
  const manualLightningRef = useRef<(() => void) | null>(null);
  const manualTargetStrikeRef = useRef<((forcedColor?: "cyan" | "yellow") => void) | null>(null);

  // Launching Soon Badge & Cinematic Dark Vignette States
  const [badgeState, setBadgeState] = useState<"idle" | "ignited" | "cooling">("idle");
  const [badgeColor, setBadgeColor] = useState<"cyan" | "yellow">("cyan");
  const [isVignetteActive, setIsVignetteActive] = useState<boolean>(false);
  const [vignetteDarkness, setVignetteDarkness] = useState<number>(0.85);
  const [targetStrikeProbability, setTargetStrikeProbability] = useState<number>(0.35);
  const badgeRef = useRef<HTMLDivElement | null>(null);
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

  // Detect viewport for mobile defaults
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 640;
      setIsMobile(mobile);
      if (!sunCustomized) {
        if (mobile) {
          setSunXPercent(70);
          setSunYPercent(25);
          setSunScale(275);
        } else {
          setSunXPercent(65);
          setSunYPercent(48);
          setSunScale(310);
        }
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [sunCustomized]);

  const activeSunX = sunCustomized ? sunXPercent : (isMobile ? 70 : 65);
  const activeSunY = sunCustomized ? sunYPercent : (isMobile ? 25 : 48);
  const activeSunScale = sunCustomized ? sunScale : (isMobile ? 275 : 310);

  // Smooth mouse coordinates with linear interpolation
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const targetPos = useRef({ x: 0, y: 0 });
  const currentPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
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
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Parallax offsets based on depth planes
  // Plane 0 (Sun - Deepest celestial): moves slowest
  const sunX = mousePos.x * 4 * motionIntensity;
  const sunY = mousePos.y * 2 * motionIntensity;

  // Plane 1 (Birds - High Sky): subtle flight drift
  const birdsX = mousePos.x * 12 * motionIntensity;
  const birdsY = mousePos.y * 6 * motionIntensity;

  // Plane 2 (Mountains - Deep Background): solid opaque ridge
  const mountainX = mousePos.x * 10 * motionIntensity;
  const mountainY = mousePos.y * 6 * motionIntensity;

  // Plane 3 (River - Midground): reflections
  const riverX = mousePos.x * 20 * motionIntensity;
  const riverY = mousePos.y * 12 * motionIntensity;

  // Plane 4 (Pine Trees - Foreground): moves fastest & closest
  const treeX = mousePos.x * 38 * motionIntensity;
  const treeY = mousePos.y * 22 * motionIntensity;

  // Brand Typography plane movement
  const brandX = mousePos.x * 14 * motionIntensity;
  const brandY = mousePos.y * 8 * motionIntensity;

  return (
    <main className="min-h-screen w-full bg-black text-white relative overflow-hidden select-none flex flex-col justify-between">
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

      {/* Top Navigation & Status Bar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10 px-6 py-3 flex items-center justify-between font-mono text-xs">
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-[#00F0FF] animate-pulse" />
          <span className="text-white/60 tracking-widest uppercase">
            VEGH SCENERY LAB // 5-PLANE DEPTH ENGINE
          </span>
          <span className="bg-[#00F0FF]/15 text-[#00F0FF] border border-[#00F0FF]/30 px-2 py-0.5 rounded text-[10px] font-bold">
            /herosection
          </span>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setShowControls((prev) => !prev)}
            className="text-white/70 hover:text-white transition-colors underline tracking-wider uppercase text-[11px]"
          >
            {showControls ? "Hide Controls" : "Show Controls"}
          </button>
          <Link
            href="/"
            className="text-white/60 hover:text-white transition-colors flex items-center gap-1.5 uppercase tracking-wider text-[11px]"
          >
            <span>← Back to Production</span>
          </Link>
        </div>
      </header>

      {/* Floating Testing HUD Controller */}
      {showControls && (
        <aside className="fixed top-16 right-6 z-50 w-72 bg-black/90 backdrop-blur-xl border border-white/15 rounded-xl p-4 font-mono text-xs shadow-2xl">
          <div className="flex items-center justify-between pb-2 mb-3 border-b border-white/10">
            <span className="text-[#00F0FF] font-bold tracking-wider uppercase text-[11px]">
              5-Plane Matrix Controls
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF]" />
          </div>

          {/* Layer Visibility Toggles */}
          <div className="space-y-2 mb-4">
            {/* Plane 0: Sun */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-white/80 hover:text-white cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={showSun}
                  onChange={(e) => setShowSun(e.target.checked)}
                  className="accent-[#00F0FF] cursor-pointer"
                />
                <span>Plane 0: Sun & Clouds</span>
              </label>
              <button
                onClick={() => setSunMode((prev) => (prev === "luminous" ? "black" : "luminous"))}
                className="text-[9px] px-1.5 py-0.5 rounded border border-white/20 text-white/70 hover:text-white uppercase"
              >
                {sunMode === "luminous" ? "White" : "Dark"}
              </button>
            </div>

            {/* Sun Calibration Sliders (Direct Positioning) */}
            {showSun && (
              <div className="p-2 bg-white/5 border border-white/10 rounded space-y-1.5 text-[10px]">
                <div className="flex justify-between text-white/60">
                  <span>Sun X (Horizontal):</span>
                  <span className="text-[#00F0FF] font-bold">{activeSunX}%</span>
                </div>
                <input
                  type="range"
                  min="40"
                  max="85"
                  value={activeSunX}
                  onChange={(e) => {
                    setSunCustomized(true);
                    setSunXPercent(Number(e.target.value));
                  }}
                  className="w-full accent-[#00F0FF] h-1 bg-white/20 rounded cursor-pointer"
                />
                <div className="flex justify-between text-white/60">
                  <span>Sun Y (Vertical):</span>
                  <span className="text-[#00F0FF] font-bold">{activeSunY}%</span>
                </div>
                <input
                  type="range"
                  min="15"
                  max="70"
                  value={activeSunY}
                  onChange={(e) => {
                    setSunCustomized(true);
                    setSunYPercent(Number(e.target.value));
                  }}
                  className="w-full accent-[#00F0FF] h-1 bg-white/20 rounded cursor-pointer"
                />
                <div className="flex justify-between text-white/60">
                  <span>Sun Scale:</span>
                  <span className="text-[#00F0FF] font-bold">{activeSunScale}px</span>
                </div>
                <input
                  type="range"
                  min="180"
                  max="450"
                  value={activeSunScale}
                  onChange={(e) => {
                    setSunCustomized(true);
                    setSunScale(Number(e.target.value));
                  }}
                  className="w-full accent-[#00F0FF] h-1 bg-white/20 rounded cursor-pointer"
                />
                <div className="grid grid-cols-2 gap-1 pt-1">
                  <button
                    onClick={() => {
                      setSunCustomized(true);
                      setSunXPercent(70);
                      setSunYPercent(25);
                      setSunScale(275);
                    }}
                    className="py-1 text-[9px] text-white/80 hover:text-white border border-white/20 hover:border-white/40 rounded uppercase"
                  >
                    Mobile Default (70%, 25%)
                  </button>
                  <button
                    onClick={() => {
                      setSunCustomized(true);
                      setSunXPercent(65);
                      setSunYPercent(48);
                      setSunScale(310);
                    }}
                    className="py-1 text-[9px] text-[#00F0FF] border border-[#00F0FF]/30 hover:bg-[#00F0FF]/10 rounded uppercase"
                  >
                    Desktop (65%, 48%)
                  </button>
                </div>
                <button
                  onClick={() => setSunCustomized(false)}
                  className="w-full mt-1 py-0.5 text-[8.5px] text-white/50 hover:text-white border border-white/10 rounded uppercase"
                >
                  Auto-Responsive (Current: {isMobile ? "Mobile Mode" : "Desktop Mode"})
                </button>
              </div>
            )}

            {/* Plane 1: Birds */}
            <label className="flex items-center justify-between text-white/80 hover:text-white cursor-pointer select-none">
              <span>Plane 1: Soaring Birds</span>
              <input
                type="checkbox"
                checked={showBirds}
                onChange={(e) => setShowBirds(e.target.checked)}
                className="accent-[#00F0FF] cursor-pointer"
              />
            </label>

            {/* Plane 2: Mountains */}
            <label className="flex items-center justify-between text-white/80 hover:text-white cursor-pointer select-none">
              <span>Plane 2: Mountain Ridge (Opaque)</span>
              <input
                type="checkbox"
                checked={showMountains}
                onChange={(e) => setShowMountains(e.target.checked)}
                className="accent-[#00F0FF] cursor-pointer"
              />
            </label>

            {/* Plane 3: River */}
            <label className="flex items-center justify-between text-white/80 hover:text-white cursor-pointer select-none">
              <span>Plane 3: River Reflections</span>
              <input
                type="checkbox"
                checked={showRiver}
                onChange={(e) => setShowRiver(e.target.checked)}
                className="accent-[#00F0FF] cursor-pointer"
              />
            </label>

            {/* Plane 4: Trees */}
            <label className="flex items-center justify-between text-white/80 hover:text-white cursor-pointer select-none">
              <span>Plane 4: Pine Forest (Front)</span>
              <input
                type="checkbox"
                checked={showTrees}
                onChange={(e) => setShowTrees(e.target.checked)}
                className="accent-[#00F0FF] cursor-pointer"
              />
            </label>
          </div>

          {/* Depth Mode: Sandwich vs Front */}
          <div className="pt-2 mb-3 border-t border-white/10">
            <span className="text-white/50 text-[10px] uppercase block mb-1.5">
              Brand Depth Placement
            </span>
            <button
              onClick={() => setSandwichMode((prev) => !prev)}
              className={`w-full py-1.5 px-2 rounded text-[11px] font-bold border transition-all ${
                sandwichMode
                  ? "bg-[#00F0FF]/15 border-[#00F0FF] text-[#00F0FF]"
                  : "bg-white/5 border-white/20 text-white/70"
              }`}
            >
              {sandwichMode
                ? "★ Sandwich Mode (Behind Trees)"
                : "Standard Overlay (In Front)"}
            </button>
          </div>

          {/* Brand Background Separation UI Style */}
          <div className="pt-2 mb-4 border-t border-white/10">
            <span className="text-white/50 text-[10px] uppercase block mb-1.5">
              Brand Background Separation
            </span>
            <div className="grid grid-cols-3 gap-1">
              {[
                { id: "glass", label: "Glass" },
                { id: "vignette", label: "Vignette" },
                { id: "none", label: "None" },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setBrandUIStyle(item.id as "glass" | "vignette" | "none")}
                  className={`py-1 text-[10px] rounded border transition-colors ${
                    brandUIStyle === item.id
                      ? "bg-[#00F0FF]/20 border-[#00F0FF] text-[#00F0FF] font-bold"
                      : "bg-white/5 border-white/15 text-white/60 hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Atmospheric Anime Weather FX Controls */}
          <div className="pt-2 mb-3 border-t border-white/10">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[#00F0FF] text-[10px] uppercase font-bold tracking-wider">
                Anime Weather FX
              </span>
              <button
                onClick={() => manualLightningRef.current?.()}
                className="text-[9px] px-2 py-0.5 rounded bg-[#00F0FF]/15 border border-[#00F0FF]/40 text-[#00F0FF] hover:bg-[#00F0FF]/25 font-bold uppercase transition-all"
              >
                ⚡ Strike
              </button>
            </div>

            {/* Rain Drops Mode */}
            <div className="mb-2">
              <div className="flex justify-between text-[9px] text-white/50 uppercase mb-1">
                <span>Rain Drops</span>
                <span className="text-white/80">{rainMode}</span>
              </div>
              <div className="grid grid-cols-4 gap-1">
                {(["off", "anime", "cinematic", "storm"] as const).map((mode) => (
                  <button
                    key={mode}
                    onClick={() => setRainMode(mode)}
                    className={`py-0.5 text-[9px] rounded border capitalize transition-colors ${
                      rainMode === mode
                        ? "bg-white text-black font-bold border-white"
                        : "bg-white/5 border-white/15 text-white/60 hover:text-white"
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            {/* Rain Speed */}
            <div className="mb-2">
              <div className="flex justify-between text-[9px] text-white/50 uppercase mb-1">
                <span>Drop Speed</span>
                <span className="text-white/80">{rainSpeed}</span>
              </div>
              <div className="grid grid-cols-3 gap-1">
                {(["slow", "cinematic", "normal"] as const).map((spd) => (
                  <button
                    key={spd}
                    onClick={() => setRainSpeed(spd)}
                    className={`py-0.5 text-[9px] rounded border capitalize transition-colors ${
                      rainSpeed === spd
                        ? "bg-[#00F0FF]/20 border-[#00F0FF] text-[#00F0FF] font-bold"
                        : "bg-white/5 border-white/15 text-white/60 hover:text-white"
                    }`}
                  >
                    {spd}
                  </button>
                ))}
              </div>
            </div>

            {/* Lightning Mode */}
            <div className="mb-2">
              <div className="flex justify-between text-[9px] text-white/50 uppercase mb-1">
                <span>Ambient Lightning</span>
                <span className="text-white/80">{lightningMode}</span>
              </div>
              <div className="grid grid-cols-4 gap-1">
                {(["off", "rare", "ambient", "dramatic"] as const).map((lmode) => (
                  <button
                    key={lmode}
                    onClick={() => setLightningMode(lmode)}
                    className={`py-0.5 text-[9px] rounded border capitalize transition-colors ${
                      lightningMode === lmode
                        ? "bg-[#00F0FF]/20 border-[#00F0FF] text-[#00F0FF] font-bold"
                        : "bg-white/5 border-white/15 text-white/60 hover:text-white"
                    }`}
                  >
                    {lmode}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Launching Soon Kinetic Engine HUD */}
          <div className="pt-2 mb-3 border-t border-white/10">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[#00F0FF] text-[10px] font-bold uppercase tracking-wider">
                ⚡ Launching Soon Engine
              </span>
              <div className="flex gap-1">
                <button
                  onClick={() => manualTargetStrikeRef.current?.("cyan")}
                  className="px-1.5 py-0.5 bg-[#00F0FF] text-black font-bold text-[8.5px] rounded uppercase hover:bg-white transition-all shadow-[0_0_8px_#00F0FF]"
                  title="Force Cyan Lightning Strike"
                >
                  Cyan
                </button>
                <button
                  onClick={() => manualTargetStrikeRef.current?.("yellow")}
                  className="px-1.5 py-0.5 bg-[#FFE600] text-black font-bold text-[8.5px] rounded uppercase hover:bg-white transition-all shadow-[0_0_8px_#FFE600]"
                  title="Force Rare Yellow Lightning Strike"
                >
                  Yellow
                </button>
              </div>
            </div>

            <div className="flex justify-between items-center text-[9px] text-white/50 mb-1">
              <span>Badge State</span>
              <span
                className={`font-mono font-bold uppercase ${
                  badgeState === "ignited"
                    ? badgeColor === "yellow"
                      ? "text-[#FFE600]"
                      : "text-[#00F0FF]"
                    : badgeState === "cooling"
                    ? badgeColor === "yellow"
                      ? "text-yellow-200"
                      : "text-cyan-300"
                    : "text-white/60"
                }`}
              >
                [{badgeState}] {badgeState !== "idle" ? `(${badgeColor})` : "(Clickable)"}
              </span>
            </div>

            <div className="flex justify-between items-center text-[9px] text-white/50 mb-1">
              <span>Target Strike Rate</span>
              <span className="text-white/80">
                {Math.round(targetStrikeProbability * 100)}%
              </span>
            </div>
            <div className="grid grid-cols-4 gap-1 mb-2">
              {[0, 0.35, 0.70, 1.0].map((rate) => (
                <button
                  key={rate}
                  onClick={() => setTargetStrikeProbability(rate)}
                  className={`py-0.5 text-[9px] rounded border transition-colors ${
                    targetStrikeProbability === rate
                      ? "bg-[#00F0FF]/20 border-[#00F0FF] text-[#00F0FF] font-bold"
                      : "bg-white/5 border-white/15 text-white/60 hover:text-white"
                  }`}
                >
                  {rate === 0 ? "0%" : `${Math.round(rate * 100)}%`}
                </button>
              ))}
            </div>

            <div className="flex justify-between items-center text-[9px] text-white/50 mb-1">
              <span>Vignette Darkness</span>
              <span className="text-white/80">
                {Math.round(vignetteDarkness * 100)}%
              </span>
            </div>
            <div className="grid grid-cols-3 gap-1">
              {[0.5, 0.75, 0.90].map((dark) => (
                <button
                  key={dark}
                  onClick={() => setVignetteDarkness(dark)}
                  className={`py-0.5 text-[9px] rounded border transition-colors ${
                    vignetteDarkness === dark
                      ? "bg-[#00F0FF]/20 border-[#00F0FF] text-[#00F0FF] font-bold"
                      : "bg-white/5 border-white/15 text-white/60 hover:text-white"
                  }`}
                >
                  {dark === 0.5 ? "50%" : dark === 0.75 ? "75%" : "90%"}
                </button>
              ))}
            </div>
          </div>

          {/* Motion Intensity Knobs */}
          <div className="pt-2 border-t border-white/10">
            <div className="flex justify-between items-center mb-1 text-[10px] text-white/50 uppercase">
              <span>Parallax Intensity</span>
              <span className="text-[#00F0FF]">{motionIntensity.toFixed(1)}x</span>
            </div>
            <div className="grid grid-cols-4 gap-1">
              {[0, 0.5, 1.0, 1.8].map((val) => (
                <button
                  key={val}
                  onClick={() => setMotionIntensity(val)}
                  className={`py-1 text-[10px] rounded border transition-colors ${
                    motionIntensity === val
                      ? "bg-white text-black font-bold border-white"
                      : "bg-white/5 border-white/15 text-white/60 hover:text-white"
                  }`}
                >
                  {val === 0 ? "Off" : `${val}x`}
                </button>
              ))}
            </div>
          </div>
        </aside>
      )}

      {/* ============================================================== */}
      {/* 5-PLANE SCENERY PARALLAX STAGE                                  */}
      {/* ============================================================== */}
      <div className="relative w-full h-screen overflow-hidden flex items-center justify-center">
        {/* Ambient Top Dusk Gradient / Sky Glow */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#080B10] via-[#050608] to-black pointer-events-none z-0" />

        {/* Atmospheric Weather FX Engine (Anime Rain Droplets & Lightning) */}
        <AtmosphericWeatherFX
          rainMode={rainMode}
          rainSpeed={rainSpeed}
          lightningMode={lightningMode}
          manualTriggerRef={manualLightningRef}
          manualTargetStrikeRef={manualTargetStrikeRef}
          getTargetPoint={getBadgeTarget}
          targetStrikeProbability={targetStrikeProbability}
          onTargetStrikeImpact={handleTargetStrikeImpact}
        />

        {/* ------------------------------------------------------------ */}
        {/* PLANE 0 (CELESTIAL): Sun with Wispy Clouds                     */}
        {/* Mobile default: top-right sky (70% X, 25% Y)                  */}
        {/* Desktop default: behind mountain right shoulder (65% X, 48% Y) */}
        {/* Rendered at z-5 strictly behind Plane 2 Mountains (z-10)      */}
        {/* ------------------------------------------------------------ */}
        {showSun && (
          <div
            className={`absolute pointer-events-none will-change-transform z-5 flex items-center justify-center ${
              !sunCustomized
                ? "left-[70%] top-[25%] sm:left-[65%] sm:top-[48%]"
                : ""
            }`}
            style={{
              ...(sunCustomized
                ? { left: `${activeSunX}%`, top: `${activeSunY}%` }
                : {}),
              transform: `translate3d(calc(-50% + ${sunX}px), calc(-50% + ${sunY}px), 0)`,
              transition: motionIntensity === 0 ? "transform 0.4s ease-out" : "none",
            }}
          >
            {/* Ambient Sun Corona Glow */}
            <div
              className={`absolute rounded-full blur-3xl pointer-events-none ${
                sunMode === "luminous" ? "bg-white/15" : "bg-[#00F0FF]/10"
              }`}
              style={{
                width: `${activeSunScale * 1.15}px`,
                height: `${activeSunScale * 1.15}px`,
              }}
            />

            <img
              src={sunMode === "luminous" ? "/hero/sun_luminous.png" : "/hero/sun.png"}
              alt="Sun with Wispy Cloud Streaks"
              style={{
                width: `${activeSunScale}px`,
                maxWidth: `${activeSunScale}px`,
              }}
              className={`h-auto object-contain filter ${
                sunMode === "luminous"
                  ? "drop-shadow(0 0 45px rgba(255,255,255,0.45)) opacity-95"
                  : "drop-shadow(0 0 30px rgba(0,240,255,0.25)) opacity-90"
              }`}
            />
          </div>
        )}

        {/* ------------------------------------------------------------ */}
        {/* PLANE 1 (AVIAN): Soaring Birds Flock (Upper-Right Box)       */}
        {/* Positioned in the upper-right sky box (68% X, 17% Y)         */}
        {/* Clean asset with 0 gradients and compact realistic scale     */}
        {/* ------------------------------------------------------------ */}
        {showBirds && (
          <div
            className="absolute pointer-events-none will-change-transform z-8 flex items-center justify-center"
            style={{
              left: "68%",
              top: "17%",
              transform: `translate3d(calc(-50% + ${birdsX}px), calc(-50% + ${birdsY}px), 0)`,
              transition: motionIntensity === 0 ? "transform 0.4s ease-out" : "none",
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
        )}

        {/* ------------------------------------------------------------ */}
        {/* PLANE 2 (BACK): Misty Layered Mountain Peaks (100% OPAQUE)   */}
        {/* Responsive: Height-scaled & peak-centered on mobile (< md)    */}
        {/* ------------------------------------------------------------ */}
        {showMountains && (
          <div
            className="absolute inset-x-0 bottom-0 pointer-events-none will-change-transform z-10 flex items-end justify-center overflow-hidden h-[48vh] sm:h-[55vh] md:h-auto"
            style={{
              transform: `translate3d(${mountainX}px, ${mountainY}px, 0) scale(1.04)`,
              transition: motionIntensity === 0 ? "transform 0.4s ease-out" : "none",
            }}
          >
            <img
              src="/hero/mountains.png"
              alt="Misty Layered Mountain Peaks"
              className="h-full w-auto min-w-[1200px] sm:min-w-[1600px] md:w-full md:max-w-[2400px] md:max-h-[75vh] max-w-none object-cover object-bottom relative left-1/2 -translate-x-[54%] md:left-0 md:translate-x-0 filter contrast-110 drop-shadow(0 0 40px rgba(0,0,0,0.8)) opacity-100"
            />
          </div>
        )}

        {/* ------------------------------------------------------------ */}
        {/* BRAND IDENTITY (CAN BE SANDWICHED OR OVERLAYED)             */}
        {/* ------------------------------------------------------------ */}
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none will-change-transform -translate-y-6 sm:-translate-y-2 md:translate-y-0 ${
            sandwichMode ? "z-25" : "z-40"
          }`}
          style={{
            transform: `translate3d(${brandX}px, ${brandY}px, 0)`,
            transition: motionIntensity === 0 ? "transform 0.4s ease-out" : "none",
          }}
        >
          {/* Subtle Brand Background Separation UI Card / Frame */}
          <div className="relative flex flex-col items-center px-4 py-3 sm:px-8 sm:py-5 md:px-12 md:py-7">
            {/* Style: Glass Frame with Micro Corner Accents */}
            {brandUIStyle === "glass" && (
              <>
                <div className="absolute inset-0 rounded-2xl bg-black/40 backdrop-blur-[5px] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.9)] pointer-events-none -z-10" />
                {/* Minimalist Micro Corner Accents */}
                <div className="absolute top-2.5 left-2.5 w-3 h-3 border-t border-l border-[#00F0FF]/40 pointer-events-none" />
                <div className="absolute top-2.5 right-2.5 w-3 h-3 border-t border-r border-[#00F0FF]/40 pointer-events-none" />
                <div className="absolute bottom-2.5 left-2.5 w-3 h-3 border-b border-l border-[#00F0FF]/40 pointer-events-none" />
                <div className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b border-r border-[#00F0FF]/40 pointer-events-none" />
              </>
            )}

            {/* Style: Atmospheric Vignette */}
            {brandUIStyle === "vignette" && (
              <div className="absolute inset-0 -inset-x-12 rounded-full bg-[radial-gradient(ellipse_at_center,_rgba(0,0,0,0.75)_0%,_rgba(0,0,0,0.3)_50%,_transparent_75%)] blur-2xl pointer-events-none -z-10" />
            )}

            {/* Centered Master Emblem (Natural Contrast, No Intense Aura) */}
            <div className="w-[115px] h-[115px] sm:w-[160px] sm:h-[160px] md:w-[220px] md:h-[220px] mb-2 sm:mb-3 md:mb-5 flex justify-center items-center mx-auto filter drop-shadow(0 4px 18px rgba(0,0,0,0.9))">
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

            {/* Primary Tagline: Subtle White Gradient & Matching Subtle Cyan Gradient (Zero Heavy Glow) */}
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
            opacity: isVignetteActive ? vignetteDarkness : 0,
            background:
              "radial-gradient(ellipse 55% 45% at 50% 50%, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.7) 45%, rgba(0,0,0,0.95) 90%)",
          }}
        />

        {/* ------------------------------------------------------------ */}
        {/* PLANE 3 (MIDDLE): Monochrome Mountain River Reflection        */}
        {/* ------------------------------------------------------------ */}
        {showRiver && (
          <div
            className="absolute inset-x-0 bottom-0 pointer-events-none will-change-transform z-20 flex items-end justify-center overflow-hidden h-[43vh] sm:h-[50vh] md:h-auto"
            style={{
              transform: `translate3d(${riverX}px, ${riverY}px, 0) scale(1.06)`,
              transition: motionIntensity === 0 ? "transform 0.4s ease-out" : "none",
            }}
          >
            <img
              src="/hero/river.png"
              alt="Monochrome Mountain River Reflection"
              className="h-full w-auto min-w-[1200px] sm:min-w-[1600px] md:w-full md:max-w-[2400px] md:max-h-[65vh] max-w-none object-cover object-bottom relative left-1/2 -translate-x-1/2 md:left-0 md:translate-x-0 filter brightness-105 contrast-110"
            />
          </div>
        )}

        {/* ------------------------------------------------------------ */}
        {/* PLANE 4 (FOREGROUND): Black Pine Forest Silhouette in Valley */}
        {/* ------------------------------------------------------------ */}
        {showTrees && (
          <div
            className="absolute inset-x-0 bottom-0 pointer-events-none will-change-transform z-30 flex items-end justify-center overflow-hidden h-[41vh] sm:h-[48vh] md:h-auto"
            style={{
              transform: `translate3d(${treeX}px, ${treeY}px, 0) scale(1.08)`,
              transition: motionIntensity === 0 ? "transform 0.4s ease-out" : "none",
            }}
          >
            <img
              src="/hero/trees.png"
              alt="Black Pine Forest Silhouette in Valley"
              className="h-full w-auto min-w-[1250px] sm:min-w-[1650px] md:w-full md:max-w-[2400px] md:max-h-[58vh] max-w-none object-cover object-bottom relative left-1/2 -translate-x-1/2 md:left-0 md:translate-x-0 filter drop-shadow(0 -15px 30px rgba(0,0,0,0.95))"
            />
          </div>
        )}

        {/* Bottom Vignette to merge seamlessly into black base */}
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black via-black/80 to-transparent pointer-events-none z-35" />
      </div>

      {/* Bottom Telemetry Status Line */}
      <footer className="fixed bottom-4 left-6 right-6 z-40 flex items-center justify-between font-mono text-[11px] tracking-[0.25em] text-white/50 uppercase pointer-events-none">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF]" />
          <span>DEPTH MATRIX: [ P0: SUN // P1: BIRDS // P2: MTNS // P3: RIVER // P4: TREES ]</span>
        </div>
        <div className="hidden sm:block">
          <span>PARALLAX DRIFT: X: {mousePos.x.toFixed(2)} | Y: {mousePos.y.toFixed(2)}</span>
        </div>
      </footer>
    </main>
  );
}
