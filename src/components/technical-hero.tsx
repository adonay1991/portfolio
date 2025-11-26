"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useEffect } from "react";
import { useHomeContent } from "@/hooks/useSiteContent";
import Link from "next/link";
import ScrollIndicator from "./scroll-indicator";

export default function TechnicalHero() {
  const { hero } = useHomeContent();
  const { scrollY } = useScroll();
  const titleY = useTransform(scrollY, [0, 200], [0, 50]);
  const opacityHero = useTransform(scrollY, [0, 200], [1, 0]);
  const scaleHero = useTransform(scrollY, [0, 200], [1, 0.98]);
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
    <section className="relative min-h-[calc(100dvh-4rem)] sm:min-h-[calc(100dvh-6rem)] bg-transparent flex flex-col justify-center pb-20 sm:pb-24 md:pb-32 overflow-hidden pt-16 sm:pt-20 md:pt-24">
      {/* Main Content - Adjusted position */}
      <motion.div
        className="container flex flex-col justify-center flex-1 relative z-10"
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
              <span className="text-accent">const</span>
              <span className="text-white ml-2">FullStackArchitect</span>
              <span className="text-accent ml-2">=</span>
              <span className="text-accent ml-2">()</span>
              <span className="text-accent ml-2">=&gt;</span>
              <span className="text-white ml-2">{`{`}</span>
            </div>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-white"
          >
            <div className="flex flex-col">
              <span className="text-accent font-mono text-2xl sm:text-3xl mb-4">
                return <span className="text-white">{`{`}</span>
              </span>
              
              <div className="pl-4 md:pl-8 border-l-2 border-accent/10 ml-2 md:ml-3">
                <span className="block leading-tight">
                  {`Full Stack Architecture`}
                </span>
                <span className="block leading-tight text-accent/90 mt-2">
                  {`+ Engineering`}
                </span>
                <span className="block text-xl sm:text-2xl md:text-3xl text-gray-400 mt-4 font-mono">
                  {`of Scalable Frontend & Backend Systems`}
                </span>
              </div>

              <span className="text-white font-mono text-2xl sm:text-3xl mt-4">{`}`}</span>
            </div>
          </motion.h1>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
            className="max-w-2xl ml-0 md:ml-8 font-mono text-sm text-gray-400 border-l-2 border-accent/30 pl-4 py-2"
          >
            <span className="text-gray-500">// Specialized in Advanced Frontend Architecture, Full Stack Development,</span>
            <br />
            <span className="text-gray-500">// and Scalable Backend Solutions with AI Integration</span>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 pt-4 ml-0 md:ml-8"
          >
            <Link
              href="/projects"
              className="inline-flex items-center justify-center gap-2 text-gray-900 font-semibold font-mono text-sm tracking-wide bg-[#4ade80] hover:bg-[#22c55e] px-6 py-3 rounded-lg transition-colors duration-300 shadow-lg shadow-green-500/30"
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
              Technical Expertise
            </Link>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.8 }}
            className="font-mono text-sm tracking-widest text-white mt-12"
          >
            <span>{`};`}</span>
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