"use client";

import "@/utils/three-clock-patch";
import { useEffect } from "react";
import Lenis from "lenis";
import Header from "@/components/Header";
import CustomCursor from "@/components/CustomCursor";
import HeroSection from "@/components/HeroSection";
import AboutSeries from "@/components/AboutSeries";
import InteractiveMap from "@/components/InteractiveMap";
import GreatHouses from "@/components/GreatHouses";
import CharacterDatabase from "@/components/CharacterDatabase";
import RelationshipNetwork from "@/components/RelationshipNetwork";
import DragonShowcase from "@/components/DragonShowcase";
import IconicBattles from "@/components/IconicBattles";
import ChronologicalTimeline from "@/components/ChronologicalTimeline";
import QuoteBoard from "@/components/QuoteBoard";
import IronThroneExperience from "@/components/IronThroneExperience";
import Footer from "@/components/Footer";
import { AudioProvider } from "@/context/AudioContext";

export default function Home() {
  // Initialize Lenis smooth scroll for buttery fluid mechanics
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.3,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // physics-based exponential out curve
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <AudioProvider>
      {/* Interactive lag-cursor */}
      <CustomCursor />
      
      {/* Navigation Header */}
      <Header />
      
      {/* Main Encyclopedia Chamber */}
      <main style={{ minHeight: "100vh", display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <HeroSection />
        <AboutSeries />
        <InteractiveMap />
        <GreatHouses />
        <CharacterDatabase />
        <RelationshipNetwork />
        <DragonShowcase />
        <IconicBattles />
        <ChronologicalTimeline />
        <QuoteBoard />
        <IronThroneExperience />
      </main>
      
      {/* Royal Footer */}
      <Footer />
    </AudioProvider>
  );
}
