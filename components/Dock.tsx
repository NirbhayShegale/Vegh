"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import "./Dock.css";

export interface DockItemData {
  id: string;
  label: string;
  icon: React.ReactNode;
  onClick: () => void;
  active?: boolean;
}

interface DockProps {
  items?: DockItemData[];
  className?: string;
  baseItemSize?: number;
  magnification?: number;
  distance?: number;
}

export default function Dock({
  items: userItems,
  className = "",
  baseItemSize = 44,
  magnification = 60,
  distance = 130,
}: DockProps) {
  const [mouseX, setMouseX] = useState<number | null>(null);
  const [activeItem, setActiveItem] = useState<string>("origin");
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const collapseTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const scrollToTarget = useCallback((target: string | number) => {
    const lenis = typeof window !== "undefined" ? (window as any).__lenis : null;
    if (lenis) {
      lenis.scrollTo(target, { duration: 1.2 });
    } else if (typeof target === "number") {
      window.scrollTo({ top: target, behavior: "smooth" });
    } else {
      const el = document.getElementById(target.replace(/^#/, ""));
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  // Default VEGH navigation items
  const defaultItems: DockItemData[] = [
    {
      id: "origin",
      label: "ORIGIN // TOP",
      onClick: () => {
        scrollToTarget(0);
        setActiveItem("origin");
      },
      icon: (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2">
          {/* VEGH Crest Arrow */}
          <path d="M12 4v13M5 10l7-7 7 7" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="12" cy="20" r="1.5" fill="currentColor" />
        </svg>
      ),
    },
    {
      id: "client",
      label: "CLIENT // OS",
      onClick: () => {
        scrollToTarget("#app-showcase");
        setActiveItem("client");
      },
      icon: (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2">
          {/* Smartphone device */}
          <rect x="6" y="2" width="12" height="20" rx="3" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="10" y1="5" x2="14" y2="5" strokeLinecap="round" />
          <circle cx="12" cy="18" r="1.2" fill="currentColor" />
        </svg>
      ),
    },
    {
      id: "arena",
      label: "THE ARENA",
      onClick: () => {
        scrollToTarget("#mystery");
        setActiveItem("arena");
      },
      icon: (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2">
          {/* Compass / Tactical Radar */}
          <circle cx="12" cy="12" r="9" strokeLinecap="round" />
          <path d="m14.5 9.5-5 2 2 5 3-7z" fill="currentColor" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      id: "philosophy",
      label: "VELOCITY // ROOT",
      onClick: () => {
        scrollToTarget("#manifesto");
        setActiveItem("philosophy");
      },
      icon: (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2">
          {/* Kinetic Speed Impulse */}
          <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" strokeLinejoin="round" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      id: "signal",
      label: "CLAIM SIGNAL",
      onClick: () => {
        scrollToTarget("#early-access");
        setActiveItem("signal");
      },
      icon: (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2">
          {/* Target Reticle Lock */}
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="2.5" fill="currentColor" />
          <line x1="12" y1="2" x2="12" y2="5" strokeLinecap="round" />
          <line x1="12" y1="19" x2="12" y2="22" strokeLinecap="round" />
          <line x1="2" y1="12" x2="5" y2="12" strokeLinecap="round" />
          <line x1="19" y1="12" x2="22" y2="12" strokeLinecap="round" />
        </svg>
      ),
    },
  ];

  const items = userItems || defaultItems;

  const handleMouseEnter = () => {
    if (collapseTimeoutRef.current) {
      clearTimeout(collapseTimeoutRef.current);
      collapseTimeoutRef.current = null;
    }
    setIsExpanded(true);
  };

  const handleMouseLeave = () => {
    setMouseX(null);
    collapseTimeoutRef.current = setTimeout(() => {
      setIsExpanded(false);
    }, 280);
  };

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    setMouseX(e.clientX);
  }, []);

  const handleTriggerClick = () => {
    setIsExpanded((prev) => !prev);
  };

  // Sync active section based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight / 3;
      const earlyAccess = document.getElementById("early-access");
      const manifesto = document.getElementById("manifesto");
      const mystery = document.getElementById("mystery");
      const showcase = document.getElementById("app-showcase");

      if (earlyAccess && scrollPos >= earlyAccess.offsetTop) {
        setActiveItem("signal");
      } else if (manifesto && scrollPos >= manifesto.offsetTop) {
        setActiveItem("philosophy");
      } else if (mystery && scrollPos >= mystery.offsetTop) {
        setActiveItem("arena");
      } else if (showcase && scrollPos >= showcase.offsetTop) {
        setActiveItem("client");
      } else {
        setActiveItem("origin");
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    return () => {
      if (collapseTimeoutRef.current) {
        clearTimeout(collapseTimeoutRef.current);
      }
    };
  }, []);

  return (
    <nav className="dock-outer" aria-label="Tactical Navigation Subsystem">
      <div
        ref={panelRef}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onMouseMove={handleMouseMove}
        onClick={!isExpanded ? handleTriggerClick : undefined}
        className={`dock-panel ${isExpanded ? "expanded" : "collapsed"} ${className}`}
        role="toolbar"
        aria-expanded={isExpanded}
      >
        {!isExpanded ? (
          /* Collapsed trigger: compact tactical radar launcher ("all at one place") */
          <div className="dock-launcher" title="EXPAND NAVIGATION">
            <svg
              viewBox="0 0 24 24"
              className="text-[#00F0FF]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              {/* Outer Tactical Radar Ring */}
              <circle cx="12" cy="12" r="8.5" stroke="#00F0FF" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.8" />
              {/* Core reticle dot */}
              <circle cx="12" cy="12" r="2.5" fill="#00F0FF" />
              {/* Corner crosshairs */}
              <line x1="12" y1="1" x2="12" y2="4" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="12" y1="20" x2="12" y2="23" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="1" y1="12" x2="4" y2="12" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="20" y1="12" x2="23" y2="12" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <span className="dock-launcher-beacon" />
          </div>
        ) : (
          /* Expanded state: Full 5 action circles with magnification & tooltips */
          <div className="dock-items">
            {items.map((item) => (
              <DockItemComponent
                key={item.id}
                item={item}
                mouseX={mouseX}
                isActive={activeItem === item.id}
                baseItemSize={baseItemSize}
                magnification={magnification}
                distance={distance}
              />
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}

interface DockItemComponentProps {
  item: DockItemData;
  mouseX: number | null;
  isActive: boolean;
  baseItemSize: number;
  magnification: number;
  distance: number;
}

function DockItemComponent({
  item,
  mouseX,
  isActive,
  baseItemSize,
  magnification,
  distance,
}: DockItemComponentProps) {
  const itemRef = useRef<HTMLButtonElement | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Compute magnification smoothly from mouse distance
  let computedSize = baseItemSize;
  if (mouseX !== null && itemRef.current) {
    const rect = itemRef.current.getBoundingClientRect();
    const itemCenterX = rect.left + rect.width / 2;
    const dist = Math.abs(mouseX - itemCenterX);
    if (dist < distance) {
      const factor = Math.cos((dist / distance) * (Math.PI / 2));
      computedSize = baseItemSize + (magnification - baseItemSize) * factor;
    }
  }

  return (
    <button
      ref={itemRef}
      type="button"
      onClick={item.onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
      className={`dock-item ${isActive ? "active" : ""}`}
      style={{
        width: `${computedSize}px`,
        height: `${computedSize}px`,
      }}
      aria-label={item.label}
    >
      <div className="dock-icon">{item.icon}</div>
      <div className="dock-dot" />

      {isHovered && <div className="dock-label">{item.label}</div>}
    </button>
  );
}
