"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useRef, useEffect, useState } from "react";

interface Project {
  id: string;
  title: string;
  description: string;
  impact: string;
  stack: string[];
  status: string;
}

const projects: Project[] = [
  {
    id: "rag-pipeline",
    title: "RAG Pipeline for 10M Documents",
    description: "Built a retrieval system that actually worked when the CEO asked random questions about obscure PDFs from 2019.",
    impact: "Cut search time from 30min to 2 seconds. Still crashes sometimes on emoji-filled documents.",
    stack: ["Pinecone", "OpenAI", "FastAPI", "Redis"],
    status: "Running in prod (mostly stable)"
  },
  {
    id: "cost-optimizer", 
    title: "LLM Cost Optimizer",
    description: "Emergency project after we hit $47k in OpenAI costs. Built router to use cheaper models when possible.",
    impact: "Down to ~$12k/month. Finance stopped calling me.",
    stack: ["LangChain", "Claude", "GPT-3.5", "Custom routing"],
    status: "Saving $$$ daily"
  },
  {
    id: "agent-system",
    title: "Multi-Agent Customer Support",
    description: "Ambitious agent system that handles customer queries. Works about 80% of the time, which is better than nothing.",
    impact: "Handles 3k+ tickets/day when it's not hallucinating",
    stack: ["AutoGPT patterns", "PostgreSQL", "Slack API"],
    status: "In prod with human fallback"
  }
];

export default function TechnicalProjectsMinimalist() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-20 bg-gradient-to-b from-gray-950 to-gray-950 relative" ref={sectionRef}>
      {/* Subtle grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1a1a1a_1px,transparent_1px),linear-gradient(to_bottom,#1a1a1a_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-[0.02]" />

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
            // projects.showcase()
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-white mb-6">
            Stuff I've Actually Shipped
          </h2>
          
          <p className="text-gray-400 max-w-3xl">
            Not perfect. Not groundbreaking. But they work and handle real traffic.
            That's what matters when you're processing millions of requests.
          </p>
        </motion.div>

        {/* Projects Grid */}
        {isVisible && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <div className="bg-gray-950/50 border border-gray-900 rounded-lg p-6 h-full hover:border-gray-800 transition-colors duration-300">
                  {/* Project Header */}
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-xl font-light text-white">
                      {project.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-gray-500 text-sm mb-4">
                    {project.description}
                  </p>

                  {/* Impact */}
                  <div className="mb-6 pb-6 border-b border-gray-900">
                    <div className="font-mono text-xs text-gray-600 mb-2">IMPACT:</div>
                    <p className="text-gray-400 text-sm">
                      {project.impact}
                    </p>
                  </div>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-mono text-gray-600 px-2 py-1 border border-gray-800 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Status */}
                  <div className="flex items-center justify-between mt-auto pt-4">
                    <span className="text-xs font-mono text-accent/60">
                      {project.status}
                    </span>
                    <span className="text-gray-600 text-xs">→</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-accent transition-colors duration-200"
          >
            See all projects (including the failures) →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}