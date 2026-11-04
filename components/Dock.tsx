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
}

export default function Dock({ items: userItems, className = "" }: DockProps) {
  const [mouseX, setMouseX] = useState<number | null>(null);
  const [activeItem, setActiveItem] = useState<string>("origin");
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const collapseTimerRef = useRef<NodeJS.Timeout | null>(null);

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
    if (collapseTimerRef.current) {
      clearTimeout(collapseTimerRef.current);
      collapseTimerRef.current = null;
    }
    setIsExpanded(true);
  };

  const handleMouseLeave = () => {
    setMouseX(null);
    if (collapseTimerRef.current) {
      clearTimeout(collapseTimerRef.current);
    }
    collapseTimerRef.current = setTimeout(() => {
      setIsExpanded(false);
    }, 240);
  };

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    setMouseX(e.clientX);
  }, []);

  const handleLauncherClick = () => {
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
      if (collapseTimerRef.current) {
        clearTimeout(collapseTimerRef.current);
      }
    };
  }, []);

  return (
    <nav className="dock-outer" aria-label="Tactical Navigation Subsystem">
      <div
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onMouseMove={handleMouseMove}
        className={`dock-panel ${isExpanded ? "expanded" : "collapsed"} ${className}`}
        role="toolbar"
        aria-expanded={isExpanded}
      >
        {/* Launcher icon: permanently mounted, smoothly cross-fades & scales */}
        <button
          type="button"
          onClick={handleLauncherClick}
          className="dock-launcher"
          aria-label={isExpanded ? "Collapse Navigation" : "Expand Navigation"}
          tabIndex={isExpanded ? -1 : 0}
        >
          <svg
            viewBox="0 0 24 24"
            className="dock-launcher-radar"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="12" cy="12" r="8.5" stroke="#00F0FF" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.8" />
            <circle cx="12" cy="12" r="2.5" fill="#00F0FF" />
            <line x1="12" y1="1" x2="12" y2="4" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="12" y1="20" x2="12" y2="23" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="1" y1="12" x2="4" y2="12" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="20" y1="12" x2="23" y2="12" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <span className="dock-launcher-beacon" />
        </button>

        {/* Action Items: permanently mounted, hardware-accelerated scale & opacity */}
        <div className="dock-items" aria-hidden={!isExpanded}>
          {items.map((item) => (
            <DockItemComponent
              key={item.id}
              item={item}
              mouseX={isExpanded ? mouseX : null}
              isActive={activeItem === item.id}
              isParentExpanded={isExpanded}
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
  isParentExpanded: boolean;
}

function DockItemComponent({
  item,
  mouseX,
  isActive,
  isParentExpanded,
}: DockItemComponentProps) {
  const itemRef = useRef<HTMLButtonElement | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Compute smooth GPU scale magnification & dramatic pop-out outside the background panel
  let scale = 1;
  let translateY = 0;
  if (mouseX !== null && itemRef.current && isParentExpanded) {
    const rect = itemRef.current.getBoundingClientRect();
    const itemCenterX = rect.left + rect.width / 2;
    const dist = Math.abs(mouseX - itemCenterX);
    const maxDist = 130;
    if (dist < maxDist) {
      const factor = Math.cos((dist / maxDist) * (Math.PI / 2));
      // Dramatic pop-out: scales up to 1.38x and pops UP outside the background element
      scale = 1 + 0.38 * factor;
      translateY = -18 * factor;
    }
  } else if (isHovered && isParentExpanded) {
    scale = 1.38;
    translateY = -18;
  }

  return (
    <button
      ref={itemRef}
      type="button"
      onClick={() => {
        item.onClick();
        setIsHovered(false);
      }}
      onMouseEnter={() => isParentExpanded && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => isParentExpanded && setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
      className={`dock-item ${isActive ? "active" : ""}`}
      style={{
        transform: `translate3d(0, ${translateY}px, 0) scale(${scale})`,
        zIndex: isHovered || translateY < -2 ? 30 : 1,
      }}
      tabIndex={isParentExpanded ? 0 : -1}
      aria-label={item.label}
    >
      <div className="dock-icon">{item.icon}</div>
      <div className="dock-dot" />

      {isHovered && isParentExpanded && (
        <div className="dock-label">{item.label}</div>
      )}
    </button>
  );
}
