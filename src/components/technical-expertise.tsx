"use client";

import { motion } from "framer-motion";
import { useSiteContent } from "@/hooks/useSiteContent";
import Link from "next/link";

export default function TechnicalExpertise() {
  const {
    home: { expertise },
  } = useSiteContent();

  return (
    <section className="py-24 bg-[#0A0A0A] relative">
      {/* Technical background pattern */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Circuit pattern */}
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.03]"
          viewBox="0 0 100 100"
          xmlns="http://www.w3.org/2000/svg"
        >
          <pattern
            id="circuitPattern"
            patternUnits="userSpaceOnUse"
            width="10"
            height="10"
            patternTransform="scale(2) rotate(0)"
          >
            <path
              d="M0 5h10M5 0v10"
              stroke="#00ffA3"
              strokeWidth="0.5"
              fill="none"
            />
          </pattern>
          <rect width="100%" height="100%" fill="url(#circuitPattern)" />
        </svg>
      </div>

      <div className="container relative">
        <div className="flex items-start gap-8 flex-col lg:flex-row">
          {/* Left section - Title and main description */}
          <div className="lg:w-1/3 lg:sticky lg:top-24 space-y-6">
            <div className="inline-flex items-center font-mono text-sm tracking-wide uppercase">
              <span className="text-accent">//</span>
              <span className="text-gray-400 ml-2">Technical Expertise</span>
            </div>
            
            <h2 className="text-3xl lg:text-4xl font-display font-light tracking-tight text-white">
              {expertise.title}
            </h2>
            
            <div className="h-1 w-20 bg-accent/30"></div>
            
            <p className="text-gray-400 text-lg font-light leading-relaxed">
              {expertise.mainDescription}
            </p>
            
            <Link 
              href="/expertise" 
              className="inline-flex items-center text-accent hover:text-white transition-colors duration-300 group mt-4"
            >
              <span className="mr-1 font-mono text-sm">Details</span>
              <svg
                className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300"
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
          </div>
          
          {/* Right section - Expertise cards */}
          <div className="lg:w-2/3 space-y-8">
            {expertise.areas.map((area, index) => (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                <div className="relative">
                  <div className="absolute -inset-1 bg-gradient-to-r from-accent/20 to-transparent rounded-lg blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
                  
                  <div className="relative bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-lg p-6 hover:border-accent/30 transition-colors duration-300">
                    <div className="flex items-start gap-4">
                      {/* Number indicator */}
                      <div className="bg-gray-800 rounded-full w-10 h-10 flex items-center justify-center border border-gray-700 group-hover:border-accent/30 group-hover:bg-accent/10 transition-colors duration-300">
                        <span className="text-accent font-mono text-sm">{area.number}</span>
                      </div>
                      
                      {/* Content */}
                      <div className="flex-1">
                        <h3 className="text-xl font-display font-light text-white mb-3 group-hover:text-accent transition-colors duration-300">
                          {area.title}
                        </h3>
                        
                        <div className="space-y-3">
                          <div className="pl-4 border-l border-accent/20 group-hover:border-accent/40 transition-colors duration-300">
                            <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                              {area.description}
                            </p>
                          </div>
                          
                          <div className="flex flex-wrap gap-2 mt-4">
                            {/* Generate some tech tags based on the area title */}
                            {generateTagsForArea(area.title).map((tag) => (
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
                  </div>
                </div>
              </motion.div>
            ))}
            
            {/* Conclusion */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-12 pl-6 border-l-2 border-accent/30 py-2"
            >
              <p className="text-gray-400 text-lg font-light">
                {expertise.conclusion}
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Helper function to generate tags for each expertise area
function generateTagsForArea(title: string): string[] {
  const tagMap: Record<string, string[]> = {
    "LLM Integration & Fine-tuning": ["GPT-4", "Fine-tuning", "Prompt Engineering", "OpenAI API"],
    "RAG Systems & Knowledge Management": ["Vector DBs", "Semantic Search", "Embeddings", "Knowledge Graphs"],
    "Autonomous Agent Systems": ["Multi-agent", "LangChain", "Workflow Automation", "ReAct Pattern"],
    "Production MLOps & Infrastructure": ["CI/CD", "Monitoring", "Kubernetes", "Cost Optimization"]
  };
  
  // Return tags for the given title, or empty array if not found
  return tagMap[title] || [];
}