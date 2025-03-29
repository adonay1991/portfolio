"use client";

import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useScroll, motion, useTransform } from "framer-motion";
import * as THREE from "three";
import { Text, useTexture } from "@react-three/drei";

function TransitionLines({ 
  scrollY, 
  comment = "// technical implementation"
}: { 
  scrollY: any;
  comment?: string;
}) {
  const meshRef = useRef<THREE.Group>(null);
  const linesMaterial = useRef<THREE.LineBasicMaterial>(null);

  // Create lines for a grid pattern
  const linesGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    const vertices = [];

    // Horizontal lines
    for (let i = -5; i <= 5; i += 1) {
      vertices.push(-10, i * 0.2, 0);
      vertices.push(10, i * 0.2, 0);
    }

    // Vertical lines
    for (let i = -10; i <= 10; i += 2) {
      vertices.push(i, -1, 0);
      vertices.push(i, 1, 0);
    }

    // Create a Float32Array from the vertices
    const positions = new Float32Array(vertices);
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    
    return geometry;
  }, []);

  // Create points for a particle effect
  const pointsGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    const count = 100;
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 20;
      positions[i3 + 1] = (Math.random() - 0.5) * 2;
      positions[i3 + 2] = (Math.random() - 0.5) * 0.5;
      
      sizes[i] = Math.random() * 0.05 + 0.01;
    }
    
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    
    return geometry;
  }, []);

  // Animation based on scroll
  useFrame((state) => {
    if (meshRef.current) {
      const scrollPos = scrollY.get();
      // Subtle movement based on scroll
      meshRef.current.rotation.x = THREE.MathUtils.lerp(
        meshRef.current.rotation.x,
        -scrollPos * 0.001,
        0.05
      );
      meshRef.current.rotation.y = THREE.MathUtils.lerp(
        meshRef.current.rotation.y,
        scrollPos * 0.0005,
        0.05
      );
      
      // Pulse effect on opacity
      const time = state.clock.getElapsedTime();
      if (linesMaterial.current) {
        linesMaterial.current.opacity = 0.2 + Math.sin(time * 0.5) * 0.1;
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
          opacity={0.2} 
          blending={THREE.AdditiveBlending}
          linewidth={1}
        />
      </lineSegments>
      
      {/* Particles */}
      <points geometry={pointsGeometry}>
        <pointsMaterial 
          color="#00FFA3" 
          size={0.05} 
          transparent 
          opacity={0.4} 
          blending={THREE.AdditiveBlending}
          sizeAttenuation 
        />
      </points>
      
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
        opacity={0.7}
      >
        {comment}
      </Text>
    </group>
  );
}

function ShaderPlane() {
  const planeRef = useRef<THREE.Mesh>(null);
  const material = useRef<THREE.ShaderMaterial>(null);
  
  // Custom shader for a dynamic tech-looking background
  const shaderUniforms = useMemo(() => ({
    uTime: { value: 0 },
    uColor: { value: new THREE.Color("#00FFA3") },
    uOpacity: { value: 0.2 },
  }), []);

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
      
      float grid(vec2 uv, float size) {
        vec2 grid = fract(uv * size);
        return step(0.02, min(grid.x, grid.y));
      }
      
      void main() {
        // Center UVs
        vec2 centeredUv = vUv - 0.5;
        
        // Grid pattern
        float gridPattern = grid(vUv, 20.0);
        
        // Radial gradient
        float distance = length(centeredUv);
        float radialGradient = 1.0 - smoothstep(0.0, 0.7, distance);
        
        // Combine effects
        float alpha = gridPattern * radialGradient * uOpacity;
        alpha *= (0.8 + sin(uTime * 0.5) * 0.2); // Pulse effect
        
        gl_FragColor = vec4(uColor, alpha);
      }
    `,
  };
  
  useFrame((state) => {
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

export default function SectionTransition({ 
  comment = "// technical implementation", 
  height = "h-32" 
}: { 
  comment?: string; 
  height?: string;
}) {
  const { scrollY } = useScroll();
  const containerRef = useRef<HTMLDivElement>(null);
  const parallaxY = useTransform(scrollY, [0, 1000], [0, 150]);
  
  return (
    <div className={`relative ${height} w-full overflow-hidden`}>
      {/* Three.js canvas for advanced effects */}
      <div className="absolute inset-0 opacity-80">
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
          <TransitionLines scrollY={scrollY} comment={comment} />
          <ShaderPlane />
        </Canvas>
      </div>
      
      {/* Additional decorative elements with parallax */}
      <motion.div 
        className="absolute inset-0 pointer-events-none"
        style={{ y: parallaxY }}
        ref={containerRef}
      >
        <div className="absolute left-0 right-0 top-1/2 transform -translate-y-1/2 w-full h-[1px] bg-accent/10"></div>
        <div className="absolute left-1/4 top-1/2 transform -translate-y-1/2 w-[1px] h-8 bg-accent/20"></div>
        <div className="absolute right-1/4 top-1/2 transform -translate-y-1/2 w-[1px] h-8 bg-accent/20"></div>
      </motion.div>
    </div>
  );
}