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
    <section className="relative min-h-[100vh] min-h-[100dvh] bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 flex flex-col justify-center overflow-hidden pt-[clamp(4rem,8vh,6rem)] pb-[clamp(2rem,4vh,4rem)]">
      {/* Subtle grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1a1a1a_1px,transparent_1px),linear-gradient(to_bottom,#1a1a1a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30" />
      
      {/* Subtle gradient orb */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-radial from-accent/10 via-transparent to-transparent blur-3xl opacity-30" />

      {/* Main content with fluid responsive padding */}
      <div className="relative z-10 w-full mx-auto px-[clamp(1rem,2vw,2rem)] max-w-[min(1440px,100%)] lg:px-[clamp(1.5rem,3vw,3rem)]">
        <div className="max-w-4xl mx-auto space-y-[clamp(1.5rem,3vh,2rem)]">
          {/* Main headline with fluid typography */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-[clamp(0.75rem,1.5vh,1rem)]"
          >
            <h1 className="font-display font-light tracking-tight text-white leading-[1.1]
              text-[clamp(2rem,4vw+1rem,3rem)]
              sm:text-[clamp(2.5rem,5vw+1rem,3.5rem)]
              md:text-[clamp(3rem,6vw+1rem,4.5rem)]
              lg:text-[clamp(3.5rem,7vw+1rem,5.5rem)]">
              Building AI Systems
              <span className="block text-accent">That Actually Work</span>
            </h1>
            
            <div className="flex items-center gap-[clamp(0.75rem,1vw,1rem)] text-gray-400 font-mono">
              <span className="text-accent text-[clamp(1rem,1.5vw,1.25rem)]">›</span>
              <p className="text-[clamp(0.875rem,1vw+0.25rem,1.125rem)] 
                sm:text-[clamp(1rem,1.2vw+0.25rem,1.25rem)]">
                18+ years shipping production code. Not demos. Real systems.
              </p>
            </div>
          </motion.div>

          {/* Terminal animation with better responsive sizing */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="bg-black/30 backdrop-blur-sm border border-gray-900/50 rounded-lg 
              p-[clamp(0.75rem,1.5vw,1rem)] 
              sm:p-[clamp(1rem,2vw,1.5rem)]
              max-h-[clamp(200px,30vh,350px)] overflow-y-auto
              scrollbar-thin scrollbar-thumb-accent/30 hover:scrollbar-thumb-accent/50
              font-mono"
          >
            <div className="flex items-center gap-[clamp(0.375rem,0.5vw,0.5rem)] 
              mb-[clamp(0.75rem,1.5vw,1rem)]">
              <div className="w-[clamp(0.625rem,1vw,0.75rem)] h-[clamp(0.625rem,1vw,0.75rem)] rounded-full bg-red-500" />
              <div className="w-[clamp(0.625rem,1vw,0.75rem)] h-[clamp(0.625rem,1vw,0.75rem)] rounded-full bg-yellow-500" />
              <div className="w-[clamp(0.625rem,1vw,0.75rem)] h-[clamp(0.625rem,1vw,0.75rem)] rounded-full bg-green-500" />
              <span className="ml-[clamp(0.375rem,0.75vw,0.5rem)] text-gray-500 
                text-[clamp(0.625rem,0.75vw+0.125rem,0.75rem)]">
                production.terminal
              </span>
            </div>
            
            <div className="space-y-[clamp(0.375rem,0.75vw,0.5rem)]">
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
                  className={`text-[clamp(0.75rem,0.9vw+0.125rem,0.875rem)]
                    sm:text-[clamp(0.875rem,1vw+0.125rem,1rem)] 
                    ${
                    line.text.startsWith('✓') 
                      ? 'text-accent' 
                      : line.text.startsWith('$') 
                        ? 'text-gray-300'
                        : 'text-gray-500'
                  }`}
                >
                  {line.text}
                  {index === visibleLines - 1 && line.text.endsWith('_') && (
                    <span className="inline-block w-[clamp(0.375rem,0.5vw,0.5rem)] 
                      h-[clamp(0.75rem,1vw,1rem)] ml-1 bg-accent animate-pulse" />
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Stats row with improved responsive grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            className="grid grid-cols-2 sm:grid-cols-4 
              gap-[clamp(0.75rem,1.5vw,1rem)]
              py-[clamp(1rem,2vw,1.5rem)]"
          >
            {[
              { label: "Production Systems", value: "47+" },
              { label: "Vectors Processed", value: "100M+" },
              { label: "Cost Reduction", value: "67%" },
              { label: "Uptime", value: "99.97%" },
            ].map((stat, index) => (
              <div key={index} className="text-center space-y-[clamp(0.125rem,0.25vw,0.25rem)]">
                <div className="font-light text-accent 
                  text-[clamp(1.25rem,2vw+0.5rem,1.875rem)]
                  sm:text-[clamp(1.5rem,2.5vw+0.5rem,2.25rem)]">
                  {stat.value}
                </div>
                <div className="text-gray-500 
                  text-[clamp(0.625rem,0.8vw+0.125rem,0.75rem)]
                  sm:text-[clamp(0.75rem,0.9vw+0.125rem,0.875rem)]">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>

          {/* CTA buttons with fluid sizing */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-[clamp(0.75rem,1.5vw,1rem)] 
              pt-[clamp(0.75rem,1.5vw,1rem)]"
          >
            <Link
              href="/projects"
              className="inline-flex items-center justify-center 
                gap-[clamp(0.375rem,0.5vw,0.5rem)]
                text-black font-medium bg-accent hover:bg-accent/90 
                px-[clamp(1rem,2vw,1.5rem)] 
                py-[clamp(0.625rem,1vw,0.875rem)]
                text-[clamp(0.875rem,1vw+0.125rem,1rem)]
                rounded-[clamp(0.375rem,0.5vw,0.5rem)]
                transition-colors duration-200"
            >
              <svg className="w-[clamp(0.875rem,1vw+0.125rem,1rem)] h-[clamp(0.875rem,1vw+0.125rem,1rem)]" 
                viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 7h18m-18 0v11a3 3 0 003 3h12a3 3 0 003-3V7m-18 0V6a3 3 0 013-3h12a3 3 0 013 3v1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M8 11h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              View Production Work
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center 
                gap-[clamp(0.375rem,0.5vw,0.5rem)]
                text-accent border border-accent/30 hover:border-accent hover:bg-accent/5 
                px-[clamp(1rem,2vw,1.5rem)] 
                py-[clamp(0.625rem,1vw,0.875rem)]
                text-[clamp(0.875rem,1vw+0.125rem,1rem)]
                rounded-[clamp(0.375rem,0.5vw,0.5rem)]
                transition-all duration-200"
            >
              <svg className="w-[clamp(0.875rem,1vw+0.125rem,1rem)] h-[clamp(0.875rem,1vw+0.125rem,1rem)]" 
                viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 12h8m-4-4v8m9-4a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Start Building Together
            </Link>
          </motion.div>

        </div>
      </div>
    </section>
  );
}