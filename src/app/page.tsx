"use client";

import { useRef } from "react";
import TechnicalHero from "@/components/technical-hero";
import TechnicalExpertise from "@/components/technical-expertise";
import ArchitectureShowcase from "@/components/architecture-showcase";
import TechnicalProjects from "@/components/technical-projects";
import TechnicalBlog from "@/components/technical-blog";
import CodeExamples from "@/components/code-examples";
import ScrollToTop from "@/components/scroll-to-top";
import { useConsoleArt } from "@/hooks/useConsoleArt";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  useConsoleArt("home");

  return (
    <main ref={containerRef} className="bg-[#0A0A0A]">
      <TechnicalHero />
      <TechnicalExpertise />
      <ArchitectureShowcase />
      <TechnicalProjects />
      <CodeExamples />
      <TechnicalBlog />
      <ScrollToTop />
    </main>
  );
}