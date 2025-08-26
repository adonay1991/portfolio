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
          className="h-10 w-auto max-w-[160px] opacity-20 group-hover:opacity-35 transition-opacity duration-1000 filter grayscale"
        />
      ) : (
        <brand.logo className="opacity-20 group-hover:opacity-35 transition-opacity duration-1000 text-gray-600 group-hover:text-gray-500 h-10 w-auto max-w-[160px] filter grayscale" />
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

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.5, 1, 1, 0.5]);
  const y = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [10, 0, 0, -10]);
  
  // Only apply scale transform if not in reduced motion mode
  const scale = !isReducedMotion ? 
    useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.98, 1, 1, 0.98]) :
    undefined;

  return (
    <motion.div
      ref={containerRef}
      style={{
        opacity,
        y,
        ...(scale ? { scale } : {}),
      }}
      className="w-full py-12 overflow-hidden bg-gradient-to-b from-gray-950 via-gray-950 to-gray-950 relative"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
    >
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1a1a1a_1px,transparent_1px),linear-gradient(to_bottom,#1a1a1a_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-[0.02]" />
      
      {/* Edge fades - matching the gradient */}
      <div className="absolute left-0 top-0 w-20 md:w-32 h-full bg-gradient-to-r from-gray-950 to-transparent z-10" />
      <div className="absolute right-0 top-0 w-20 md:w-32 h-full bg-gradient-to-l from-gray-950 to-transparent z-10" />

      <div className="container relative">
        <div className="text-center mb-10">
          <p className="text-gray-500 text-xs tracking-[0.2em] uppercase font-mono">
            // worked_with.indirect()
          </p>
          <p className="text-gray-600 text-xs mt-2 font-mono">
            via Accenture, Everis, Sopra Steria, Relevant Traffic
          </p>
        </div>

        <div className="flex gap-16 items-center justify-center">
          <motion.div
            className="flex gap-12 md:gap-16 items-center"
            animate={!isReducedMotion ? {
              x: [0, isMobile ? -800 : -1600],
            } : {}}
            transition={{
              duration: isMobile ? 300 : 360, // Even slower for ultra subtle effect
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
          >
            {/* First batch of logos - minimum needed for visual effect */}
            {visibleBrands.map((brand, index) => (
              <div
                key={`${brand.name}-${index}`}
                className="flex-shrink-0 group relative"
              >
                <div className="h-14 w-28 md:w-40 relative flex items-center justify-center">
                  <BrandLogo brand={brand} />
                </div>
              </div>
            ))}
            
            {/* Second batch of logos to give impression of infinite loop */}
            {/* Only show a few on mobile */}
            {visibleBrands.slice(0, isMobile ? 3 : 5).map((brand, index) => (
              <div
                key={`${brand.name}-repeat-${index}`}
                className="flex-shrink-0 group relative"
              >
                <div className="h-14 w-28 md:w-40 relative flex items-center justify-center">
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