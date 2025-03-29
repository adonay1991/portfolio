"use client";

import { motion } from "framer-motion";
import { useSiteContent } from "@/hooks/useSiteContent";
import Link from "next/link";

export default function TechnicalExpertise() {
  const {
    home: { expertise },
  } = useSiteContent();

  // Animation variants
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  // Additional animation for scroll effect
  const inViewVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1.0] } }
  };

  return (
    <section className="pt-4 pb-24 bg-[#0A0A0A] relative">
      {/* Connecting element to create smooth transition from hero */}
      <div className="absolute top-0 left-0 w-full h-20 overflow-hidden">
        <motion.div 
          className="w-full flex justify-center"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <div className="text-accent/40 text-sm font-mono transform -translate-y-4">
            // Technical architecture & implementation
          </div>
        </motion.div>
        <div className="absolute bottom-0 left-0 right-0 mx-auto w-0.5 h-10 bg-accent/30"></div>
        <div className="absolute bottom-0 left-0 right-0 mx-auto w-full h-[1px] bg-accent/10"></div>
      </div>
      
      {/* Technical background pattern */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-full h-full opacity-[0.05]">
          <div className="h-full w-full">
            {/* Circuit board pattern */}
            <svg
              className="w-full h-full"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <pattern
                id="circuitBoard"
                x="0"
                y="0"
                width="20"
                height="20"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M0 5h20M5 0v20M15 0v5M5 15h5M15 15h5M15 15v5"
                  stroke="#00FFA3"
                  strokeWidth="0.5"
                  fill="none"
                />
              </pattern>
              <rect x="0" y="0" width="100%" height="100%" fill="url(#circuitBoard)" />
            </svg>
          </div>
        </div>
      </div>

      <div className="container relative">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <div className="inline-flex items-center font-mono text-sm tracking-wide uppercase mb-4">
            <span className="text-accent">//</span>
            <span className="text-gray-400 ml-2">Technical Expertise</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-display font-light tracking-tight text-white mb-6">
            {expertise.title}
          </h2>
          
          <div className="mx-auto max-w-3xl">
            <p className="text-gray-400 text-lg font-light leading-relaxed mb-8">
              {expertise.mainDescription}
            </p>
            <div className="h-1 w-32 bg-accent/30 mx-auto"></div>
          </div>
        </motion.div>
        
        {/* Expertise Cards - Horizontal Layout */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-16"
        >
          {expertise.areas.map((area) => (
            <motion.div
              key={area.title}
              variants={item}
              className="group relative"
            >
              <div className="absolute -inset-[1px] bg-gradient-to-r from-accent/20 to-transparent rounded-xl blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
              
              <div className="relative bg-gray-900/40 backdrop-blur-sm border border-gray-800 rounded-xl p-6 h-full hover:border-accent/30 transition-colors duration-300">
                <div className="flex items-start gap-4">
                  {/* Area Number */}
                  <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-gray-800/70 border border-gray-700 group-hover:bg-accent/10 group-hover:border-accent/30 transition-colors duration-300">
                    <span className="text-accent font-mono text-lg">{area.number}</span>
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-xl font-display font-light text-white mb-3 group-hover:text-accent transition-colors duration-300">
                      {area.title}
                    </h3>
                    
                    <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300 min-h-[4.5rem]">
                      {area.description}
                    </p>
                    
                    {/* Technical Capabilities */}
                    <div className="mt-4 grid grid-cols-2 gap-2">
                      {generateCapabilities(area.title).map((capability, idx) => (
                        <div 
                          key={idx} 
                          className="flex items-center gap-2 text-gray-400 text-sm"
                        >
                          <span className="text-accent">&rarr;</span>
                          <span>{capability}</span>
                        </div>
                      ))}
                    </div>
                    
                    {/* Technology Tags */}
                    <div className="flex flex-wrap gap-2 mt-4">
                      {generateTags(area.title).map((tag) => (
                        <span
                          key={tag}
                          className="text-xs font-medium text-accent/90 font-mono px-2.5 py-1 rounded-full bg-accent/10 border border-accent/20 group-hover:bg-accent/15 group-hover:border-accent/30 transition-all duration-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        {/* Technical Metrics Dashboard */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-gray-900/30 border border-gray-800 rounded-xl p-6 lg:p-8 mb-16"
        >
          <h3 className="text-xl font-display font-light text-white mb-6 flex items-center">
            <span className="text-accent mr-2">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 17L4 12L9 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M20 18V12C20 9.79086 18.2091 8 16 8H4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
            Technical Performance Metrics
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-gray-800/70 rounded-lg p-4 border border-gray-700">
              <div className="text-accent font-mono text-2xl font-bold mb-1">92%</div>
              <div className="text-gray-400 text-sm">RAG Retrieval Accuracy</div>
            </div>
            <div className="bg-gray-800/70 rounded-lg p-4 border border-gray-700">
              <div className="text-accent font-mono text-2xl font-bold mb-1">-65%</div>
              <div className="text-gray-400 text-sm">Processing Costs</div>
            </div>
            <div className="bg-gray-800/70 rounded-lg p-4 border border-gray-700">
              <div className="text-accent font-mono text-2xl font-bold mb-1">10K+</div>
              <div className="text-gray-400 text-sm">Daily Agent Events</div>
            </div>
            <div className="bg-gray-800/70 rounded-lg p-4 border border-gray-700">
              <div className="text-accent font-mono text-2xl font-bold mb-1">99.9%</div>
              <div className="text-gray-400 text-sm">System Uptime</div>
            </div>
          </div>
        </motion.div>
        
        {/* Conclusion & CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col md:flex-row gap-8 items-center justify-between"
        >
          <div className="md:w-3/5">
            <div className="border-l-2 border-accent/30 pl-6 py-2">
              <p className="text-gray-300 text-lg font-light">{expertise.conclusion}</p>
            </div>
          </div>
          
          <div className="md:w-2/5 flex justify-end">
            <Link 
              href="/expertise" 
              className="inline-flex items-center justify-center gap-2 px-8 py-3 font-mono text-sm tracking-wide text-black bg-accent rounded-lg hover:bg-accent/90 transition-colors duration-300"
            >
              <span>Explore Technical Approach</span>
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14" />
                <path d="M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Helper functions to generate content based on the area title
function generateCapabilities(title: string): string[] {
  const capabilityMap: Record<string, string[]> = {
    "LLM Integration & Fine-tuning": [
      "Optimized Embeddings",
      "Model Routing",
      "Prompt Engineering",
      "Response Validation"
    ],
    "RAG Systems & Knowledge Management": [
      "Vector Store Integration",
      "Hybrid Search",
      "Chunking Optimization",
      "Result Reranking"
    ],
    "Autonomous Agent Systems": [
      "Agent Communication",
      "Tool Integration",
      "Memory Management",
      "Task Prioritization"
    ],
    "Production MLOps & Infrastructure": [
      "Performance Monitoring",
      "Cost Optimization",
      "Deployment Pipelines",
      "High Availability"
    ]
  };
  
  return capabilityMap[title] || [];
}

function generateTags(title: string): string[] {
  const tagMap: Record<string, string[]> = {
    "LLM Integration & Fine-tuning": ["GPT-4", "Fine-tuning", "Prompt Engineering", "OpenAI API"],
    "RAG Systems & Knowledge Management": ["Vector DBs", "Semantic Search", "Embeddings", "Knowledge Graphs"],
    "Autonomous Agent Systems": ["Multi-agent", "LangChain", "Workflow Automation", "ReAct Pattern"],
    "Production MLOps & Infrastructure": ["CI/CD", "Monitoring", "Kubernetes", "Cost Optimization"]
  };
  
  return tagMap[title] || [];
}