"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Twitter, Linkedin, Link2, Mail } from "lucide-react";

interface SimpleShareToolbarProps {
  title: string;
  description: string;
}

export function SimpleShareToolbar({ title, description }: SimpleShareToolbarProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 500);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const shareUrl = typeof window !== "undefined" ? window.location.href : "";

  const handleShare = (platform: string) => {
    const text = `"${title}" by Adonay Rodriguez`;
    
    switch (platform) {
      case "twitter":
        window.open(
          `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(shareUrl)}`,
          "_blank"
        );
        break;
      case "linkedin":
        window.open(
          `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
          "_blank"
        );
        break;
      case "email":
        window.location.href = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(`Check out this article: ${shareUrl}`)}`;
        break;
      case "copy":
        navigator.clipboard.writeText(shareUrl).then(() => {
          setCopySuccess(true);
          setTimeout(() => setCopySuccess(false), 2000);
        });
        break;
    }
  };

  return (
    <>
      {/* Desktop floating share bar */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ 
          opacity: isVisible ? 1 : 0,
          x: isVisible ? 0 : -50
        }}
        transition={{ duration: 0.3 }}
        className="hidden lg:flex fixed left-8 top-1/2 -translate-y-1/2 flex-col items-center gap-2 z-40"
      >
        <span className="text-xs text-gray-500 font-mono mb-2 writing-mode-vertical">SHARE</span>
        
        <button
          onClick={() => handleShare("twitter")}
          className="p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-all duration-300 hover:scale-110"
          aria-label="Share on Twitter"
        >
          <Twitter className="w-4 h-4 text-gray-400 hover:text-[#1DA1F2]" />
        </button>

        <button
          onClick={() => handleShare("linkedin")}
          className="p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-all duration-300 hover:scale-110"
          aria-label="Share on LinkedIn"
        >
          <Linkedin className="w-4 h-4 text-gray-400 hover:text-[#0A66C2]" />
        </button>

        <button
          onClick={() => handleShare("email")}
          className="p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-all duration-300 hover:scale-110"
          aria-label="Share via Email"
        >
          <Mail className="w-4 h-4 text-gray-400 hover:text-accent" />
        </button>

        <div className="w-6 h-px bg-white/10 my-1" />

        <button
          onClick={() => handleShare("copy")}
          className="p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-all duration-300 hover:scale-110"
          aria-label="Copy link"
        >
          <Link2 className="w-4 h-4 text-gray-400 hover:text-white" />
        </button>

        {copySuccess && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute -bottom-12 text-xs font-mono bg-accent/20 text-accent px-2 py-1 rounded whitespace-nowrap"
          >
            Copied!
          </motion.div>
        )}
      </motion.div>

      {/* Mobile bottom share bar */}
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: isVisible ? 0 : 100 }}
        transition={{ duration: 0.3 }}
        className="lg:hidden fixed bottom-4 left-4 right-4 bg-black/90 backdrop-blur-sm border border-white/10 rounded-full z-40"
      >
        <div className="flex items-center justify-center gap-4 py-3">
          <button
            onClick={() => handleShare("twitter")}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <Twitter className="w-5 h-5 text-gray-400" />
          </button>
          <button
            onClick={() => handleShare("linkedin")}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <Linkedin className="w-5 h-5 text-gray-400" />
          </button>
          <button
            onClick={() => handleShare("email")}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <Mail className="w-5 h-5 text-gray-400" />
          </button>
          <button
            onClick={() => handleShare("copy")}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <Link2 className="w-5 h-5 text-gray-400" />
          </button>
        </div>
      </motion.div>
    </>
  );
}

<style jsx>{`
  .writing-mode-vertical {
    writing-mode: vertical-rl;
    text-orientation: mixed;
  }
`}</style>