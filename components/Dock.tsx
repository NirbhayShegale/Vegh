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
  magnification = 64,
  distance = 140,
}: DockProps) {
  const [mouseX, setMouseX] = useState<number | null>(null);
  const [activeItem, setActiveItem] = useState<string>("origin");
  const panelRef = useRef<HTMLDivElement | null>(null);

  // Default VEGH navigation items if not supplied
  const defaultItems: DockItemData[] = [
    {
      id: "origin",
      label: "ORIGIN // TOP",
      onClick: () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
        setActiveItem("origin");
      },
      icon: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-currentColor stroke-2">
          {/* VEGH Crest Arrow */}
          <path d="M12 3v14M5 10l7-7 7 7" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="12" cy="19" r="1.5" className="fill-current" />
        </svg>
      ),
    },
    {
      id: "client",
      label: "CLIENT // OS",
      onClick: () => {
        const el = document.getElementById("app-showcase");
        if (el) el.scrollIntoView({ behavior: "smooth" });
        setActiveItem("client");
      },
      icon: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-currentColor stroke-2">
          {/* Smartphone device */}
          <rect x="6" y="2" width="12" height="20" rx="3" />
          <line x1="10" y1="5" x2="14" y2="5" strokeLinecap="round" />
          <circle cx="12" cy="18" r="1" className="fill-current" />
        </svg>
      ),
    },
    {
      id: "arena",
      label: "THE ARENA",
      onClick: () => {
        const el = document.getElementById("mystery");
        if (el) el.scrollIntoView({ behavior: "smooth" });
        setActiveItem("arena");
      },
      icon: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-currentColor stroke-2">
          {/* Compass / Tactical Radar */}
          <circle cx="12" cy="12" r="9" />
          <path d="m14.5 9.5-5 2 2 5 3-7z" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      id: "philosophy",
      label: "VELOCITY // ROOT",
      onClick: () => {
        const el = document.getElementById("manifesto");
        if (el) el.scrollIntoView({ behavior: "smooth" });
        setActiveItem("philosophy");
      },
      icon: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-currentColor stroke-2">
          {/* Kinetic Speed Impulse */}
          <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      id: "signal",
      label: "CLAIM SIGNAL",
      onClick: () => {
        const el = document.getElementById("early-access");
        if (el) el.scrollIntoView({ behavior: "smooth" });
        setActiveItem("signal");
      },
      icon: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-currentColor stroke-2">
          {/* Target Reticle Lock */}
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="3" className="fill-current" />
          <line x1="12" y1="2" x2="12" y2="5" />
          <line x1="12" y1="19" x2="12" y2="22" />
          <line x1="2" y1="12" x2="5" y2="12" />
          <line x1="19" y1="12" x2="22" y2="12" />
        </svg>
      ),
    },
  ];

  const items = userItems || defaultItems;

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    setMouseX(e.clientX);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setMouseX(null);
  }, []);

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
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="dock-outer" aria-label="Tactical Navigation Subsystem">
      <div
        ref={panelRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`dock-panel ${className}`}
        role="toolbar"
      >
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

