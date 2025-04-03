"use client";

import { useRef, useMemo, useEffect, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useScroll, motion, useTransform } from "framer-motion";
import * as THREE from "three";
import { Text } from "@react-three/drei";

// Performance optimization: throttle rendering to specific frameRate
function useFrameRateControl(targetFPS = 30) {
  const lastUpdateTime = useRef(0);
  const frameInterval = useMemo(() => 1000 / targetFPS, [targetFPS]);

  return (callback: (state: any) => void) => {
    useFrame((state) => {
      const currentTime = state.clock.getElapsedTime() * 1000;
      if (currentTime - lastUpdateTime.current >= frameInterval) {
        lastUpdateTime.current = currentTime;
        callback(state);
      }
    });
  };
}

function TransitionLines({ 
  scrollY, 
  comment = "// technical implementation"
}: { 
  scrollY: any;
  comment?: string;
}) {
  const meshRef = useRef<THREE.Group>(null);
  const linesMaterial = useRef<THREE.LineBasicMaterial>(null);
  const throttledFrame = useFrameRateControl(24); // Lower frame rate for better performance
  const isVisible = useRef(true);
  const { width } = useThree(state => state.viewport);

  // Optimize for mobile - hide particles on small screens
  useEffect(() => {
    isVisible.current = width > 5; // Hide on small screens (roughly < 768px)
  }, [width]);

  // Create lines for a grid pattern - reduced number of lines
  const linesGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    const vertices = [];

    // Horizontal lines - reduced from 11 to 7 lines
    for (let i = -3; i <= 3; i += 1) {
      vertices.push(-8, i * 0.3, 0);
      vertices.push(8, i * 0.3, 0);
    }

    // Vertical lines - reduced from 11 to 7 lines
    for (let i = -6; i <= 6; i += 2) {
      vertices.push(i, -1, 0);
      vertices.push(i, 1, 0);
    }

    // Create a Float32Array from the vertices
    const positions = new Float32Array(vertices);
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    
    return geometry;
  }, []);

  // Create points for a particle effect - reduced count
  const pointsGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    const count = 50; // Reduced from 100 to 50
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 16;
      positions[i3 + 1] = (Math.random() - 0.5) * 2;
      positions[i3 + 2] = (Math.random() - 0.5) * 0.5;
      
      sizes[i] = Math.random() * 0.05 + 0.01;
    }
    
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    
    return geometry;
  }, []);

  // Animation based on scroll - throttled for better performance
  throttledFrame((state) => {
    if (meshRef.current) {
      const scrollPos = scrollY.get();
      // Subtle movement based on scroll, with less frequent updates
      meshRef.current.rotation.x = THREE.MathUtils.lerp(
        meshRef.current.rotation.x,
        -scrollPos * 0.0005, // Reduced intensity
        0.03 // Reduced intensity
      );
      meshRef.current.rotation.y = THREE.MathUtils.lerp(
        meshRef.current.rotation.y,
        scrollPos * 0.0003, // Reduced intensity
        0.03 // Reduced intensity
      );
      
      // Pulse effect on opacity - simpler math for better performance
      const time = state.clock.getElapsedTime();
      if (linesMaterial.current) {
        linesMaterial.current.opacity = 0.15 + Math.sin(time * 0.3) * 0.05; // Reduced intensity
      }
    }
  });

  return (
    <group ref={meshRef}>
      {/* Grid lines */}
      <lineSegments geometry={linesGeometry}>
        <lineBasicMaterial 
          ref={linesMaterial} 
          color="#00FFA3" 
          transparent 
          opacity={0.15} // Reduced opacity
          blending={THREE.AdditiveBlending}
          linewidth={1}
        />
      </lineSegments>
      
      {/* Particles - conditionally rendered based on viewport size */}
      {isVisible.current && (
        <points geometry={pointsGeometry}>
          <pointsMaterial 
            color="#00FFA3" 
            size={0.05} 
            transparent 
            opacity={0.3} // Reduced opacity
            blending={THREE.AdditiveBlending}
            sizeAttenuation 
          />
        </points>
      )}
      
      {/* Code comment text */}
      <Text
        position={[0, 0, 0.1]}
        color="#00FFA3"
        fontSize={0.3}
        fontWeight="300"
        maxWidth={8}
        textAlign="center"
        font="/fonts/GeistMonoVF.woff"
        anchorX="center"
        anchorY="middle"
        material-opacity={0.6}
        material-transparent={true}
      >
        {comment}
      </Text>
    </group>
  );
}

function ShaderPlane() {
  const planeRef = useRef<THREE.Mesh>(null);
  const material = useRef<THREE.ShaderMaterial>(null);
  const throttledFrame = useFrameRateControl(15); // Very low framerate for shader updates
  
  // Custom shader for a dynamic tech-looking background - simplified shader
  const shaderUniforms = useMemo(() => ({
    uTime: { value: 0 },
    uColor: { value: new THREE.Color("#00FFA3") },
    uOpacity: { value: 0.15 }, // Reduced opacity from 0.2 to 0.15
  }), []);

  // Simplified shader with fewer calculations
  const shader = {
    vertexShader: `
      varying vec2 vUv;
      
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uColor;
      uniform float uOpacity;
      varying vec2 vUv;
      
      // Simplified grid function
      float grid(vec2 uv, float size) {
        vec2 grid = fract(uv * size);
        return step(0.03, min(grid.x, grid.y)); // Larger grid cells, less detail
      }
      
      void main() {
        // Center UVs
        vec2 centeredUv = vUv - 0.5;
        
        // Grid pattern - reduced detail (20.0 -> 15.0)
        float gridPattern = grid(vUv, 15.0);
        
        // Simplified radial gradient - less detail
        float distance = length(centeredUv);
        float radialGradient = 1.0 - smoothstep(0.0, 0.8, distance);
        
        // Combine effects - simplified
        float alpha = gridPattern * radialGradient * uOpacity;
        // Slower pulse effect (0.5 -> 0.3)
        alpha *= (0.8 + sin(uTime * 0.3) * 0.1);
        
        gl_FragColor = vec4(uColor, alpha);
      }
    `,
  };
  
  // Use the throttled frame rate control
  throttledFrame((state) => {
    if (material.current) {
      material.current.uniforms.uTime.value = state.clock.getElapsedTime();
    }
  });
  
  return (
    <mesh ref={planeRef} position={[0, 0, -0.5]} rotation={[0, 0, 0]}>
      <planeGeometry args={[20, 4, 1, 1]} />
      <shaderMaterial 
        ref={material}
        vertexShader={shader.vertexShader}
        fragmentShader={shader.fragmentShader}
        uniforms={shaderUniforms}
        transparent
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

// Main component with lazy loading of Three.js content
export default function SectionTransition({ 
  comment = "// technical implementation", 
  height = "h-32" 
}: { 
  comment?: string; 
  height?: string;
}) {
  const { scrollY } = useScroll();
  const containerRef = useRef<HTMLDivElement>(null);
  const parallaxY = useTransform(scrollY, [0, 2000], [0, 200], { clamp: true });
  const [isInView, setIsInView] = useState(false);
  const [shouldReduceMotion, setShouldReduceMotion] = useState(false);
  
  // Check if element is in view and if user prefers reduced motion
  useEffect(() => {
    if (!containerRef.current) return;
    
    // Check for reduced motion preference
    setShouldReduceMotion(
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
    
    // Setup intersection observer for performance optimization
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsInView(entry.isIntersecting);
        });
      },
      { rootMargin: "100px" }
    );
    
    observer.observe(containerRef.current);
    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
      }
    };
  }, []);

  // Fallback simple version when not in view or user prefers reduced motion
  if (!isInView || shouldReduceMotion) {
    return (
      <div className={`relative ${height} w-full overflow-hidden bg-[#0A0A0A]`}>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-[1px] w-full max-w-4xl bg-gradient-to-r from-transparent via-accent/30 to-transparent"></div>
          <div className="absolute font-mono text-accent/60 text-sm">{comment}</div>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative ${height} w-full overflow-hidden`} ref={containerRef}>
      {/* Three.js canvas for advanced effects */}
      <div className="absolute inset-0 opacity-80">
        <Canvas 
          camera={{ position: [0, 0, 5], fov: 45 }}
          dpr={[1, 1.5]} // Limit resolution
          frameloop="demand" // Only render when needed
          performance={{ min: 0.5 }} // Allow ThreeJS to adjust performance as needed
        >
          <TransitionLines scrollY={scrollY} comment={comment} />
          <ShaderPlane />
        </Canvas>
      </div>
      
      {/* Fallback/additional simple decorative elements with parallax */}
      <motion.div 
        className="absolute inset-0 pointer-events-none"
        style={{ y: parallaxY }}
      >
        <div className="absolute left-0 right-0 top-1/2 transform -translate-y-1/2 w-full h-[1px] bg-accent/10"></div>
      </motion.div>
    </div>
  );
}