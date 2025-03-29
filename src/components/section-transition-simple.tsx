"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function SectionTransitionSimple({ 
  comment = "// technical implementation", 
  height = "h-40" 
}: { 
  comment?: string; 
  height?: string;
}) {
  const { scrollY } = useScroll();
  const containerRef = useRef<HTMLDivElement>(null);
  const parallaxY = useTransform(scrollY, [0, 1000], [0, 150]);
  
  return (
    <div className={`relative ${height} w-full overflow-hidden bg-[#0A0A0A]`}>
      {/* Animated background elements */}
      <div className="absolute inset-0 bg-gradient-to-r from-accent/5 via-transparent to-accent/5 opacity-20"></div>
      
      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="h-full w-full" style={{ 
          backgroundImage: `
            linear-gradient(to right, rgba(0, 255, 163, 0.1) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0, 255, 163, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '20px 20px'
        }}></div>
      </div>
      
      {/* Elements with parallax effect */}
      <motion.div 
        className="absolute inset-0 pointer-events-none"
        style={{ y: parallaxY }}
        ref={containerRef}
      >
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-accent/20 transform -translate-y-1/2"></div>
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-accent/10 transform -translate-y-1/2 translate-y-4"></div>
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-accent/5 transform -translate-y-1/2 translate-y-8"></div>
        
        {/* Code comment */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 font-mono text-accent/60 text-sm whitespace-nowrap">
          {comment}
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-1/2 left-1/4 transform -translate-y-1/2 text-accent/30 text-xl font-mono">{`{`}</div>
        <div className="absolute top-1/2 right-1/4 transform -translate-y-1/2 text-accent/30 text-xl font-mono">{`}`}</div>
        
        <div className="absolute top-1/2 left-1/3 w-1 h-1 bg-accent/40 rounded-full transform -translate-y-1/2"></div>
        <div className="absolute top-1/2 right-1/3 w-1 h-1 bg-accent/40 rounded-full transform -translate-y-1/2"></div>
        
        {/* Vertical connectors */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[1px] h-8 bg-accent/20"></div>
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-[1px] h-8 bg-accent/20"></div>
      </motion.div>
      
      {/* Subtle animation */}
      <motion.div 
        className="absolute inset-0 bg-accent/5 opacity-0"
        animate={{ opacity: [0, 0.05, 0] }}
        transition={{ 
          duration: 3, 
          repeat: Infinity, 
          repeatType: "reverse" 
        }}
      />
    </div>
  );
}