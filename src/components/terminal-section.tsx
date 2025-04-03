"use client";

import { motion } from "framer-motion";
import { TerminalEditor } from "./footer";

export default function TerminalSection() {
  return (
    <section className="relative py-20 bg-[#0A0A0A]">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Section Label */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8 text-center"
          >
            <span className="inline-block bg-black/80 px-3 py-1.5 text-accent text-xs font-mono tracking-[0.3em] uppercase">
              My AI Engineering Philosophy
            </span>
          </motion.div>

          {/* Terminal Editor */}
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <TerminalEditor delay={10} initialDelay={600} />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}