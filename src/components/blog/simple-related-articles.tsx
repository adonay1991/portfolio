"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface RelatedArticlesProps {
  currentSlug: string;
}

// This will be populated from actual blog posts in the future
export function SimpleRelatedArticles({ currentSlug }: RelatedArticlesProps) {
  return (
    <section className="mt-20 pt-12 border-t border-white/5">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="text-center">
          <h2 className="text-2xl font-display font-light text-white mb-4">
            More Articles Coming Soon
          </h2>
          <p className="text-gray-400 mb-8">
            Building a collection of insights from 19 years in the trenches
          </p>
          
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-accent hover:text-accent-light transition-colors group"
          >
            <span className="font-mono text-sm">Back to all articles</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </motion.div>
    </section>
  );
}