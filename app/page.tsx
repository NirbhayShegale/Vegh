"use client";

import React, { useState } from "react";
import LoadingScreen from "@/components/LoadingScreen";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AppShowcaseSection from "@/components/AppShowcaseSection";
import MysterySection from "@/components/MysterySection";
import ManifestoSection from "@/components/ManifestoSection";
import EarlyAccessForm from "@/components/EarlyAccessForm";
import Footer from "@/components/Footer";
import Dock from "@/components/Dock";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  const scrollToShowcase = () => {
    const el = document.getElementById("app-showcase");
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
    <>
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      <main className="min-h-screen bg-black text-white flex flex-col relative selection:bg-white selection:text-black">
        {/* Dynamic Top Navigation Bar (Hidden on Hero, Appears On Scroll Down) */}
        <Navbar onClaimSignalClick={scrollToEarlyAccess} />

        {/* Hero Section: Centered Emblem, Brand Name & Tagline */}
        <HeroSection
          onExploreClick={scrollToShowcase}
          onEarlyAccessClick={scrollToEarlyAccess}
        />

        {/* Section Below Hero: The Phone Showcase with Live App Launched Inside */}
        <AppShowcaseSection />

        {/* Act III: The Mystery Section ("YOU KNOW THE GAME. YOU DON'T KNOW THE ARENA.") */}
        <MysterySection />

        {/* Act IV & V: Velocity Over Virtual & Classified Directives */}
        <ManifestoSection />

        {/* Act VI: Early Access Protocol ("THE FIRST MOVE IS YOURS.") */}
        <EarlyAccessForm />

        {/* Act VII: The Stealth Transmission Footer */}
        <Footer />

        {/* Floating Tactical Stealth Dock Navigation Subsystem */}
        <Dock />
      </main>
    </>
  );
}
