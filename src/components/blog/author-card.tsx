"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Twitter, Linkedin, Github, Mail, ExternalLink, CheckCircle2 } from "lucide-react";
import { useState } from "react";

interface AuthorCardProps {
  variant?: "compact" | "full";
}

export function AuthorCard({ variant = "full" }: AuthorCardProps) {
  const [isFollowing, setIsFollowing] = useState(false);
  
  const handleFollow = () => {
    setIsFollowing(!isFollowing);
    // TODO: Implement actual follow functionality with API
    // In production, this would subscribe to newsletter or follow on social
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`relative bg-gradient-to-br from-black/40 to-black/20 backdrop-blur-sm border border-accent/10 rounded-2xl overflow-hidden ${
        variant === "full" ? "p-8" : "p-6"
      }`}
    >
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent opacity-50" />
      
      <div className="relative flex flex-col sm:flex-row gap-6">
        {/* Avatar */}
        <div className="flex-shrink-0">
          <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-accent/20 bg-gradient-to-br from-accent/20 to-accent/5">
            {/* Placeholder avatar with initials */}
            <div className="w-full h-full flex items-center justify-center text-2xl sm:text-3xl font-bold text-accent">
              PA
            </div>
            {/* If you have an actual photo, uncomment this:
            <Image
              src="/images/petru-avatar.jpg"
              alt="Petru Arakiss"
              fill
              className="object-cover"
            />
            */}
          </div>
          
          {/* Verified badge */}
          <div className="absolute -bottom-1 -right-1 bg-black rounded-full p-1">
            <CheckCircle2 className="w-5 h-5 text-accent fill-accent/20" />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
            <div>
              <h3 className="text-xl font-display font-light text-white mb-1">
                Petru Arakiss
              </h3>
              <p className="text-sm text-accent font-mono">
                AI Architect & Implementation Specialist
              </p>
            </div>
            
            {/* Follow button */}
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={handleFollow}
              className={`px-4 py-2 rounded-full font-medium text-sm transition-all duration-300 ${
                isFollowing
                  ? "bg-accent/10 text-accent border border-accent/20 hover:bg-accent/20"
                  : "bg-accent text-black hover:bg-accent-light"
              }`}
            >
              {isFollowing ? "Following" : "Follow"}
            </motion.button>
          </div>

          {/* Bio */}
          {variant === "full" && (
            <p className="text-gray-300 mb-4 leading-relaxed">
              Building AI systems that actually work in production since 2015. 
              From failed TensorFlow experiments to enterprise-scale LLM platforms. 
              I write about the gap between AI demos and production reality, sharing 
              lessons from 19 years in the trenches.
            </p>
          )}

          {/* Stats */}
          <div className="flex flex-wrap gap-4 mb-4 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-accent font-mono">18+</span>
              <span className="text-gray-400">years coding</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-accent font-mono">8+</span>
              <span className="text-gray-400">years in AI</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-accent font-mono">43</span>
              <span className="text-gray-400">articles</span>
            </div>
          </div>

          {/* Social links */}
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="https://twitter.com/petruarakiss"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full transition-all duration-300 group"
            >
              <Twitter className="w-4 h-4 text-gray-400 group-hover:text-[#1DA1F2]" />
              <span className="text-xs text-gray-400 group-hover:text-white">Twitter</span>
            </Link>
            
            <Link
              href="https://linkedin.com/in/petruarakiss"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full transition-all duration-300 group"
            >
              <Linkedin className="w-4 h-4 text-gray-400 group-hover:text-[#0A66C2]" />
              <span className="text-xs text-gray-400 group-hover:text-white">LinkedIn</span>
            </Link>
            
            <Link
              href="https://github.com/Arakiss"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full transition-all duration-300 group"
            >
              <Github className="w-4 h-4 text-gray-400 group-hover:text-white" />
              <span className="text-xs text-gray-400 group-hover:text-white">GitHub</span>
            </Link>
            
            <Link
              href="mailto:contact@petruarakiss.com"
              className="flex items-center gap-2 px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full transition-all duration-300 group"
            >
              <Mail className="w-4 h-4 text-gray-400 group-hover:text-accent" />
              <span className="text-xs text-gray-400 group-hover:text-white">Email</span>
            </Link>
          </div>
        </div>
      </div>

      {/* More from author link */}
      {variant === "full" && (
        <div className="mt-6 pt-6 border-t border-white/5">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-accent hover:text-accent-light transition-colors group"
          >
            <span className="font-mono text-sm">More articles by Petru</span>
            <ExternalLink className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      )}
    </motion.div>
  );
}