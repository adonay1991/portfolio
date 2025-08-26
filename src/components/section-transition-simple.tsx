"use client";

import { useRef, useCallback, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function SectionTransitionSimple({ 
  comment = "// technical implementation", 
  height = "h-24" 
}: { 
  comment?: string; 
  height?: string;
}) {
  const { scrollY } = useScroll();
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Performance optimization: Use a larger range for parallax to reduce update frequency
  const parallaxY = useTransform(scrollY, [0, 2000], [0, 200], {
    // This reduces the number of rerenders by limiting the precision
    clamp: true 
  });
  
  // Performance optimization: Reduce motion on lower-end devices
  const prefersReducedMotion = useRef(false);
  
  useEffect(() => {
    prefersReducedMotion.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);
  
  return (
    <div className={`relative ${height} w-full overflow-hidden bg-gradient-to-b from-gray-950 to-gray-950`}>
      {/* Subtle gradient background - static, no animation */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-950/10 via-transparent to-gray-950/10"></div>
      
      {/* Clean line separator */}
      <div className="absolute inset-0 flex items-center justify-center opacity-20">
        <div className="h-[1px] w-full max-w-4xl bg-gradient-to-r from-transparent via-gray-800 to-transparent"></div>
      </div>
      
      {/* Elements with parallax effect - conditionally rendered based on device capabilities */}
      <motion.div 
        className="absolute inset-0 pointer-events-none"
        style={prefersReducedMotion.current ? {} : { y: parallaxY }}
        ref={containerRef}
      >
        {/* Main code comment - the most important element */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 font-mono text-gray-600 text-xs tracking-wider whitespace-nowrap">
          {comment}
        </div>
      </motion.div>
    </div>
  );
}