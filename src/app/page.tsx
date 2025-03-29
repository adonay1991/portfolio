"use client";

import { useRef } from "react";
import TechnicalHero from "@/components/technical-hero";
import TechnicalExpertise from "@/components/technical-expertise";
import TechnicalProjects from "@/components/technical-projects";
import TechnicalBlog from "@/components/technical-blog";
import ScrollToTop from "@/components/scroll-to-top";
import SectionTransitionSimple from "@/components/section-transition-simple";
import { useConsoleArt } from "@/hooks/useConsoleArt";
import BrandsCarousel from "@/components/brands-carousel";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  useConsoleArt("home");

  return (
    <main ref={containerRef} className="bg-[#0A0A0A]">
      <TechnicalHero />
      <BrandsCarousel />
      <SectionTransitionSimple comment="// AI architecture patterns" height="h-24" />
      <TechnicalExpertise />
      <SectionTransitionSimple comment="// technical implementation" height="h-24" />
      <TechnicalProjects />
      <SectionTransitionSimple comment="// knowledge sharing" height="h-24" />
      <TechnicalBlog />
      <ScrollToTop />
    </main>
  );
}