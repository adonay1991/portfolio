"use client";

import { useRef, useEffect, useState, lazy, Suspense } from "react";
import dynamic from 'next/dynamic';
// import TechnicalHero from "@/components/technical-hero"; // Old Three.js hero
import MinimalistHero from "@/components/minimalist-hero";
import TechnicalExpertiseMinimalist from "@/components/technical-expertise-minimalist";
import ScrollToTop from "@/components/scroll-to-top";
import SectionTransitionSimple from "@/components/section-transition-simple";
import { useConsoleArt } from "@/hooks/useConsoleArt";

// Dynamically import heavy components to improve initial page load performance
const BrandsCarousel = dynamic(() => import("@/components/brands-carousel"), {
  ssr: false,
  loading: () => <div className="h-24 bg-[#0A0A0A]" />
});

const TechnicalProjects = dynamic(() => import("@/components/technical-projects"), {
  ssr: false,
  loading: () => <div className="min-h-[200px] bg-[#0A0A0A]" />
});

const TechnicalBlog = dynamic(() => import("@/components/technical-blog"), {
  ssr: false,
  loading: () => <div className="min-h-[200px] bg-[#0A0A0A]" />
});

const TerminalSection = dynamic(() => import("@/components/terminal-section"), {
  ssr: false,
  loading: () => <div className="min-h-[200px] bg-[#0A0A0A]" />
});

// Load section transitions based on device capabilities
function useOptimizedSections() {
  const [useLighterTransitions, setUseLighterTransitions] = useState(false);
  
  useEffect(() => {
    // Check for low-end devices or reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isLowEndDevice = 
      // Check for slow CPU indicators
      !('requestIdleCallback' in window) || 
      // Check for mobile devices
      /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
      // Check for low memory (if available)
      ('deviceMemory' in navigator && (navigator as any).deviceMemory < 4);
    
    setUseLighterTransitions(prefersReducedMotion || isLowEndDevice);
  }, []);
  
  return { useLighterTransitions };
}

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { useLighterTransitions } = useOptimizedSections();
  useConsoleArt("home");

  return (
    <main ref={containerRef} className="bg-[#0A0A0A]">
      <MinimalistHero />
      
      {/* Load the BrandsCarousel component */}
      <BrandsCarousel />
      
      {/* Always use the simple transition for better performance */}
      <SectionTransitionSimple comment="// ai_journey.init()" height="h-16" />
      <TechnicalExpertiseMinimalist />
      
      {/* Terminal philosophy section - after expertise, before projects */}
      <SectionTransitionSimple comment="// philosophy.load()" height="h-16" />
      <TerminalSection />
      
      {/* Dynamically loaded projects section */}
      <SectionTransitionSimple comment="// projects.showcase()" height="h-16" />
      <TechnicalProjects />
      
      {/* Simple transition for better performance */}
      <SectionTransitionSimple comment="// blog.latest()" height="h-16" />
      
      {/* Dynamically loaded blog section - remains at the end */}
      <TechnicalBlog />
      
      <ScrollToTop />
    </main>
  );
}