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
          className="h-10 w-auto max-w-[160px] opacity-50 group-hover:opacity-100 transition-all duration-300 transform group-hover:scale-105"
        />
      ) : (
        <brand.logo className="opacity-50 group-hover:opacity-100 transition-all duration-300 text-white transform group-hover:scale-105 h-10 w-auto max-w-[160px]" />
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
      className="w-full py-8 overflow-hidden bg-[#0A0A0A] relative"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      {/* Edge fades */}
      <div className="absolute left-0 top-0 w-24 md:w-32 h-full bg-gradient-to-r from-[#0A0A0A] to-transparent z-10" />
      <div className="absolute right-0 top-0 w-24 md:w-32 h-full bg-gradient-to-l from-[#0A0A0A] to-transparent z-10" />

      <div className="container relative">
        <div className="text-center mb-6">
          <p className="text-gray-500 text-[0.65rem] tracking-[0.2em] uppercase font-mono">
            // Trusted by industry leaders
          </p>
        </div>

        <div className="flex gap-16 items-center justify-center">
          <motion.div
            className="flex gap-12 md:gap-16 items-center"
            animate={!isReducedMotion ? {
              x: [0, isMobile ? -1000 : -1920],
            } : {}}
            transition={{
              duration: isMobile ? 150 : 180, // Even slower for better performance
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
                <div className="h-16 w-32 md:w-48 relative flex items-center justify-center">
                  {/* Simple background instead of animated div for better performance */}
                  <div className="absolute inset-0 bg-white/[0.02] rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300" />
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
                <div className="h-16 w-32 md:w-48 relative flex items-center justify-center">
                  {/* Simple background instead of animated div for better performance */}
                  <div className="absolute inset-0 bg-white/[0.02] rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300" />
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