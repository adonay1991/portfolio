"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useEffect } from "react";
import { useHomeContent } from "@/hooks/useSiteContent";
import Link from "next/link";
import ParticlesBackground from "./particles-background";
import ScrollIndicator from "./scroll-indicator";

export default function TechnicalHero() {
  const { hero } = useHomeContent();
  const { scrollY } = useScroll();
  const titleY = useTransform(scrollY, [0, 200], [0, 50]);
  const opacityHero = useTransform(scrollY, [0, 200], [1, 0]);
  const scaleHero = useTransform(scrollY, [0, 200], [1, 0.98]);
  const parallaxY = useTransform(scrollY, [0, 500], [0, 150]);
  const scrollIndicatorOpacity = useTransform(scrollY, [0, 100], [1, 0]);

  const [isAtTop, setIsAtTop] = useState(true);

  useEffect(() => {
    const unsubscribe = scrollY.on("change", (latest) => {
      setIsAtTop(latest < 100);
    });
    setIsAtTop(window.scrollY < 100);
    return () => unsubscribe();
  }, [scrollY]);

  return (
    <section className="relative min-h-[calc(100dvh-4rem)] sm:min-h-[calc(100dvh-6rem)] bg-[#0A0A0A] flex flex-col justify-center pb-20 sm:pb-24 md:pb-32 overflow-hidden">
      {/* Background Elements with Parallax */}
      <motion.div className="absolute inset-0" style={{ y: parallaxY }}>
        <ParticlesBackground />
      </motion.div>

      {/* Technical UI Elements - Grid Lines */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.07]">
          <div className="h-full w-full border-[0.5px] border-accent/20 grid grid-cols-6">
            {Array(6).fill(0).map((_, i) => (
              <div key={i} className="border-r border-accent/20 h-full"></div>
            ))}
            {Array(8).fill(0).map((_, i) => (
              <div key={i} className="col-span-6 border-b border-accent/20 w-full"></div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content - Adjusted position */}
      <motion.div
        className="container flex flex-col justify-center flex-1 relative z-10 -mt-12 sm:-mt-16 md:-mt-20"
        style={{
          y: titleY,
          opacity: opacityHero,
          scale: scaleHero,
        }}
      >
        <div className="max-w-4xl space-y-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center font-mono text-sm tracking-widest uppercase"
          >
            <div className="flex items-center">
              <span className="text-accent">def</span>
              <span className="text-white ml-2">AIArchitect</span>
              <span className="text-accent">()</span>
              <span className="text-white ml-2">{`:`}</span>
            </div>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-white"
          >
            <span className="text-accent font-mono text-2xl sm:text-3xl">
              return <span className="text-white">{`{`}</span>
            </span>
            <br className="hidden md:block" />
            <span className="ml-0 md:ml-8">
              {`Architecture + Implementation`}
              <span className="block text-accent">of Production-Grade AI Systems</span>
            </span>
            <span className="text-white font-mono text-2xl sm:text-3xl">{`}`}</span>
          </motion.h1>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
            className="max-w-2xl ml-0 md:ml-8 font-mono text-sm text-gray-400 border-l-2 border-accent/30 pl-4 py-2"
          >
            <span className="text-gray-500">// Technical expert in building LLM orchestration, RAG pipelines,</span>
            <br />
            <span className="text-gray-500">// and multi-agent systems with robust architecture</span>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 pt-4 ml-0 md:ml-8"
          >
            <Link 
              href="/projects" 
              className="inline-flex items-center justify-center gap-2 text-black font-mono text-sm tracking-wide bg-accent hover:bg-accent/90 px-6 py-3 rounded-lg transition-colors duration-300 shadow-lg shadow-accent/20"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 7h18m-18 0v11a3 3 0 003 3h12a3 3 0 003-3V7m-18 0V6a3 3 0 013-3h12a3 3 0 013 3v1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M8 11h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              See Battle-Tested Projects
            </Link>
            
            <Link 
              href="/expertise" 
              className="inline-flex items-center justify-center gap-2 text-white border border-accent/30 hover:border-accent hover:bg-accent/5 hover:text-accent font-mono text-sm tracking-wide px-6 py-3 rounded-lg transition-all duration-300"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 3l9 4.5-9 4.5-9-4.5L12 3z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M21 16.5L12 21l-9-4.5M21 12L12 16.5 3 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              AI Architecture Approach
            </Link>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.8 }}
            className="font-mono text-sm tracking-widest text-white mt-12"
          >
            <span># End of function</span>
          </motion.div>
        </div>
      </motion.div>


      {/* Scroll Indicator - Clean bottom positioning */}
      {isAtTop && (
        <motion.div
          className="absolute left-0 right-0 bottom-6 xs:bottom-8 mx-auto w-full max-w-screen-xl z-40"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{
            duration: 0.6,
            delay: 1,
            ease: [0.16, 1, 0.3, 1],
          }}
          style={{ opacity: scrollIndicatorOpacity }}
        >
          <ScrollIndicator opacityHero={opacityHero} />
        </motion.div>
      )}
    </section>
  );
}