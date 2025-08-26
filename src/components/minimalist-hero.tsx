"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState, useEffect } from "react";

const terminalLines = [
  { text: "$ initializing AI system architecture...", delay: 0 },
  { text: "✓ RAG pipeline: 10M vectors indexed", delay: 0.5 },
  { text: "✓ Multi-agent orchestration: active", delay: 1 },
  { text: "✓ Cost optimization: -67% cloud spend", delay: 1.5 },
  { text: "✓ Production uptime: 99.97%", delay: 2 },
  { text: "$ ready for your next challenge_", delay: 2.5 },
];

export default function MinimalistHero() {
  const [visibleLines, setVisibleLines] = useState<number>(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (visibleLines < terminalLines.length) {
        setVisibleLines(visibleLines + 1);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [visibleLines]);

  return (
    <section className="relative min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-black flex flex-col justify-center overflow-hidden pt-16 sm:pt-20">
      {/* Subtle grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1a1a1a_1px,transparent_1px),linear-gradient(to_bottom,#1a1a1a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30" />
      
      {/* Subtle gradient orb */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-radial from-accent/10 via-transparent to-transparent blur-3xl opacity-30" />

      {/* Main content */}
      <div className="container relative z-10">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Main headline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-4"
          >
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-white leading-tight">
              Building AI Systems
              <span className="block text-accent">That Actually Work</span>
            </h1>
            
            <div className="flex items-center gap-4 text-gray-400 font-mono text-sm">
              <span className="text-accent">›</span>
              <p className="text-base sm:text-lg">
                18+ years shipping production code. Not demos. Real systems.
              </p>
            </div>
          </motion.div>

          {/* Terminal animation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="bg-black/30 backdrop-blur-sm border border-gray-900/50 rounded-lg p-4 sm:p-6 font-mono text-xs sm:text-sm"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="ml-2 text-gray-500 text-xs">production.terminal</span>
            </div>
            
            <div className="space-y-2">
              {terminalLines.map((line, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ 
                    opacity: index < visibleLines ? 1 : 0,
                    x: index < visibleLines ? 0 : -10
                  }}
                  transition={{ 
                    duration: 0.3, 
                    delay: line.delay,
                    ease: "easeOut"
                  }}
                  className={`${
                    line.text.startsWith('✓') 
                      ? 'text-accent' 
                      : line.text.startsWith('$') 
                        ? 'text-gray-300'
                        : 'text-gray-500'
                  }`}
                >
                  {line.text}
                  {index === visibleLines - 1 && line.text.endsWith('_') && (
                    <span className="inline-block w-2 h-4 ml-1 bg-accent animate-pulse" />
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-6"
          >
            {[
              { label: "Production Systems", value: "47+" },
              { label: "Vectors Processed", value: "100M+" },
              { label: "Cost Reduction", value: "67%" },
              { label: "Uptime", value: "99.97%" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl sm:text-3xl font-light text-accent">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-gray-500 mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-4 pt-4"
          >
            <Link
              href="/projects"
              className="inline-flex items-center justify-center gap-2 text-black font-medium bg-accent hover:bg-accent/90 px-6 py-3 rounded-lg transition-colors duration-200"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 7h18m-18 0v11a3 3 0 003 3h12a3 3 0 003-3V7m-18 0V6a3 3 0 013-3h12a3 3 0 013 3v1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M8 11h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              View Production Work
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 text-accent border border-accent/30 hover:border-accent hover:bg-accent/5 px-6 py-3 rounded-lg transition-all duration-200"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 12h8m-4-4v8m9-4a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Start Building Together
            </Link>
          </motion.div>

          {/* Subtle scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
          >
            <div className="flex flex-col items-center gap-2 text-gray-600">
              <span className="text-xs uppercase tracking-widest">Scroll</span>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                className="w-[1px] h-8 bg-gradient-to-b from-gray-600 to-transparent"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}