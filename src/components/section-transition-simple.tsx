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
    <div className={`relative ${height} w-full overflow-hidden bg-[#0A0A0A]`}>
      {/* Subtle gradient background - static, no animation */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/20"></div>
      
      {/* Clean line separator */}
      <div className="absolute inset-0 flex items-center justify-center opacity-30">
        <div className="h-[1px] w-full max-w-4xl bg-gradient-to-r from-transparent via-accent to-transparent"></div>
      </div>
      
      {/* Elements with parallax effect - conditionally rendered based on device capabilities */}
      <motion.div 
        className="absolute inset-0 pointer-events-none"
        style={prefersReducedMotion.current ? {} : { y: parallaxY }}
        ref={containerRef}
      >
        {/* Main code comment - the most important element */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 font-mono text-accent/60 text-sm whitespace-nowrap">
          {comment}
        </div>
        
        {/* Minimal decorative elements - reduced for better performance */}
        <div className="absolute top-1/2 left-1/4 transform -translate-y-1/2 text-accent/30 text-base font-mono"># Section start</div>
        <div className="absolute top-1/2 right-1/4 transform -translate-y-1/2 text-accent/30 text-base font-mono"># Section end</div>
      </motion.div>
      
      {/* Subtle animation - optimized with longer duration and simplified values */}
      {!prefersReducedMotion.current && (
        <motion.div 
          className="absolute inset-0 bg-accent/5 opacity-0"
          animate={{ opacity: [0, 0.03, 0] }}
          transition={{ 
            duration: 5,  // Increased from 3 to 5 seconds
            repeat: Infinity, 
            repeatType: "reverse",
            ease: "linear" // Using linear for better performance than default ease
          }}
        />
      )}
    </div>
  );
}