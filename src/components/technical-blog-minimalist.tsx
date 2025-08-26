"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const blogPosts = [
  {
    slug: "rag-hallucinations",
    title: "Why Your RAG Pipeline Hallucinates",
    excerpt: "After debugging hallucinations at 3am, I found the problem wasn't the model. It was our chunking strategy. Here's what actually fixed it.",
    date: "3 weeks ago",
    readTime: "5 min",
    tags: ["RAG", "Production"]
  },
  {
    slug: "gpt4-costs", 
    title: "How We Cut GPT-4 Costs by 70%",
    excerpt: "Spoiler: It wasn't about prompt optimization. We just stopped calling it for every single request like idiots.",
    date: "2 months ago",
    readTime: "7 min",
    tags: ["Cost", "OpenAI"]
  },
  {
    slug: "agent-failures",
    title: "My Multi-Agent System Failed Spectacularly",
    excerpt: "Built an agent swarm. It worked great in dev. In prod? Infinite loops burning $500/hour. Here's the post-mortem.",
    date: "3 months ago",
    readTime: "12 min",
    tags: ["Agents", "Failures"]
  }
];

export default function TechnicalBlogMinimalist() {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-950 to-gray-950 relative">
      {/* Subtle pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1a1a1a_1px,transparent_1px),linear-gradient(to_bottom,#1a1a1a_1px,transparent_1px)] bg-[size:5rem_5rem] opacity-[0.02]" />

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
            // blog.latest()
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-white mb-6">
            Lessons from Production
          </h2>
          
          <p className="text-gray-400 max-w-3xl">
            Real problems, real solutions, real failures. No "10x your AI" nonsense.
            Just what actually happens when you deploy this stuff.
          </p>
        </motion.div>

        {/* Blog Posts */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <Link href={`/blog/${post.slug}`}>
                <div className="h-full border border-gray-900 rounded-lg p-6 hover:border-gray-800 bg-black/40 transition-all duration-300">
                  {/* Meta */}
                  <div className="flex items-center gap-3 text-xs text-gray-600 mb-3">
                    <span>{post.date}</span>
                    <span>•</span>
                    <span>{post.readTime} read</span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-light text-white mb-3 group-hover:text-accent transition-colors duration-200">
                    {post.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-sm text-gray-500 mb-4">
                    {post.excerpt}
                  </p>

                  {/* Tags */}
                  <div className="flex gap-2">
                    {post.tags.map(tag => (
                      <span key={tag} className="text-xs font-mono text-gray-600 px-2 py-1 border border-gray-900 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

        {/* Newsletter CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="border-t border-gray-900 pt-16"
        >
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-xl font-light text-white mb-4">
              Want the unfiltered truth about AI in production?
            </h3>
            <p className="text-gray-500 text-sm mb-6">
              No hype. No BS. Just real experiences from the trenches.
              Maybe once a month when I have something worth sharing.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-4 py-2 bg-gray-950 border border-gray-900 rounded-lg text-white placeholder:text-gray-600 focus:outline-none focus:border-gray-800"
              />
              <button className="px-6 py-2 bg-accent text-black rounded-lg hover:bg-accent/90 transition-colors duration-200 font-medium">
                Subscribe
              </button>
            </div>
            <p className="text-xs text-gray-600 mt-4">
              I hate spam too. Unsubscribe anytime.
            </p>
          </div>
        </motion.div>

        {/* Bottom link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-accent transition-colors duration-200"
          >
            Read all posts →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}