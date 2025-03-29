"use client";

import { useRef } from "react";
import TechnicalHero from "@/components/technical-hero";
import TechnicalExpertise from "@/components/technical-expertise";
import TechnicalProjects from "@/components/technical-projects";
import TechnicalBlog from "@/components/technical-blog";
import ScrollToTop from "@/components/scroll-to-top";
import SectionTransition from "@/components/section-transition";
import { useConsoleArt } from "@/hooks/useConsoleArt";
import BrandsCarousel from "@/components/brands-carousel";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  useConsoleArt("home");

  return (
    <main ref={containerRef} className="bg-[#0A0A0A]">
      <TechnicalHero />
      <BrandsCarousel />
      <SectionTransition comment="// AI architecture patterns" height="h-40" />
      <TechnicalExpertise />
      <SectionTransition comment="// technical implementation" height="h-32" />
      <TechnicalProjects />
      <SectionTransition comment="// knowledge sharing" height="h-32" />
      <TechnicalBlog />
      <ScrollToTop />
    </main>
  );
}