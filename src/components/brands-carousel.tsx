"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect, memo, useMemo } from "react";
import dynamic from 'next/dynamic';

// Dynamically import brand logos for better performance
const BankinterLogo = dynamic(() => import("./bankinter"), { ssr: false });
const BBVALogo = dynamic(() => import("./bbva"), { ssr: false });
const GoogleLogo = dynamic(() => import("./google"), { ssr: false });
const DecathlonLogo = dynamic(() => import("./decathlon"), { ssr: false });
const ElCorteInglesLogo = dynamic(() => import("./elcorteingles"), { ssr: false });
const TelePizzaLogo = dynamic(() => import("./telepizza"), { ssr: false });
const SanytolLogo = dynamic(() => import("./sanytol"), { ssr: false });
const SantanderLogo = dynamic(() => import("./santander"), { ssr: false });
const SanitasLogo = dynamic(() => import("./sanitas"), { ssr: false });

interface Brand {
  name: string;
  logo: string | React.ComponentType<{ className?: string }>;
  priority?: boolean;
}

// Memoized logo component to reduce re-renders
const BrandLogo = memo(({ brand }: { brand: Brand }) => {
  return (
    <div className="relative flex flex-col items-center">
      {typeof brand.logo === "string" ? (
        <img
          src={brand.logo}
          alt={brand.name}
          loading="lazy"
          className="h-8 w-auto max-w-[140px] opacity-30 group-hover:opacity-60 transition-all duration-500 filter grayscale group-hover:grayscale-0"
        />
      ) : (
        <brand.logo className="opacity-30 group-hover:opacity-60 transition-all duration-500 text-gray-400 group-hover:text-gray-300 h-8 w-auto max-w-[140px] filter grayscale group-hover:grayscale-0" />
      )}
    </div>
  );
});

BrandLogo.displayName = "BrandLogo";

// Only high-priority brands are included in the first batch for better initial load
const brands: Brand[] = [
  { name: "Google", logo: GoogleLogo, priority: true },
  { name: "BBVA", logo: BBVALogo, priority: true },
  { name: "Santander", logo: SantanderLogo, priority: true },
  { name: "Bankinter", logo: BankinterLogo },
  { name: "Sanitas", logo: SanitasLogo },
  { name: "El Corte Inglés", logo: ElCorteInglesLogo },
  { name: "Decathlon", logo: DecathlonLogo },
  { name: "Telepizza", logo: TelePizzaLogo },
  { name: "Sanytol", logo: SanytolLogo },
];

// Simplified motion settings for better performance
const hoverTransition = { 
  type: "tween", 
  duration: 0.3, 
  ease: [0.25, 0.1, 0.25, 1] 
};

export default function BrandsCarousel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  
  // Load all brands on wide screens, only priority brands on mobile
  const visibleBrands = useMemo(() => {
    return isMobile ? brands.filter(b => b.priority) : brands;
  }, [isMobile]);
  
  // Effect to check device capabilities
  useEffect(() => {
    // Check for reduced motion preference
    setIsReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    
    // Check for mobile viewport
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => {
      window.removeEventListener('resize', checkMobile);
    };
  }, []);
  
  // Optimized scroll transforms with fewer control points
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [20, 0, 0, -20]);
  
  // Only apply scale transform if not in reduced motion mode
  const scale = !isReducedMotion ? 
    useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.97, 1, 1, 0.97]) :
    undefined;

  return (
    <motion.div
      ref={containerRef}
      style={{
        opacity,
        y,
        ...(scale ? { scale } : {}),
      }}
      className="w-full py-12 overflow-hidden bg-gradient-to-b from-black to-gray-950/50 relative border-t border-gray-900/30"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      {/* Edge fades */}
      <div className="absolute left-0 top-0 w-20 md:w-28 h-full bg-gradient-to-r from-black via-black/50 to-transparent z-10" />
      <div className="absolute right-0 top-0 w-20 md:w-28 h-full bg-gradient-to-l from-black via-black/50 to-transparent z-10" />

      <div className="container relative">
        <div className="text-center mb-8">
          <p className="text-gray-500 text-xs tracking-[0.2em] uppercase font-mono">
            // Client projects via consulting firms
          </p>
          <p className="text-gray-600 text-xs mt-1 font-mono">
            indirect collaborations through Accenture, Everis, Sopra Steria, Relevant Traffic
          </p>
        </div>

        <div className="flex gap-16 items-center justify-center">
          <motion.div
            className="flex gap-8 md:gap-12 items-center"
            animate={!isReducedMotion ? {
              x: [0, isMobile ? -800 : -1600],
            } : {}}
            transition={{
              duration: isMobile ? 200 : 240, // Very slow for subtle effect
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
          >
            {/* First batch of logos - minimum needed for visual effect */}
            {visibleBrands.map((brand, index) => (
              <div
                key={`${brand.name}-${index}`}
                className="flex-shrink-0 group relative cursor-pointer"
              >
                <div className="h-14 w-28 md:w-40 relative flex items-center justify-center">
                  {/* Subtle glow effect on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-accent/5 to-transparent rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-500" />
                  <BrandLogo brand={brand} />
                </div>
              </div>
            ))}
            
            {/* Second batch of logos to give impression of infinite loop */}
            {/* Only show a few on mobile */}
            {visibleBrands.slice(0, isMobile ? 3 : 5).map((brand, index) => (
              <div
                key={`${brand.name}-repeat-${index}`}
                className="flex-shrink-0 group relative cursor-pointer"
              >
                <div className="h-14 w-28 md:w-40 relative flex items-center justify-center">
                  {/* Subtle glow effect on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-accent/5 to-transparent rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-500" />
                  <BrandLogo brand={brand} />
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}