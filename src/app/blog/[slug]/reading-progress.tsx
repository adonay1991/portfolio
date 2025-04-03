"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useState, useEffect } from "react";
import { ChevronUp } from "lucide-react";

export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });
  
  const [showScrollTop, setShowScrollTop] = useState(false);
  const progressText = useTransform(
    scrollYProgress, 
    [0, 1], 
    ["0%", "100%"]
  );
  
  // Mostrar/ocultar botón de volver arriba
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  // Función para volver arriba
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };
  
  return (
    <>
      {/* Top progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-accent origin-left z-50"
        style={{ scaleX }}
      />
      
      {/* Progress indicator */}
      <motion.div 
        className="fixed bottom-8 right-8 px-3 py-1.5 bg-black/70 backdrop-blur-sm border border-accent/20 rounded-full text-xs font-mono text-accent z-50 shadow-lg shadow-accent/5"
        style={{ 
          opacity: useTransform(scrollYProgress, [0, 0.05, 0.1, 1], [0, 0.5, 1, 1]),
          scale: useTransform(scrollYProgress, [0, 0.05, 0.1, 1], [0.8, 0.9, 1, 1])
        }}
      >
        <motion.span>
          {Math.round(scrollYProgress.get() * 100)}% read
        </motion.span>
      </motion.div>
      
      {/* Back to top button */}
      <motion.button
        onClick={scrollToTop}
        className="fixed bottom-20 right-8 p-3 bg-black/70 backdrop-blur-sm border border-accent/20 rounded-full text-accent z-50 shadow-lg shadow-accent/5 hover:bg-accent/10 transition-colors"
        initial={{ opacity: 0, y: 20 }}
        animate={{ 
          opacity: showScrollTop ? 1 : 0,
          y: showScrollTop ? 0 : 20
        }}
        transition={{ duration: 0.3 }}
        aria-label="Back to top"
      >
        <ChevronUp className="w-5 h-5" />
      </motion.button>
    </>
  );
}