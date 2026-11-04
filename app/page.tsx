"use client";

import React, { useRef } from "react";
import HeroSection from "@/components/HeroSection";
import MysterySection from "@/components/MysterySection";
import ManifestoSection from "@/components/ManifestoSection";
import EarlyAccessForm from "@/components/EarlyAccessForm";
import Footer from "@/components/Footer";

export default function Home() {
  const mysteryRef = useRef<HTMLDivElement>(null);
  const earlyAccessRef = useRef<HTMLDivElement>(null);

  const scrollToMystery = () => {
    const el = document.getElementById("mystery");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToEarlyAccess = () => {
    const el = document.getElementById("early-access");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <main className="min-h-screen bg-[#0B0F19] text-[#F4F6F8] flex flex-col relative selection:bg-[#00F0FF]/30 selection:text-[#00F0FF]">
      {/* Act I & Act II: The Signal & The Hero Viewport */}
      <HeroSection
        onExploreClick={scrollToMystery}
        onEarlyAccessClick={scrollToEarlyAccess}
      />

      {/* Act III: The Mystery Section ("YOU KNOW THE GAME. YOU DON'T KNOW THE ARENA.") */}
      <MysterySection />

      {/* Act IV: The Real-World Reveal & Act V: The Classified Trilogy (EXPLORE. COMPETE. MOVE.) */}
      <ManifestoSection />

      {/* Act VI: The Early Access Experience ("THE FIRST MOVE IS YOURS.") */}
      <EarlyAccessForm />

      {/* Act VII: The Stealth Transmission Footer */}
      <Footer />
    </main>
  );
}
