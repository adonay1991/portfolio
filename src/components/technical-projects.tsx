"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useRef, useEffect, useState, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import * as THREE from "three";

// Animation component for technical metrics visualization
function MetricsVisualization() {
  const meshRef = useRef<THREE.Group>(null);
  
  // Direct animation without throttling
  useFrame((state) => {
    if (meshRef.current) {
      // Rotate slowly but consistently
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.2;
      
      // Breathing effect with good visibility
      const breathe = Math.sin(state.clock.getElapsedTime() * 0.5) * 0.05 + 1;
      meshRef.current.scale.set(breathe, breathe, breathe);
    }
  });
  
  // Create materials for better visuals
  const mainMaterial = useMemo(() => new THREE.MeshBasicMaterial({ color: "#00FFA3" }), []);
  const nodeMaterial = useMemo(() => new THREE.MeshBasicMaterial({ color: "#00FFA3", opacity: 0.7, transparent: true }), []);
  const lineMaterial = useMemo(() => new THREE.LineBasicMaterial({ color: "#00FFA3", opacity: 0.5, transparent: true }), []);
  const secondaryLineMaterial = useMemo(() => new THREE.LineBasicMaterial({ color: "#00FFA3", opacity: 0.3, transparent: true }), []);
  
  // Create geometries for better performance
  const sphereGeometryLarge = useMemo(() => new THREE.SphereGeometry(0.15, 16, 16), []);
  const sphereGeometrySmall = useMemo(() => new THREE.SphereGeometry(0.1, 12, 12), []);
  
  // Line geometries for network connections
  const lineGeometries = useMemo(() => {
    return [-1, 0, 1].map(x => {
      const geometry = new THREE.BufferGeometry();
      const positions = new Float32Array(6);
      positions[0] = x * 0.6;
      positions[1] = 0;
      positions[2] = 0;
      positions[3] = 0;
      positions[4] = 0;
      positions[5] = 0;
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      return geometry;
    });
  }, []);
  
  // Secondary connection geometries
  const secondaryLineGeometries = useMemo(() => {
    const points = [
      [[-0.6, 0, 0], [0.6, 0, 0]],
      [[-0.6, 0, 0], [0, 0.4, 0]],
      [[0.6, 0, 0], [0, 0.4, 0]],
    ];
    
    return points.map(point => {
      const geometry = new THREE.BufferGeometry();
      const positions = new Float32Array(6);
      positions[0] = point[0][0];
      positions[1] = point[0][1];
      positions[2] = point[0][2];
      positions[3] = point[1][0];
      positions[4] = point[1][1];
      positions[5] = point[1][2];
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      return geometry;
    });
  }, []);
  
  return (
    <group ref={meshRef}>
      {/* Central node */}
      <mesh position={[0, 0, 0]} geometry={sphereGeometryLarge} material={mainMaterial} />
      
      {/* Performance nodes and connections */}
      {[-1, 0, 1].map((x, i) => (
        <group key={i} position={[x * 0.6, 0, 0]}>
          <mesh geometry={sphereGeometrySmall} material={nodeMaterial} />
          <lineSegments geometry={lineGeometries[i]} material={lineMaterial} />
        </group>
      ))}
      
      {/* Secondary connections */}
      {secondaryLineGeometries.map((geometry, i) => (
        <lineSegments key={`connection-${i}`} geometry={geometry} material={secondaryLineMaterial} />
      ))}
      
      {/* Data point */}
      <mesh position={[0, 0.4, 0]} geometry={sphereGeometrySmall} material={nodeMaterial} />
      
      {/* Labels - Remove Text component which may be causing compatibility issues */}
      {/* <Text
        position={[0, -0.3, 0]}
        color="#00FFA3"
        fontSize={0.1}
        anchorX="center"
        anchorY="middle"
        opacity={0.7}
      >
        Metrics
      </Text> */}
    </group>
  );
}

function AnimatedViz() {
  return (
    <div className="h-40 w-40 mx-auto lg:mx-0">
      <Canvas camera={{ position: [0, 0, 2.5], fov: 50 }}>
        <MetricsVisualization />
      </Canvas>
    </div>
  );
}

// Define tipos para las métricas y proyectos
interface Metric {
  label: string;
  value: string;
  icon: string;
}

interface Project {
  id: string;
  title: string;
  description: string;
  metrics: Metric[];
  technologies: string[];
  technicalDetails: string[];
  date: string;
}

const projects: Project[] = [
  {
    id: "enterprise-llm",
    title: "Enterprise LLM Platform",
    description: "Production-ready LLM orchestration system for financial document analysis with robust architecture and extensive performance monitoring.",
    metrics: [
      { label: "Processing Cost", value: "-65%", icon: "savings" },
      { label: "Extraction Speed", value: "50x", icon: "speed" },
      { label: "Accuracy", value: "95%", icon: "accuracy" }
    ],
    technologies: ["LangChain", "OpenAI", "Vector DB", "FastAPI", "Observability"],
    technicalDetails: [
      "Multi-model routing with fallback strategies",
      "Optimized RAG implementation with hybrid search",
      "Distributed processing with message queues",
      "Comprehensive metrics collection and alerting"
    ],
    date: "2024-01"
  },
  {
    id: "knowledge-system",
    title: "Knowledge Management System",
    description: "Scalable RAG-based knowledge retrieval system with async-first architecture for efficient information access across enterprise environments.",
    metrics: [
      { label: "Response Accuracy", value: "+40%", icon: "accuracy" },
      { label: "Query Latency", value: "<100ms", icon: "speed" },
      { label: "Data Coverage", value: "1M+ docs", icon: "coverage" }
    ],
    technologies: ["Vector DBs", "RAG", "Enterprise Search", "PostgreSQL", "Redis"],
    technicalDetails: [
      "Custom retrieval pipeline with document reranking",
      "Fine-grained access control for sensitive information",
      "Intelligent caching strategies for high-traffic queries",
      "Incremental index updates for real-time content"
    ],
    date: "2023-12"
  },
  {
    id: "ai-training",
    title: "AI Training Pipeline",
    description: "Automated data processing and model training pipeline with comprehensive documentation and optimized async workflows.",
    metrics: [
      { label: "Training Time", value: "-75%", icon: "time" },
      { label: "Pipeline Efficiency", value: "+60%", icon: "efficiency" },
      { label: "Data Quality", value: "99.5%", icon: "quality" }
    ],
    technologies: ["PyTorch", "Airflow", "Docker", "Kubernetes", "MLflow"],
    technicalDetails: [
      "Distributed training across GPU clusters with automatic failover",
      "Comprehensive data validation and preprocessing pipeline",
      "Experiment tracking with parameter optimization",
      "Model versioning and automatic benchmark testing"
    ],
    date: "2023-11"
  }
];

// Icons for metrics
const MetricIcon = ({ type }: { type: string }) => {
  switch (type) {
    case 'savings':
      return (
        <svg className="w-5 h-5 text-accent" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M3 6C3 4.89543 3.89543 4 5 4H19C20.1046 4 21 4.89543 21 6V18C21 19.1046 20.1046 20 19 20H5C3.89543 20 3 19.1046 3 18V6Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M15 9C15 10.6569 13.6569 12 12 12C10.3431 12 9 10.6569 9 9C9 7.34315 10.3431 6 12 6C13.6569 6 15 7.34315 15 9Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M6 18H18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      );
    case 'speed':
      return (
        <svg className="w-5 h-5 text-accent" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M12 2V4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M12 20V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M4 12H2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M22 12H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M19.0784 5L17.6642 6.41421" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M6.34315 17.6569L4.92893 19.0711" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M19.0784 19.0711L17.6642 17.6569" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M6.34315 6.34315L4.92893 4.92893" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M13 12L17 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      );
    case 'accuracy':
      return (
        <svg className="w-5 h-5 text-accent" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M5 12L10 17L19 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      );
    case 'coverage':
      return (
        <svg className="w-5 h-5 text-accent" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M9 5H7C5.89543 5 5 5.89543 5 7V19C5 20.1046 5.89543 21 7 21H17C18.1046 21 19 20.1046 19 19V7C19 5.89543 18.1046 5 17 5H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M9 5C9 3.89543 9.89543 3 11 3H13C14.1046 3 15 3.89543 15 5C15 6.10457 14.1046 7 13 7H11C9.89543 7 9 6.10457 9 5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      );
    case 'time':
      return (
        <svg className="w-5 h-5 text-accent" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M12 7V12L15 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      );
    case 'efficiency':
      return (
        <svg className="w-5 h-5 text-accent" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M4 8V4M4 4H8M4 4L9 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M20 8V4M20 4H16M20 4L15 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M4 16V20M4 20H8M4 20L9 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M20 16V20M20 20H16M20 20L15 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      );
    case 'quality':
      return (
        <svg className="w-5 h-5 text-accent" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M18.7273 14.7273C18.6063 15.0909 18.6273 15.4545 18.7673 15.8182C18.9173 16.1818 19.1891 16.4545 19.5618 16.6364L19.6382 16.6727C19.9436 16.8182 20.1891 17.0454 20.3545 17.3182C20.52 17.6 20.6091 17.9091 20.6091 18.2273C20.6091 18.5454 20.52 18.8545 20.3545 19.1273C20.1891 19.4 19.9436 19.6273 19.6382 19.7727C19.3436 19.9182 19.0073 20 18.6709 20C18.3236 20 17.9873 19.9182 17.6927 19.7727L17.6164 19.7364C17.2436 19.5545 16.8709 19.5 16.4873 19.5C16.1145 19.5 15.7418 19.6273 15.4473 19.8545C15.1527 20.0727 14.9618 20.4 14.8727 20.7636L14.8509 20.8727C14.7836 21.1727 14.6382 21.4364 14.4309 21.6364C14.2345 21.8364 13.9818 21.9818 13.6982 22.0727C13.4255 22.1636 13.1309 22.1818 12.8473 22.1364C12.5636 22.0909 12.2909 21.9818 12.0618 21.8C11.8218 21.6273 11.6345 21.3909 11.5236 21.1091C11.4127 20.8273 11.3782 20.5273 11.4236 20.2364L11.4345 20.1818C11.5236 19.8182 11.4909 19.4545 11.3509 19.1273C11.2109 18.8 10.9636 18.5545 10.6345 18.3909C10.2727 18.2182 9.87273 18.1818 9.50909 18.2545C9.14545 18.3273 8.80909 18.5091 8.57273 18.7909L8.50909 18.8545C8.24545 19.1091 7.91818 19.2727 7.55455 19.3273C7.19091 19.3818 6.82727 19.3273 6.5 19.1727C6.17273 19.0182 5.90909 18.7727 5.74545 18.4727C5.57273 18.1636 5.5 17.8182 5.52727 17.4727C5.55455 17.1273 5.68182 16.8 5.88182 16.5182C6.08182 16.2364 6.35455 16.0182 6.67273 15.8909L6.74545 15.8545C7.11818 15.6727 7.4 15.3818 7.55455 15.0182C7.7 14.6636 7.72727 14.2727 7.63636 13.8909C7.54545 13.5273 7.31818 13.2182 7 13L6.92727 12.9636C6.62182 12.8182 6.37636 12.5909 6.21091 12.3182C6.04545 12.0455 5.95636 11.7364 5.95636 11.4182C5.95636 11.1 6.04545 10.7909 6.21091 10.5182C6.37636 10.2455 6.62182 10.0182 6.92727 9.87273C7.22182 9.72727 7.55818 9.64545 7.89455 9.64545C8.24182 9.64545 8.57818 9.72727 8.87273 9.87273L8.94545 9.90909C9.31818 10.0909 9.69091 10.1455 10.0745 10.1455C10.4473 10.1455 10.82 10.0182 11.1145 9.78182H11.1255C11.42 9.56364 11.6109 9.24545 11.7 8.87273L11.7218 8.76364C11.7891 8.46364 11.9345 8.2 12.1418 8C12.3382 7.8 12.5909 7.65455 12.8745 7.56364C13.1473 7.47273 13.4418 7.45455 13.7255 7.5C14.0091 7.54545 14.2818 7.65455 14.5109 7.83636C14.7509 8.01818 14.9382 8.25455 15.0491 8.53636C15.16 8.81818 15.1945 9.11818 15.1491 9.40909L15.1382 9.46364C15.0491 9.82727 15.0818 10.1909 15.2218 10.5182C15.3618 10.8455 15.6091 11.0909 15.9382 11.2545H15.9491C16.3109 11.4273 16.7109 11.4636 17.0745 11.3909C17.4382 11.3182 17.7745 11.1273 18.0109 10.8545L18.0745 10.7909C18.3382 10.5364 18.6655 10.3727 19.0291 10.3182C19.3927 10.2636 19.7564 10.3182 20.0836 10.4727C20.4109 10.6273 20.6745 10.8727 20.8382 11.1727C21.0109 11.4818 21.0836 11.8273 21.0564 12.1727C21.0291 12.5182 20.9018 12.8455 20.7018 13.1273C20.5018 13.4091 20.2291 13.6273 19.9109 13.7545L19.8382 13.7909C19.4655 13.9727 19.1836 14.2636 19.0291 14.6273C18.8855 14.9909 18.8582 15.3818 18.9382 15.7636L18.7273 14.7273Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      );
    default:
      return (
        <svg className="w-5 h-5 text-accent" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M12 5V19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M19 12L5 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      );
  }
};

// Performance optimized motion variants
const staggerContainerVariants: any = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.3,
    },
  }
};

const staggerItemVariants: any = {
  initial: { opacity: 0, y: 20 },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: {
      type: "tween", // More efficient than spring
      duration: 0.5,
      ease: [0.25, 0.1, 0.25, 1], // Optimized bezier curve
    }
  }
};

// Optimized project card component to reduce re-renders
const ProjectCard = ({ project, index }: { project: Project, index: number }) => {
  return (
    <motion.div
      variants={staggerItemVariants}
      className="bg-gray-900/30 rounded-2xl border border-gray-800 overflow-hidden group hover:border-accent/30 transition-all duration-300 flex flex-col h-full"
      whileHover={{
        scale: 1.02,
        transition: {
          type: "tween",
          duration: 0.3,
          ease: [0.25, 0.1, 0.25, 1],
        },
      }}
    >
      {/* Project Header with Tech Stack Visualization */}
      <div className="px-6 py-4 border-b border-gray-800 group-hover:border-accent/20 transition-colors duration-300">
        <div className="flex justify-between items-center">
          <div className="font-mono text-xs text-gray-500">
            {project.id}.py
          </div>
          <div className="font-mono text-xs text-gray-500">
            {project.date}
          </div>
        </div>
      </div>
      
      {/* Project Content */}
      <div className="p-6 flex-1 flex flex-col">
        {/* Title - Fixed height */}
        <div className="h-16 flex items-center">
          <h3 className="text-2xl font-display font-light text-white group-hover:text-accent transition-colors duration-300">
            {project.title}
          </h3>
        </div>
        
        {/* Description - Fixed height */}
        <div className="h-24 mb-6 flex items-center">
          <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
            {project.description}
          </p>
        </div>
        
        {/* Metrics - Fixed height and structure */}
        <div className="grid grid-cols-3 gap-2 mb-8">
          {project.metrics.map((metric: Metric) => (
            <div key={metric.label} className="flex flex-col items-center h-28 bg-gray-800/50 rounded-lg p-3 border border-gray-700 group-hover:border-accent/20 transition-colors duration-300">
              <div className="h-6 flex items-center justify-center mt-1">
                <MetricIcon type={metric.icon} />
              </div>
              <div className="text-accent font-mono text-lg font-semibold mt-2 mb-1">
                {metric.value}
              </div>
              <div className="text-gray-400 text-xs text-center">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
        
        {/* Technical Details - Fixed height without scrolling */}
        <div className="mb-6">
          <h4 className="text-sm font-mono text-accent mb-3">
            Technical Implementation:
          </h4>
          <ul className="space-y-2">
            {project.technicalDetails.map((detail: string, i: number) => (
              <li key={`detail-${project.id}-${i}`} className="text-gray-400 text-sm flex items-start">
                <span className="text-accent mr-2 leading-tight flex-shrink-0">→</span>
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        </div>
        
        {/* Tech Stack Tags - Consistent height */}
        <div className="flex flex-wrap gap-1.5 h-16 items-start pt-2 mt-auto">
          {project.technologies.map((tech: string) => (
            <span
              key={tech}
              className="text-xs font-medium text-accent/90 font-mono px-2.5 py-1 rounded-full bg-accent/10 border border-accent/20 group-hover:bg-accent/15 group-hover:border-accent/30 transition-all duration-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
      
      {/* Project Footer with Link */}
      <div className="px-6 py-4 border-t border-gray-800 group-hover:border-accent/20 transition-colors duration-300">
        <Link
          href={`/projects/${project.id}`}
          className="text-accent flex items-center justify-between font-mono text-sm hover:text-white transition-colors duration-300"
        >
          <span>View technical details</span>
          <svg
            className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform duration-300"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 7l5 5m0 0l-5 5m5-5H6"
            />
          </svg>
        </Link>
      </div>
    </motion.div>
  );
};

export default function TechnicalProjects() {
  // Use IntersectionObserver for lazy loading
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
    <section id="projects" className="py-16 bg-[#0A0A0A] relative" ref={sectionRef}>
      {/* Render background only when visible */}
      {isVisible && gridPattern}
      
      <div className="container relative">
        {isVisible ? (
          <motion.div
            variants={staggerContainerVariants}
            initial="initial"
            animate="animate"
            className="space-y-16"
          >
            <div className="flex items-start justify-between flex-wrap gap-8">
              <motion.div variants={staggerItemVariants} className="max-w-2xl">
                <div className="inline-flex items-center font-mono text-sm tracking-wide uppercase mb-4">
                  <span className="text-accent">#</span>
                  <span className="text-gray-400 ml-2">Implementation Portfolio</span>
                </div>
                
                <h2 className="text-4xl lg:text-5xl font-display font-light tracking-tight text-white mb-6">
                  Technical <span className="text-accent">Projects</span>
                </h2>
                
                <p className="text-lg text-gray-400 font-light leading-relaxed">
                  A selection of enterprise AI implementations showcasing robust architectures, 
                  optimization techniques, and measurable performance improvements.
                </p>
              </motion.div>
              
              {/* Metrics visualization with Three.js - Original design with simpler animation */}
              <motion.div variants={staggerItemVariants}>
                <AnimatedViz />
              </motion.div>
              
              <motion.div variants={staggerItemVariants}>
                <Link
                  href="/projects"
                  className="group inline-flex items-center font-mono text-sm text-accent hover:text-white transition-colors duration-300 border border-accent/30 hover:border-accent px-6 py-3 rounded"
                >
                  View all technical projects
                  <svg
                    className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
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
            </div>

            <motion.div 
              variants={staggerContainerVariants}
              className="grid grid-cols-1 lg:grid-cols-3 gap-8"
            >
              {projects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </motion.div>
          </motion.div>
        ) : (
          // Loading placeholder to prevent layout shift
          <div className="min-h-[500px] flex items-center justify-center">
            <div className="w-12 h-12 rounded-full border-2 border-accent/30 border-t-accent animate-spin" />
          </div>
        )}
      </div>
    </section>
  );
}