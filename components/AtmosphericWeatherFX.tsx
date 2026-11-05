"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";

export interface AtmosphericWeatherFXProps {
  rainMode?: "off" | "anime" | "cinematic" | "storm";
  rainSpeed?: "slow" | "cinematic" | "normal";
  lightningMode?: "off" | "ambient" | "rare" | "dramatic";
  manualTriggerRef?: React.MutableRefObject<(() => void) | null>;
  manualTargetStrikeRef?: React.MutableRefObject<((forcedColor?: "cyan" | "yellow") => void) | null>;
  getTargetPoint?: () => { x: number; y: number } | null;
  targetStrikeProbability?: number;
  onTargetStrikeImpact?: (color: "cyan" | "yellow") => void;
  className?: string;
}

interface Drop {
  x: number;
  y: number;
  tier: 1 | 2 | 3; // 1 = far/slow, 2 = mid, 3 = foreground/fast
  baseSpeed: number;
  length: number;
  width: number;
  opacity: number;
  drift: number;
}

interface LightningBranch {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  width: number;
  opacity: number;
}

export default function AtmosphericWeatherFX({
  rainMode = "anime",
  rainSpeed = "cinematic",
  lightningMode = "ambient",
  manualTriggerRef,
  manualTargetStrikeRef,
  getTargetPoint,
  targetStrikeProbability = 0.30,
  onTargetStrikeImpact,
  className = "",
}: AtmosphericWeatherFXProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [skyFlashOpacity, setSkyFlashOpacity] = useState<number>(0);
  const [skyFlashColor, setSkyFlashColor] = useState<"cyan" | "yellow">("cyan");

  // Lightning state refs to avoid re-renders inside 60/120fps canvas loop
  const lightningPhase = useRef<number>(0); // 0 = idle, >0 = active flash sequence
  const lightningBranches = useRef<LightningBranch[]>([]);
  const isTargetedStrike = useRef<boolean>(false);
  const currentLightningColor = useRef<"cyan" | "yellow">("cyan");
  const nextLightningTime = useRef<number>(Date.now() + 8000);

  // Keep callback and getter references fresh without restarting the canvas loop
  const getTargetPointRef = useRef(getTargetPoint);
  useEffect(() => {
    getTargetPointRef.current = getTargetPoint;
  }, [getTargetPoint]);

  const onTargetStrikeImpactRef = useRef(onTargetStrikeImpact);
  useEffect(() => {
    onTargetStrikeImpactRef.current = onTargetStrikeImpact;
  }, [onTargetStrikeImpact]);

  const targetStrikeProbabilityRef = useRef(targetStrikeProbability);
  useEffect(() => {
    targetStrikeProbabilityRef.current = targetStrikeProbability;
  }, [targetStrikeProbability]);

  // Speed multiplier derived from props
  const getSpeedMultiplier = useCallback(() => {
    switch (rainSpeed) {
      case "slow":
        return 0.55;
      case "normal":
        return 1.25;
      case "cinematic":
      default:
        return 0.85;
    }
  }, [rainSpeed]);

  // Target drop counts based on screen width and mode
  const getTargetDropCount = useCallback((width: number) => {
    if (rainMode === "off") return 0;
    const isMobile = width < 640;
    switch (rainMode) {
      case "storm":
        return isMobile ? 65 : 130;
      case "cinematic":
        return isMobile ? 38 : 75;
      case "anime":
      default:
        return isMobile ? 22 : 45; // Poetic, sparse, contemplative drops
    }
  }, [rainMode]);

  // Procedural branched ambient lightning generator
  const generateLightningBolt = useCallback((width: number, height: number) => {
    const branches: LightningBranch[] = [];
    // Start origin in upper cloud sky
    const startX = width * (0.35 + Math.random() * 0.40);
    const startY = height * (0.04 + Math.random() * 0.08);

    const createBranch = (
      x: number,
      y: number,
      targetY: number,
      angle: number,
      depth: number
    ) => {
      if (depth > 4 || y >= targetY) return;

      const segments = 4 + Math.floor(Math.random() * 4);
      let currX = x;
      let currY = y;
      const stepY = (targetY - y) / segments;

      for (let i = 0; i < segments; i++) {
        const nextX = currX + (Math.random() - 0.5) * 45 + Math.sin(angle) * 15;
        const nextY = currY + stepY * (0.7 + Math.random() * 0.6);

        branches.push({
          x1: currX,
          y1: currY,
          x2: nextX,
          y2: nextY,
          width: Math.max(0.7, 2.2 - depth * 0.4),
          opacity: 1.0 - depth * 0.15,
        });

        // Chance to spawn sub-fork
        if (Math.random() < 0.28 && depth < 3) {
          const forkAngle = (Math.random() - 0.5) * 1.2;
          createBranch(currX, currY, currY + (targetY - currY) * 0.6, forkAngle, depth + 1);
        }

        currX = nextX;
        currY = nextY;
      }
    };

    const targetY = height * (0.45 + Math.random() * 0.25);
    createBranch(startX, startY, targetY, 0, 0);
    return branches;
  }, []);

  // Procedural targeted lightning generator that terminates directly at target
  const generateTargetedLightningBolt = useCallback(
    (width: number, height: number, target: { x: number; y: number }) => {
      const branches: LightningBranch[] = [];
      const startX = Math.max(40, Math.min(width - 40, target.x + (Math.random() - 0.5) * 140));
      const startY = height * (0.02 + Math.random() * 0.06);

      const segments = 8 + Math.floor(Math.random() * 4);
      let currX = startX;
      let currY = startY;
      const dx = target.x - startX;
      const dy = target.y - startY;

      for (let i = 0; i < segments; i++) {
        const progress = (i + 1) / segments;
        const isLast = i === segments - 1;

        const nextX = isLast
          ? target.x
          : startX + dx * progress + (Math.random() - 0.5) * Math.max(14, 46 * (1 - progress * 0.7));
        const nextY = isLast
          ? target.y
          : startY + dy * progress + (Math.random() - 0.5) * 10;

        branches.push({
          x1: currX,
          y1: currY,
          x2: nextX,
          y2: nextY,
          width: Math.max(1.1, 3.4 - progress * 1.1),
          opacity: 1.0,
        });

        // Organic aesthetic side forks
        if (!isLast && Math.random() < 0.35) {
          const forkAngle = (Math.random() - 0.5) * 1.3;
          const forkLength = (35 + Math.random() * 45) * (1 - progress * 0.4);
          let fCurrX = currX;
          let fCurrY = currY;
          for (let s = 0; s < 3; s++) {
            const fNextX = fCurrX + Math.sin(forkAngle) * (forkLength / 3) + (Math.random() - 0.5) * 16;
            const fNextY = fCurrY + Math.cos(forkAngle) * (forkLength / 3) + (Math.random() - 0.5) * 10;
            branches.push({
              x1: fCurrX,
              y1: fCurrY,
              x2: fNextX,
              y2: fNextY,
              width: Math.max(0.6, 1.6 - s * 0.4),
              opacity: 0.85 - s * 0.2,
            });
            fCurrX = fNextX;
            fCurrY = fNextY;
          }
        }

        currX = nextX;
        currY = nextY;
      }

      return branches;
    },
    []
  );

  // Trigger strike handler
  const triggerLightningStrike = useCallback(
    (forcedTargeted: boolean = false, forcedColor?: "cyan" | "yellow") => {
      lightningPhase.current = 1;

      // Determine lightning bolt color: 20% roll for rare electric yellow/gold, otherwise cyan
      const isYellow = forcedColor ? forcedColor === "yellow" : Math.random() < 0.20;
      const color: "cyan" | "yellow" = isYellow ? "yellow" : "cyan";
      currentLightningColor.current = color;
      setSkyFlashColor(color);

      const target = getTargetPointRef.current ? getTargetPointRef.current() : null;
      const prob = targetStrikeProbabilityRef.current ?? 0.30;
      const willTarget = forcedTargeted || (target !== null && Math.random() < prob);

      if (willTarget && target && canvasRef.current) {
        isTargetedStrike.current = true;
        lightningBranches.current = generateTargetedLightningBolt(
          canvasRef.current.width,
          canvasRef.current.height,
          target
        );
      } else {
        isTargetedStrike.current = false;
        // 1 in 2.5 chance of a visible procedural branched ambient bolt
        if (Math.random() < 0.42 && canvasRef.current) {
          lightningBranches.current = generateLightningBolt(
            canvasRef.current.width,
            canvasRef.current.height
          );
        } else {
          lightningBranches.current = [];
        }
      }
    },
    [generateLightningBolt, generateTargetedLightningBolt]
  );

  // Expose manual triggers to parent via refs
  useEffect(() => {
    if (manualTriggerRef) {
      manualTriggerRef.current = () => triggerLightningStrike(false);
    }
  }, [manualTriggerRef, triggerLightningStrike]);

  useEffect(() => {
    if (manualTargetStrikeRef) {
      manualTargetStrikeRef.current = (forcedColor?: "cyan" | "yellow") =>
        triggerLightningStrike(true, forcedColor);
    }
  }, [manualTargetStrikeRef, triggerLightningStrike]);

  // Main Canvas & Particle Simulation Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;

    const handleResize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.scale(dpr, dpr);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    // Particle pools
    const drops: Drop[] = [];

    // Factory to create a droplet
    const createDrop = (randomY: boolean = false): Drop => {
      const tierRoll = Math.random();
      let tier: 1 | 2 | 3 = 2;
      let baseSpeed = 240;
      let length = 22;
      let widthPx = 1.0;
      let opacity = 0.45;

      if (tierRoll < 0.40) {
        // Tier 1: Far distance, slow float
        tier = 1;
        baseSpeed = 160 + Math.random() * 60;
        length = 10 + Math.random() * 8;
        widthPx = 0.8;
        opacity = 0.22 + Math.random() * 0.15;
      } else if (tierRoll > 0.82) {
        // Tier 3: Foreground cinematic streak
        tier = 3;
        baseSpeed = 380 + Math.random() * 120;
        length = 42 + Math.random() * 25;
        widthPx = 1.4;
        opacity = 0.65 + Math.random() * 0.25;
      } else {
        // Tier 2: Midground
        tier = 2;
        baseSpeed = 250 + Math.random() * 80;
        length = 20 + Math.random() * 14;
        widthPx = 1.0;
        opacity = 0.40 + Math.random() * 0.20;
      }

      return {
        x: Math.random() * (width + 120) - 60,
        y: randomY ? Math.random() * height : -length - 10,
        tier,
        baseSpeed,
        length,
        width: widthPx,
        opacity,
        drift: 0.5 + Math.random() * 0.6, // gentle top-to-bottom drift
      };
    };

    // Initialize particle pool
    const targetCount = getTargetDropCount(width);
    for (let i = 0; i < targetCount; i++) {
      drops.push(createDrop(true));
    }

    let lastTime = performance.now();

    // 60-120 FPS Loop
    const render = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      const speedMult = getSpeedMultiplier();
      const currentTargetCount = getTargetDropCount(width);

      // Adjust particle count smoothly
      while (drops.length < currentTargetCount) {
        drops.push(createDrop(false));
      }
      if (drops.length > currentTargetCount) {
        drops.length = currentTargetCount;
      }

      // -------------------------------------------------------------
      // UPDATE & DRAW RAIN DROPLETS (Passing Top to Bottom)
      // -------------------------------------------------------------
      for (let i = 0; i < drops.length; i++) {
        const d = drops[i];

        d.y += d.baseSpeed * speedMult * dt;
        d.x += d.drift * speedMult * dt * 18;

        // Reset drop when exiting screen bottom or right
        if (d.y > height + 30 || d.x > width + 60) {
          drops[i] = createDrop(false);
          continue;
        }

        // Draw elongated water needle streak with gradient
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x - d.drift * 2.2, d.y - d.length);

        if (d.tier === 3) {
          // Foreground: cyan-tinted light refraction
          ctx.strokeStyle = `rgba(220, 250, 255, ${d.opacity.toFixed(3)})`;
          ctx.lineWidth = d.width;
          ctx.shadowColor = "rgba(0, 240, 255, 0.4)";
          ctx.shadowBlur = 4;
        } else if (d.tier === 2) {
          ctx.strokeStyle = `rgba(240, 248, 255, ${d.opacity.toFixed(3)})`;
          ctx.lineWidth = d.width;
        } else {
          // Tier 1: Soft distant needle
          ctx.strokeStyle = `rgba(180, 200, 220, ${d.opacity.toFixed(3)})`;
          ctx.lineWidth = d.width;
        }

        ctx.stroke();
        ctx.restore();
      }

      // -------------------------------------------------------------
      // 3. ATMOSPHERIC LIGHTNING TIMING & PROCEDURAL BOLT
      // -------------------------------------------------------------
      // Autonomous organic strike trigger
      if (lightningMode !== "off" && Date.now() > nextLightningTime.current) {
        triggerLightningStrike();
        // Schedule next strike interval
        let minDelay = 12000;
        let maxDelay = 22000;
        if (lightningMode === "rare") {
          minDelay = 22000;
          maxDelay = 38000;
        } else if (lightningMode === "dramatic") {
          minDelay = 5000;
          maxDelay = 11000;
        }
        nextLightningTime.current = Date.now() + minDelay + Math.random() * (maxDelay - minDelay);
      }

      // Handle active lightning flash sequence
      if (lightningPhase.current > 0) {
        lightningPhase.current++;
        const p = lightningPhase.current;

        // If this is a targeted strike, dispatch impact callback on contact frame with strike color
        if (p === 2 && isTargetedStrike.current) {
          onTargetStrikeImpactRef.current?.(currentLightningColor.current);
        }

        let flashAlpha = 0;

        // Dual-pulse sequence (120ms flash -> pause -> 80ms secondary rebound)
        if (p <= 6) {
          flashAlpha = 0.35 * (p / 6); // Rise
        } else if (p <= 9) {
          flashAlpha = 0.35 - (p - 6) * 0.08; // Intermission dip
        } else if (p <= 14) {
          flashAlpha = 0.50 * (1 - (p - 9) * 0.05); // Secondary peak
        } else if (p <= 26) {
          flashAlpha = Math.max(0, 0.30 * (1 - (p - 14) / 12)); // Smooth exponential fade
        } else {
          lightningPhase.current = 0;
          lightningBranches.current = [];
          isTargetedStrike.current = false;
          flashAlpha = 0;
        }

        setSkyFlashOpacity(flashAlpha);

        // Draw procedural branched bolt on canvas
        if (lightningBranches.current.length > 0 && flashAlpha > 0.05) {
          ctx.save();
          const isYellow = currentLightningColor.current === "yellow";

          // Outer halo glow (Cyan or Rare Solar Gold/Yellow)
          ctx.strokeStyle = isYellow
            ? `rgba(255, 220, 0, ${(flashAlpha * 0.95).toFixed(3)})`
            : `rgba(0, 240, 255, ${(flashAlpha * 0.8).toFixed(3)})`;
          ctx.lineWidth = isYellow ? 4.2 : 3.5;
          ctx.shadowColor = isYellow ? "#FFD700" : "#00F0FF";
          ctx.shadowBlur = isYellow ? 16 : 12;

          for (const b of lightningBranches.current) {
            ctx.beginPath();
            ctx.moveTo(b.x1, b.y1);
            ctx.lineTo(b.x2, b.y2);
            ctx.stroke();
          }

          // Core intense arc
          ctx.strokeStyle = isYellow
            ? `rgba(255, 255, 215, ${(flashAlpha * 1.3).toFixed(3)})`
            : `rgba(255, 255, 255, ${(flashAlpha * 1.2).toFixed(3)})`;
          ctx.lineWidth = isYellow ? 1.4 : 1.2;
          ctx.shadowBlur = 5;
          ctx.shadowColor = isYellow ? "#FFF9C4" : "#ffffff";

          for (const b of lightningBranches.current) {
            ctx.beginPath();
            ctx.moveTo(b.x1, b.y1);
            ctx.lineTo(b.x2, b.y2);
            ctx.stroke();
          }
          ctx.restore();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [
    rainMode,
    rainSpeed,
    lightningMode,
    getSpeedMultiplier,
    getTargetDropCount,
    triggerLightningStrike,
  ]);

  return (
    <>
      {/* Plane -1: Ambient Sky Sheet Lightning Flash (Diffused cloud illumination behind mountains) */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-75 z-2"
        style={{
          opacity: skyFlashOpacity,
          background:
            skyFlashColor === "yellow"
              ? "radial-gradient(ellipse 85% 65% at 55% 25%, rgba(255, 240, 160, 0.55) 0%, rgba(255, 215, 0, 0.25) 40%, rgba(25, 20, 5, 0.1) 80%, transparent 100%)"
              : "radial-gradient(ellipse 85% 65% at 55% 25%, rgba(210, 245, 255, 0.55) 0%, rgba(0, 240, 255, 0.22) 40%, rgba(5, 10, 18, 0.1) 80%, transparent 100%)",
        }}
      />

      {/* Plane 35: Cinematic Rain & River Surface Ripples Canvas */}
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 pointer-events-none z-35 ${className}`}
      />
    </>
  );
}

