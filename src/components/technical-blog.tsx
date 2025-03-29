"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useSiteContent } from "@/hooks/useSiteContent";

// Technical blog post icons mapping
const postIcons = {
  "llm-systems-guide": (
    <svg
      className="w-6 h-6 text-accent"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      aria-label="LLM Systems Icon"
    >
      <title>LLM Systems Icon</title>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
      />
    </svg>
  ),
  "ai-infrastructure-guide": (
    <svg
      className="w-6 h-6 text-accent"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      aria-label="AI Infrastructure Icon"
    >
      <title>AI Infrastructure Icon</title>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
      />
    </svg>
  ),
  "advanced-rag-patterns": (
    <svg
      className="w-6 h-6 text-accent"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      aria-label="RAG Patterns Icon"
    >
      <title>RAG Patterns Icon</title>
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

  return (
    <section className="pt-16 pb-24 bg-[#0A0A0A] relative">
      {/* Section transition element */}
      <div className="absolute top-0 left-0 w-full h-16 overflow-hidden pointer-events-none">
        <div className="w-full flex justify-center">
          <div className="text-accent/30 font-mono text-sm">
            // Technical insights
          </div>
        </div>
        <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-0.5 h-8 bg-accent/20"></div>
        <div className="absolute top-0 left-0 w-full h-[1px] bg-accent/10"></div>
      </div>
      {/* Terminal window background effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] max-w-full h-[400px] bg-gradient-to-b from-accent/5 to-transparent opacity-30 blur-3xl pointer-events-none"></div>
      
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
              <span className="text-accent">//</span>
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
                      <div className="text-accent">// Code preview</div>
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
    "llm-systems-guide": `from langchain.retrievers import ContextualCompressionRetriever
from langchain.retrievers.document_compressors import DocumentCompressorPipeline
# Hybrid vector-keyword retriever with compression...`,
    
    "ai-infrastructure-guide": `# Deploy with redundancy and observability
services:
  llm-service:
    image: llm-inference:latest
    deploy:
      replicas: 3
    environment:
      - TELEMETRY_ENABLED=true`,
    
    "advanced-rag-patterns": `class HybridRetriever:
  def __init__(self, vector_db, keywords_db):
    self.vector_db = vector_db
    self.keywords_db = keywords_db
  
  def get_relevant_documents(self, query, top_k=5):
    # Get results from both retrieval methods...`
  };

  return codeSnippets[slug] || "// Code preview not available";
}