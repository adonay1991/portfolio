"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useSiteContent } from "@/hooks/useSiteContent";
import { useRef, useEffect, useState, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

// Knowledge visualization component for the implementation insights section
function KnowledgeVisualization() {
  const meshRef = useRef<THREE.Group>(null);
  
  // Animation for the knowledge network
  useFrame((state) => {
    if (meshRef.current) {
      // Rotate slowly
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.15;
      meshRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.2) * 0.1;
      
      // Breathing effect
      const breathe = Math.sin(state.clock.getElapsedTime() * 0.4) * 0.05 + 1;
      meshRef.current.scale.set(breathe, breathe, breathe);
    }
  });
  
  // Materials for knowledge graph
  const mainMaterial = useMemo(() => new THREE.MeshBasicMaterial({ color: "#00FFA3" }), []);
  const nodeMaterial = useMemo(() => new THREE.MeshBasicMaterial({ color: "#00FFA3", opacity: 0.7, transparent: true }), []);
  const lineMaterial = useMemo(() => new THREE.LineBasicMaterial({ color: "#00FFA3", opacity: 0.4, transparent: true }), []);
  
  // Geometries for the knowledge graph
  const sphereGeometryMain = useMemo(() => new THREE.SphereGeometry(0.2, 16, 16), []);
  const sphereGeometryNode = useMemo(() => new THREE.SphereGeometry(0.1, 12, 12), []);
  const sphereGeometrySmall = useMemo(() => new THREE.SphereGeometry(0.05, 8, 8), []);
  
  // Connection lines for knowledge graph
  const connectionGeometries = useMemo(() => {
    // Define connection points in 3D space
    const connections = [
      [[0, 0, 0], [0.6, 0.4, 0]],
      [[0, 0, 0], [-0.6, 0.4, 0]],
      [[0, 0, 0], [0, 0.7, 0]],
      [[0, 0, 0], [0.5, -0.5, 0.3]],
      [[0, 0, 0], [-0.5, -0.5, 0.3]],
      [[0.6, 0.4, 0], [0, 0.7, 0]],
      [[-0.6, 0.4, 0], [0, 0.7, 0]],
    ];
    
    return connections.map(points => {
      const geometry = new THREE.BufferGeometry();
      const positions = new Float32Array(6);
      
      // Start point
      positions[0] = points[0][0];
      positions[1] = points[0][1];
      positions[2] = points[0][2];
      
      // End point
      positions[3] = points[1][0];
      positions[4] = points[1][1];
      positions[5] = points[1][2];
      
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      return geometry;
    });
  }, []);
  
  return (
    <group ref={meshRef}>
      {/* Main knowledge node */}
      <mesh position={[0, 0, 0]} geometry={sphereGeometryMain} material={mainMaterial} />
      
      {/* Knowledge nodes */}
      <mesh position={[0.6, 0.4, 0]} geometry={sphereGeometryNode} material={nodeMaterial} />
      <mesh position={[-0.6, 0.4, 0]} geometry={sphereGeometryNode} material={nodeMaterial} />
      <mesh position={[0, 0.7, 0]} geometry={sphereGeometryNode} material={nodeMaterial} />
      <mesh position={[0.5, -0.5, 0.3]} geometry={sphereGeometryNode} material={nodeMaterial} />
      <mesh position={[-0.5, -0.5, 0.3]} geometry={sphereGeometryNode} material={nodeMaterial} />
      
      {/* Small knowledge particles */}
      {[...Array(8)].map((_, i) => {
        const angle = (i / 8) * Math.PI * 2;
        const radius = 0.4 + Math.random() * 0.3;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius * 0.7;
        const z = (Math.random() - 0.5) * 0.2;
        
        return (
          <mesh 
            key={`particle-${i}`} 
            position={[x, y, z]} 
            geometry={sphereGeometrySmall} 
            material={nodeMaterial}
          />
        );
      })}
      
      {/* Knowledge connections */}
      {connectionGeometries.map((geometry, i) => (
        <lineSegments key={`connection-${i}`} geometry={geometry} material={lineMaterial} />
      ))}
    </group>
  );
}

function AnimatedKnowledgeViz() {
  return (
    <div className="h-40 w-40 mx-auto lg:mx-0">
      <Canvas camera={{ position: [0, 0, 2.5], fov: 50 }}>
        <KnowledgeVisualization />
      </Canvas>
    </div>
  );
}

// Technical blog post icons mapping
const postIcons = {
  "thinking-slowly": (
    <svg
      className="w-6 h-6 text-accent"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      aria-label="Thinking Icon"
    >
      <title>Thinking Icon</title>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
      />
    </svg>
  ),
  "learning-from-failure": (
    <svg
      className="w-6 h-6 text-accent"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      aria-label="Learning Icon"
    >
      <title>Learning From Failure Icon</title>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
      />
    </svg>
  ),
  "theory-practice-gap": (
    <svg
      className="w-6 h-6 text-accent"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      aria-label="Implementation Icon"
    >
      <title>Theory Practice Gap Icon</title>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
      />
    </svg>
  ),
};

export default function TechnicalBlog() {
  const {
    home: { featuredPosts },
  } = useSiteContent();
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { 
        threshold: 0.1,
        rootMargin: '100px' 
      }
    );
    
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    
    return () => {
      observer.disconnect();
    };
  }, []);
  
  // Simplified background grid to reduce DOM nodes
  const gridPattern = useMemo(() => {
    return (
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="h-full w-full grid grid-cols-6 md:grid-cols-12 gap-4">
            {Array(6).fill(0).map((_, i) => (
              <div key={`grid-line-${i}`} className="border-l border-accent/30 h-full" />
            ))}
          </div>
        </div>
      </div>
    );
  }, []);

  return (
    <section ref={sectionRef} className="py-16 bg-[#0A0A0A] relative">
      {/* Terminal window background effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] max-w-full h-[400px] bg-gradient-to-b from-accent/5 to-transparent opacity-30 blur-3xl pointer-events-none"></div>
      
      {/* Render grid background when visible */}
      {isVisible && gridPattern}
      
      <div className="container relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-start justify-between flex-wrap gap-8 mb-12"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center font-mono text-sm tracking-wide uppercase mb-4">
              <span className="text-accent">#</span>
              <span className="text-gray-400 ml-2">Technical Blog</span>
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-display font-light tracking-tight text-white mb-6">
              Implementation <span className="text-accent">Insights</span>
            </h2>
            
            <p className="text-lg text-gray-400 font-light leading-relaxed">
              Technical deep dives into AI architecture patterns, implementation
              strategies, and performance optimization techniques from real-world
              projects.
            </p>
          </div>
          
          {/* Knowledge visualization with Three.js */}
          {isVisible && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <AnimatedKnowledgeViz />
            </motion.div>
          )}
          
          <Link
            href="/blog"
            className="group inline-flex items-center font-mono text-sm text-accent hover:text-white transition-colors duration-300 border border-accent/30 hover:border-accent px-6 py-3 rounded"
          >
            View all technical articles
            <svg
              className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform duration-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredPosts.posts.map((post, index) => (
            <motion.div
              key={post.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.2,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="h-full"
            >
              <Link href={`/blog/${post.slug}`} className="block h-full">
                <motion.div
                  className="bg-gray-900/30 rounded-2xl border border-gray-800 hover:border-accent/30 transition-all duration-300 group relative h-full flex flex-col overflow-hidden"
                  whileHover={{
                    scale: 1.02,
                    transition: {
                      duration: 0.3,
                      ease: [0.43, 0.13, 0.23, 0.96],
                    },
                  }}
                >
                  {/* Header Bar */}
                  <div className="px-6 py-3 bg-gray-800/50 border-b border-gray-700 flex justify-between items-center">
                    <div className="font-mono text-xs text-gray-400">
                      {post.slug}.mdx
                    </div>
                    <div className="flex space-x-1">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="p-6 flex-grow flex flex-col">
                    <div className="flex items-start justify-between mb-4">
                      <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.5,
                          delay: index * 0.2 + 0.3,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                      >
                        {postIcons[post.slug as keyof typeof postIcons]}
                      </motion.div>
                      <span className="text-xs font-medium text-accent/90 font-mono px-2.5 py-1 rounded-full bg-accent/10 border border-accent/20">
                        {post.category}
                      </span>
                    </div>

                    <h3 className="text-xl text-white font-display mb-4 group-hover:text-accent transition-colors duration-300">
                      {post.title}
                    </h3>
                    
                    <p className="text-gray-400 text-sm mb-6 group-hover:text-gray-300 transition-colors duration-300 flex-grow">
                      {post.description}
                    </p>
                    
                    {/* Code snippet preview */}
                    <div className="mb-4 bg-gray-900/70 rounded-lg border border-gray-800 p-3 font-mono text-xs text-gray-400 max-h-24 overflow-hidden">
                      <div className="text-accent"># Code preview</div>
                      <div>{generateCodePreview(post.slug)}</div>
                    </div>
                    
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs font-medium text-accent/90 font-mono px-2.5 py-1 rounded-full bg-accent/10 border border-accent/20 group-hover:bg-accent/15 group-hover:border-accent/30 transition-all duration-300 whitespace-nowrap"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex items-center justify-between text-sm text-gray-500 mt-auto">
                      <time className="font-mono">{post.date}</time>
                      <span className="flex items-center gap-2">
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          aria-label="Read time"
                        >
                          <title>Read time</title>
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                        {post.readTime}
                      </span>
                    </div>
                  </div>
                  
                  {/* Footer with "Read article" button */}
                  <div className="px-6 py-3 bg-gray-800/30 border-t border-gray-700 group-hover:border-accent/20 transition-colors duration-300">
                    <span className="text-accent text-sm font-mono flex items-center justify-between">
                      <span>Read article</span>
                      <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </span>
                  </div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>
        
        {/* Newsletter Sign-up Component */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 bg-gray-900/30 rounded-2xl border border-gray-800 p-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-flex items-center font-mono text-xs text-accent tracking-wide uppercase mb-3 px-2 py-1 rounded-md bg-accent/10">
                Technical Newsletter
              </div>
              <h3 className="text-2xl font-display font-light text-white mb-4">
                Implementation Insights & Architecture Patterns
              </h3>
              <p className="text-gray-400">
                A technical newsletter focused on AI system implementation details,
                architecture patterns, and production optimization strategies.
                No marketing content, just technical insights.
              </p>
            </div>
            
            <div className="bg-gray-900/50 rounded-xl border border-gray-800 p-6">
              <form className="space-y-4">
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-mono text-accent">
                    Your email address
                  </label>
                  <div className="flex">
                    <input
                      type="email"
                      id="email"
                      placeholder="dev@example.com"
                      className="flex-1 bg-gray-800 border border-gray-700 rounded-l-lg py-2 px-4 text-white focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent font-mono"
                    />
                    <button
                      type="submit"
                      className="bg-accent text-black font-mono py-2 px-4 rounded-r-lg hover:bg-accent/90 transition-colors duration-300"
                    >
                      Subscribe
                    </button>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <input 
                    type="checkbox" 
                    id="consent" 
                    className="mt-1 bg-gray-800 border border-gray-700 rounded-sm"
                  />
                  <label htmlFor="consent" className="text-xs text-gray-400">
                    I consent to receive technical content about AI implementation patterns.
                    You can unsubscribe at any time. No marketing emails.
                  </label>
                </div>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Helper function to generate code preview snippets based on post slug
function generateCodePreview(slug: string) {
  const codeSnippets: Record<string, string> = {
    "thinking-slowly": `// Creating deliberate thinking time
function scheduleThinkingTime() {
  const deepThinkingBlocks = [
    { day: "Monday", startTime: "09:00", duration: 90 },
    { day: "Thursday", startTime: "09:00", duration: 90 }
  ];
  // Protect this time rigorously...`,
    
    "learning-from-failure": `// Framework of Failure implementation
class ResilienceStrategy {
  constructor() {
    this.preventiveMeasures = [];
    this.detectionMechanisms = [];
    this.responseCapabilities = [];
  }
  
  // Add circuit breakers, rate limiters...`,
    
    "theory-practice-gap": `// Implementation in thin vertical slices
function implementVerticalSlice(model) {
  // Build minimal version of the entire system first
  const skeleton = model.createMinimalImplementation();
  
  // Iterate and refine based on feedback
  const feedback = collectEarlyFeedback(skeleton);`
  };

  return codeSnippets[slug] || "// Code preview not available";
}