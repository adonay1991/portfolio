"use client";

import { motion } from "framer-motion";
import { useState } from "react";

// Architecture diagrams and descriptions
const architectureExamples = [
  {
    id: "rag-system",
    title: "RAG System Architecture",
    description: "An enterprise-grade retrieval augmented generation system with hybrid search, document chunking optimization, and caching layers for performance.",
    details: [
      "Vector database integration with PostgreSQL and pgvector",
      "Optimized chunk size and overlap strategies",
      "Hybrid search combining vector and keyword-based approaches",
      "Robust caching to minimize API costs and latency",
      "Scalable document processing pipeline with async workers"
    ],
    diagram: (
      <svg className="w-full h-full" viewBox="0 0 600 300" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Document Source */}
        <rect x="40" y="30" width="100" height="60" rx="4" fill="#1E293B" stroke="#334155" strokeWidth="2"/>
        <text x="90" y="60" textAnchor="middle" className="text-xs font-mono" fill="#94A3B8">Document</text>
        <text x="90" y="75" textAnchor="middle" className="text-xs font-mono" fill="#94A3B8">Sources</text>
        
        {/* Flow arrows */}
        <path d="M140 60H175" stroke="#00FFA3" strokeWidth="2" strokeDasharray="2 2"/>
        <polygon points="180,60 174,56 174,64" fill="#00FFA3"/>
        
        {/* Document Processor */}
        <rect x="180" y="30" width="100" height="60" rx="4" fill="#1E293B" stroke="#334155" strokeWidth="2"/>
        <text x="230" y="60" textAnchor="middle" className="text-xs font-mono" fill="#94A3B8">Document</text>
        <text x="230" y="75" textAnchor="middle" className="text-xs font-mono" fill="#94A3B8">Processor</text>
        
        {/* Flow arrows */}
        <path d="M230 90V125" stroke="#00FFA3" strokeWidth="2" strokeDasharray="2 2"/>
        <polygon points="230,130 226,124 234,124" fill="#00FFA3"/>
        
        {/* Chunking Logic */}
        <rect x="180" y="130" width="100" height="60" rx="4" fill="#1E293B" stroke="#334155" strokeWidth="2"/>
        <text x="230" y="160" textAnchor="middle" className="text-xs font-mono" fill="#94A3B8">Chunking</text>
        <text x="230" y="175" textAnchor="middle" className="text-xs font-mono" fill="#94A3B8">Logic</text>
        
        {/* Flow arrows */}
        <path d="M280 160H315" stroke="#00FFA3" strokeWidth="2" strokeDasharray="2 2"/>
        <polygon points="320,160 314,156 314,164" fill="#00FFA3"/>
        
        {/* Embedding Service */}
        <rect x="320" y="130" width="100" height="60" rx="4" fill="#1E293B" stroke="#334155" strokeWidth="2"/>
        <text x="370" y="160" textAnchor="middle" className="text-xs font-mono" fill="#94A3B8">Embedding</text>
        <text x="370" y="175" textAnchor="middle" className="text-xs font-mono" fill="#94A3B8">Service</text>
        
        {/* Flow arrows */}
        <path d="M420 160H455" stroke="#00FFA3" strokeWidth="2" strokeDasharray="2 2"/>
        <polygon points="460,160 454,156 454,164" fill="#00FFA3"/>
        
        {/* Vector Storage */}
        <rect x="460" y="130" width="100" height="60" rx="4" fill="#1E293B" stroke="#334155" strokeWidth="2"/>
        <text x="510" y="160" textAnchor="middle" className="text-xs font-mono" fill="#94A3B8">Vector</text>
        <text x="510" y="175" textAnchor="middle" className="text-xs font-mono" fill="#94A3B8">Storage</text>
        
        {/* Flow arrows to Query Interface */}
        <path d="M510 190V215" stroke="#00FFA3" strokeWidth="2" strokeDasharray="2 2"/>
        <polygon points="510,220 506,214 514,214" fill="#00FFA3"/>
        
        {/* Query Interface */}
        <rect x="320" y="220" width="100" height="60" rx="4" fill="#1E293B" stroke="#334155" strokeWidth="2"/>
        <text x="370" y="250" textAnchor="middle" className="text-xs font-mono" fill="#94A3B8">Query</text>
        <text x="370" y="265" textAnchor="middle" className="text-xs font-mono" fill="#94A3B8">Interface</text>
        
        {/* Flow arrows to Vector Storage */}
        <path d="M420 250H455" stroke="#00FFA3" strokeWidth="2" strokeDasharray="2 2"/>
        <polygon points="460,250 454,246 454,254" fill="#00FFA3"/>
        
        {/* LLM Service */}
        <rect x="180" y="220" width="100" height="60" rx="4" fill="#1E293B" stroke="#334155" strokeWidth="2"/>
        <text x="230" y="250" textAnchor="middle" className="text-xs font-mono" fill="#94A3B8">LLM</text>
        <text x="230" y="265" textAnchor="middle" className="text-xs font-mono" fill="#94A3B8">Service</text>
        
        {/* Flow arrows from Query Interface to LLM */}
        <path d="M320 250H285" stroke="#00FFA3" strokeWidth="2" strokeDasharray="2 2"/>
        <polygon points="280,250 286,246 286,254" fill="#00FFA3"/>
        
        {/* Client */}
        <rect x="40" y="220" width="100" height="60" rx="4" fill="#1E293B" stroke="#334155" strokeWidth="2"/>
        <text x="90" y="250" textAnchor="middle" className="text-xs font-mono" fill="#94A3B8">Client</text>
        <text x="90" y="265" textAnchor="middle" className="text-xs font-mono" fill="#94A3B8">Application</text>
        
        {/* Flow arrows to/from Client */}
        <path d="M140 250H175" stroke="#00FFA3" strokeWidth="2" strokeDasharray="2 2"/>
        <polygon points="180,250 174,246 174,254" fill="#00FFA3"/>
      </svg>
    )
  },
  {
    id: "agent-system",
    title: "Multi-Agent System Architecture",
    description: "A robust multi-agent system architecture implementing agentic workflows with specialized tool-using agents communicating through an orchestration layer.",
    details: [
      "Memory management for long-running agent conversations",
      "Tool usage framework with API integrations",
      "Centralized orchestration with fallback mechanisms",
      "Monitoring and observability for agent activity",
      "Task router for efficient agent allocation"
    ],
    diagram: (
      <svg className="w-full h-full" viewBox="0 0 600 300" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Orchestrator */}
        <rect x="250" y="30" width="120" height="60" rx="4" fill="#1E293B" stroke="#334155" strokeWidth="2"/>
        <text x="310" y="60" textAnchor="middle" className="text-xs font-mono" fill="#94A3B8">Agent</text>
        <text x="310" y="75" textAnchor="middle" className="text-xs font-mono" fill="#94A3B8">Orchestrator</text>
        
        {/* Memory System */}
        <rect x="450" y="120" width="100" height="60" rx="4" fill="#1E293B" stroke="#334155" strokeWidth="2"/>
        <text x="500" y="150" textAnchor="middle" className="text-xs font-mono" fill="#94A3B8">Memory</text>
        <text x="500" y="165" textAnchor="middle" className="text-xs font-mono" fill="#94A3B8">System</text>
        
        {/* Flow arrows - Orchestrator to Memory */}
        <path d="M370 70L450 140" stroke="#00FFA3" strokeWidth="2" strokeDasharray="2 2"/>
        <polygon points="455,143 448,144 451,137" fill="#00FFA3"/>
        
        {/* Tool Registry */}
        <rect x="450" y="220" width="100" height="60" rx="4" fill="#1E293B" stroke="#334155" strokeWidth="2"/>
        <text x="500" y="250" textAnchor="middle" className="text-xs font-mono" fill="#94A3B8">Tool</text>
        <text x="500" y="265" textAnchor="middle" className="text-xs font-mono" fill="#94A3B8">Registry</text>
        
        {/* Agent A */}
        <rect x="140" y="120" width="100" height="60" rx="4" fill="#1E293B" stroke="#334155" strokeWidth="2"/>
        <text x="190" y="150" textAnchor="middle" className="text-xs font-mono" fill="#94A3B8">Research</text>
        <text x="190" y="165" textAnchor="middle" className="text-xs font-mono" fill="#94A3B8">Agent</text>
        
        {/* Agent B */}
        <rect x="140" y="220" width="100" height="60" rx="4" fill="#1E293B" stroke="#334155" strokeWidth="2"/>
        <text x="190" y="250" textAnchor="middle" className="text-xs font-mono" fill="#94A3B8">Planning</text>
        <text x="190" y="265" textAnchor="middle" className="text-xs font-mono" fill="#94A3B8">Agent</text>
        
        {/* Agent C */}
        <rect x="290" y="170" width="100" height="60" rx="4" fill="#1E293B" stroke="#334155" strokeWidth="2"/>
        <text x="340" y="200" textAnchor="middle" className="text-xs font-mono" fill="#94A3B8">Execution</text>
        <text x="340" y="215" textAnchor="middle" className="text-xs font-mono" fill="#94A3B8">Agent</text>
        
        {/* Flow arrows - Orchestrator to Agents */}
        <path d="M250 60L190 120" stroke="#00FFA3" strokeWidth="2" strokeDasharray="2 2"/>
        <polygon points="186,124 189,117 193,123" fill="#00FFA3"/>
        
        <path d="M310 90L310 170" stroke="#00FFA3" strokeWidth="2" strokeDasharray="2 2"/>
        <polygon points="310,175 306,169 314,169" fill="#00FFA3"/>
        
        <path d="M280 90L190 220" stroke="#00FFA3" strokeWidth="2" strokeDasharray="2 2"/>
        <polygon points="186,224 189,217 193,223" fill="#00FFA3"/>
        
        {/* Flow arrows - Agents to Tools */}
        <path d="M390 200L450 240" stroke="#00FFA3" strokeWidth="2" strokeDasharray="2 2"/>
        <polygon points="455,242 448,244 450,237" fill="#00FFA3"/>
        
        <path d="M240 250L450 250" stroke="#00FFA3" strokeWidth="2" strokeDasharray="2 2"/>
        <polygon points="455,250 449,246 449,254" fill="#00FFA3"/>
        
        <path d="M240 150L450 240" stroke="#00FFA3" strokeWidth="2" strokeDasharray="2 2"/>
        <polygon points="455,242 448,244 450,237" fill="#00FFA3"/>
        
        {/* Client Application */}
        <rect x="50" y="170" width="100" height="60" rx="4" fill="#1E293B" stroke="#334155" strokeWidth="2"/>
        <text x="100" y="200" textAnchor="middle" className="text-xs font-mono" fill="#94A3B8">Client</text>
        <text x="100" y="215" textAnchor="middle" className="text-xs font-mono" fill="#94A3B8">Application</text>
        
        {/* Flow arrows - Client to System */}
        <path d="M150 170L250 70" stroke="#00FFA3" strokeWidth="2" strokeDasharray="2 2"/>
        <polygon points="254,66 251,73 247,67" fill="#00FFA3"/>
      </svg>
    )
  },
  {
    id: "llm-orchestration",
    title: "LLM Orchestration Framework",
    description: "A technical framework for LLM orchestration with load balancing, fallbacks, and cost optimization strategies for production environments.",
    details: [
      "Model routing based on complexity and cost profiles",
      "Fallback mechanisms for API failures and timeout handling",
      "Result caching with TTL management",
      "Request batching for throughput optimization",
      "Response validation and filtering pipeline"
    ],
    diagram: (
      <svg className="w-full h-full" viewBox="0 0 600 300" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Client Applications */}
        <rect x="50" y="30" width="100" height="60" rx="4" fill="#1E293B" stroke="#334155" strokeWidth="2"/>
        <text x="100" y="60" textAnchor="middle" className="text-xs font-mono" fill="#94A3B8">Client</text>
        <text x="100" y="75" textAnchor="middle" className="text-xs font-mono" fill="#94A3B8">Applications</text>
        
        {/* API Gateway */}
        <rect x="250" y="30" width="100" height="60" rx="4" fill="#1E293B" stroke="#334155" strokeWidth="2"/>
        <text x="300" y="60" textAnchor="middle" className="text-xs font-mono" fill="#94A3B8">API</text>
        <text x="300" y="75" textAnchor="middle" className="text-xs font-mono" fill="#94A3B8">Gateway</text>
        
        {/* Flow arrows */}
        <path d="M150 60H245" stroke="#00FFA3" strokeWidth="2" strokeDasharray="2 2"/>
        <polygon points="250,60 244,56 244,64" fill="#00FFA3"/>
        
        {/* Cache Layer */}
        <rect x="450" y="30" width="100" height="60" rx="4" fill="#1E293B" stroke="#334155" strokeWidth="2"/>
        <text x="500" y="60" textAnchor="middle" className="text-xs font-mono" fill="#94A3B8">Cache</text>
        <text x="500" y="75" textAnchor="middle" className="text-xs font-mono" fill="#94A3B8">Layer</text>
        
        {/* Flow arrows */}
        <path d="M350 60H445" stroke="#00FFA3" strokeWidth="2" strokeDasharray="2 2"/>
        <polygon points="450,60 444,56 444,64" fill="#00FFA3"/>
        
        {/* Orchestrator */}
        <rect x="250" y="120" width="100" height="60" rx="4" fill="#1E293B" stroke="#334155" strokeWidth="2"/>
        <text x="300" y="150" textAnchor="middle" className="text-xs font-mono" fill="#94A3B8">LLM</text>
        <text x="300" y="165" textAnchor="middle" className="text-xs font-mono" fill="#94A3B8">Orchestrator</text>
        
        {/* Flow arrows */}
        <path d="M300 90V115" stroke="#00FFA3" strokeWidth="2" strokeDasharray="2 2"/>
        <polygon points="300,120 296,114 304,114" fill="#00FFA3"/>
        
        {/* Cost Optimizer */}
        <rect x="450" y="120" width="100" height="60" rx="4" fill="#1E293B" stroke="#334155" strokeWidth="2"/>
        <text x="500" y="150" textAnchor="middle" className="text-xs font-mono" fill="#94A3B8">Cost</text>
        <text x="500" y="165" textAnchor="middle" className="text-xs font-mono" fill="#94A3B8">Optimizer</text>
        
        {/* Flow arrows */}
        <path d="M350 150H445" stroke="#00FFA3" strokeWidth="2" strokeDasharray="2 2"/>
        <polygon points="450,150 444,146 444,154" fill="#00FFA3"/>
        
        {/* OpenAI Models */}
        <rect x="50" y="180" width="100" height="40" rx="4" fill="#1E293B" stroke="#334155" strokeWidth="2"/>
        <text x="100" y="205" textAnchor="middle" className="text-xs font-mono" fill="#94A3B8">OpenAI Models</text>
        
        {/* Anthropic Models */}
        <rect x="50" y="240" width="100" height="40" rx="4" fill="#1E293B" stroke="#334155" strokeWidth="2"/>
        <text x="100" y="265" textAnchor="middle" className="text-xs font-mono" fill="#94A3B8">Anthropic Models</text>
        
        {/* Local Models */}
        <rect x="180" y="210" width="100" height="40" rx="4" fill="#1E293B" stroke="#334155" strokeWidth="2"/>
        <text x="230" y="235" textAnchor="middle" className="text-xs font-mono" fill="#94A3B8">Local Models</text>
        
        {/* Flow arrows */}
        <path d="M250 180L150 190" stroke="#00FFA3" strokeWidth="2" strokeDasharray="2 2"/>
        <polygon points="145,191 150,186 151,194" fill="#00FFA3"/>
        
        <path d="M250 180L150 250" stroke="#00FFA3" strokeWidth="2" strokeDasharray="2 2"/>
        <polygon points="145,252 150,246 151,255" fill="#00FFA3"/>
        
        <path d="M250 180L230 210" stroke="#00FFA3" strokeWidth="2" strokeDasharray="2 2"/>
        <polygon points="227,214 227,207 234,210" fill="#00FFA3"/>
        
        {/* Result Validation */}
        <rect x="320" y="210" width="100" height="40" rx="4" fill="#1E293B" stroke="#334155" strokeWidth="2"/>
        <text x="370" y="235" textAnchor="middle" className="text-xs font-mono" fill="#94A3B8">Result Validation</text>
        
        {/* Monitoring */}
        <rect x="450" y="210" width="100" height="40" rx="4" fill="#1E293B" stroke="#334155" strokeWidth="2"/>
        <text x="500" y="235" textAnchor="middle" className="text-xs font-mono" fill="#94A3B8">Monitoring</text>
        
        {/* Flow arrows */}
        <path d="M350 180L370 210" stroke="#00FFA3" strokeWidth="2" strokeDasharray="2 2"/>
        <polygon points="373,214 366,212 371,206" fill="#00FFA3"/>
        
        <path d="M320 150L500 210" stroke="#00FFA3" strokeWidth="2" strokeDasharray="2 2"/>
        <polygon points="504,213 498,214 499,207" fill="#00FFA3"/>
      </svg>
    )
  }
];

export default function ArchitectureShowcase() {
  const [activeArchitecture, setActiveArchitecture] = useState(architectureExamples[0]);

  return (
    <section className="py-24 bg-[#0A0A0A] border-t border-gray-800">
      <div className="container">
        <div className="flex flex-col items-center space-y-4 mb-16 text-center">
          <span className="text-accent font-mono text-sm tracking-widest uppercase px-2 py-1 rounded-md bg-accent/10">
            Technical Architecture
          </span>
          <h2 className="text-4xl lg:text-5xl font-display text-white font-light">
            Architecture Patterns
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl">
            Proven architectural patterns for building production-grade AI systems
            with performance, reliability, and scalability in mind.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {architectureExamples.map((arch) => (
            <button
              key={arch.id}
              onClick={() => setActiveArchitecture(arch)}
              className={`px-4 py-2 font-mono text-sm rounded-lg transition-colors duration-300 ${
                activeArchitecture.id === arch.id
                  ? "bg-accent text-black"
                  : "bg-gray-800/50 text-gray-300 hover:bg-gray-700/50 hover:text-white border border-gray-700 hover:border-accent/30"
              }`}
            >
              {arch.title}
            </button>
          ))}
        </div>

        {/* Architecture Diagram and Description */}
        <div className="bg-gray-900/30 rounded-2xl p-8 border border-gray-800">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Left side - diagram */}
            <motion.div 
              key={activeArchitecture.id + "-diagram"}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-3 bg-gray-900/70 p-6 rounded-xl border border-gray-800 flex items-center justify-center h-[400px] overflow-hidden"
            >
              {activeArchitecture.diagram}
            </motion.div>
            
            {/* Right side - description and details */}
            <motion.div 
              key={activeArchitecture.id + "-details"}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-2 flex flex-col h-full justify-between"
            >
              <div>
                <h3 className="text-2xl text-white font-display font-light mb-4">
                  {activeArchitecture.title}
                </h3>
                <p className="text-gray-400 mb-8">
                  {activeArchitecture.description}
                </p>
                
                <div className="space-y-2">
                  <h4 className="text-accent font-mono text-sm mb-2">
                    Key Technical Aspects:
                  </h4>
                  <ul className="space-y-2">
                    {activeArchitecture.details.map((detail, index) => (
                      <motion.li 
                        key={index}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        className="flex items-start"
                      >
                        <div className="text-accent mt-1 mr-2">→</div>
                        <span className="text-gray-300 text-sm">{detail}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
              
              <div className="mt-8 flex justify-end">
                <a 
                  href="/expertise" 
                  className="text-accent hover:text-white transition-colors duration-300 font-mono text-sm flex items-center gap-2"
                >
                  View complete technical details
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M13 7L18 12M18 12L13 17M18 12H6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}