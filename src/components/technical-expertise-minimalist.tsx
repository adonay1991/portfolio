"use client";

import { motion } from "framer-motion";
import { useSiteContent } from "@/hooks/useSiteContent";
import Link from "next/link";

export default function TechnicalExpertiseMinimalist() {
  const {
    home: { expertise },
  } = useSiteContent();

  return (
    <section className="py-20 bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 relative">
      {/* Subtle pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1a1a1a_1px,transparent_1px),linear-gradient(to_bottom,#1a1a1a_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-[0.03]" />

      <div className="container relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="font-mono text-xs text-gray-500 uppercase tracking-[0.2em] mb-4">
            // 2006-2024: From web dev to AI architect
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-white mb-6">
            {expertise.title}
          </h2>
          
          <p className="text-gray-400 max-w-3xl leading-relaxed">
            {expertise.mainDescription}
          </p>
        </motion.div>

        {/* Timeline-style expertise areas */}
        <div className="space-y-6 mb-20">
          {expertise.areas.map((area, index) => (
            <motion.div
              key={area.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="flex gap-6">
                {/* Timeline marker */}
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 bg-gray-900 border border-gray-800 rounded-full flex items-center justify-center group-hover:border-accent/50 transition-colors duration-300">
                    <span className="text-accent font-mono text-sm">{area.number}</span>
                  </div>
                  {index < expertise.areas.length - 1 && (
                    <div className="w-[1px] h-full bg-gray-800 mt-2" />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 pb-8">
                  <h3 className="text-xl text-white font-light mb-2">
                    {area.title}
                  </h3>
                  
                  <p className="text-gray-500 mb-4">
                    {area.description}
                  </p>

                  {/* Tech stack - simplified */}
                  <div className="flex flex-wrap gap-2">
                    {generateTags(area.title).map((tag) => (
                      <span
                        key={tag}
                        className="text-xs text-gray-500 font-mono px-2 py-1 border border-gray-800 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Production metrics - simplified */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h3 className="font-mono text-xs text-gray-500 uppercase tracking-[0.2em] mb-6">
            // Production metrics that matter
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { value: "~90%", label: "RAG accuracy", subtext: "in production" },
              { value: "~65%", label: "cost reduction", subtext: "cloud spend" },
              { value: "100M+", label: "vectors processed", subtext: "monthly" },
              { value: "99.9%", label: "uptime", subtext: "last 12 months" },
            ].map((metric, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="text-center"
              >
                <div className="text-2xl md:text-3xl font-light text-accent mb-1">
                  {metric.value}
                </div>
                <div className="text-xs text-gray-400">
                  {metric.label}
                </div>
                <div className="text-xs text-gray-600">
                  {metric.subtext}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Conclusion */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="border-l border-gray-800 pl-6"
        >
          <p className="text-gray-500 text-sm mb-4">
            {expertise.conclusion}
          </p>
          
          <Link 
            href="/expertise" 
            className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-accent transition-colors duration-200"
          >
            View technical deep dive →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

// Simplified tag generation
function generateTags(title: string): string[] {
  const tagMap: Record<string, string[]> = {
    "LLMs in Enterprise Environments": ["GPT-4", "Claude", "Fine-tuning", "Prompt Engineering"],
    "RAG Systems & Knowledge Management": ["Pinecone", "Embeddings", "Vector Search", "Chunking"],
    "Autonomous Agent Systems": ["LangChain", "AutoGPT", "Multi-agent", "Tool Use"],
    "Production MLOps & Infrastructure": ["K8s", "Monitoring", "CI/CD", "Cost Control"]
  };
  
  return tagMap[title] || [];
}