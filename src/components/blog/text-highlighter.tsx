"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Twitter, Linkedin, Link2, Highlighter } from "lucide-react";

interface TextHighlighterProps {
  articleTitle: string;
}

export function TextHighlighter({ articleTitle }: TextHighlighterProps) {
  const [showTooltip, setShowTooltip] = useState(false);
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 });
  const [selectedText, setSelectedText] = useState("");
  const [copySuccess, setCopySuccess] = useState(false);
  const tooltipRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleSelection = () => {
      const selection = window.getSelection();
      const text = selection?.toString().trim();

      if (text && text.length > 10 && text.length < 280) {
        const range = selection?.getRangeAt(0);
        const rect = range?.getBoundingClientRect();

        if (rect) {
          // Position tooltip above the selection
          const x = rect.left + rect.width / 2;
          const y = rect.top + window.scrollY - 50;

          setTooltipPosition({ x, y });
          setSelectedText(text);
          setShowTooltip(true);
        }
      } else {
        setShowTooltip(false);
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (tooltipRef.current && !tooltipRef.current.contains(e.target as Node)) {
        const selection = window.getSelection();
        if (selection && !selection.toString().trim()) {
          setShowTooltip(false);
        }
      }
    };

    // Use both mouseup and touchend for mobile support
    document.addEventListener("mouseup", handleSelection);
    document.addEventListener("touchend", handleSelection);
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mouseup", handleSelection);
      document.removeEventListener("touchend", handleSelection);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleShare = (platform: string) => {
    const url = window.location.href;
    const text = `"${selectedText}" - ${articleTitle} by @adonayrodriguez`;

    switch (platform) {
      case "twitter":
        window.open(
          `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
          "_blank"
        );
        break;
      case "linkedin":
        window.open(
          `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}&summary=${encodeURIComponent(text)}`,
          "_blank"
        );
        break;
      case "copy":
        const shareText = `${text}\n${url}`;
        navigator.clipboard.writeText(shareText).then(() => {
          setCopySuccess(true);
          setTimeout(() => {
            setCopySuccess(false);
            setShowTooltip(false);
          }, 2000);
        });
        break;
      case "highlight":
        // Save highlight to localStorage (in production, save to database)
        const highlights = JSON.parse(localStorage.getItem("blog-highlights") || "[]");
        highlights.push({
          text: selectedText,
          article: articleTitle,
          url: url,
          date: new Date().toISOString()
        });
        localStorage.setItem("blog-highlights", JSON.stringify(highlights));
        
        // Add visual highlight to the text
        const selection = window.getSelection();
        if (selection && selection.rangeCount > 0) {
          const range = selection.getRangeAt(0);
          const span = document.createElement("span");
          span.className = "bg-accent/20 px-1 rounded transition-colors duration-300 hover:bg-accent/30";
          span.setAttribute("data-highlight", "true");
          
          try {
            range.surroundContents(span);
          } catch (e) {
            // Handle complex selections that span multiple elements
            const contents = range.extractContents();
            span.appendChild(contents);
            range.insertNode(span);
          }
        }
        
        setShowTooltip(false);
        window.getSelection()?.removeAllRanges();
        break;
    }
  };

  return (
    <AnimatePresence>
      {showTooltip && (
        <motion.div
          ref={tooltipRef}
          initial={{ opacity: 0, y: 10, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.9 }}
          transition={{ duration: 0.2 }}
          className="fixed z-50 flex items-center gap-1 bg-black/95 backdrop-blur-sm border border-accent/20 rounded-lg p-1 shadow-xl"
          style={{
            left: `${tooltipPosition.x}px`,
            top: `${tooltipPosition.y}px`,
            transform: "translateX(-50%)"
          }}
        >
          {/* Highlight button */}
          <button
            onClick={() => handleShare("highlight")}
            className="p-2 hover:bg-accent/20 rounded transition-colors duration-200 group"
            title="Highlight text"
          >
            <Highlighter className="w-4 h-4 text-accent group-hover:text-accent-light transition-colors" />
          </button>

          <div className="w-px h-5 bg-white/10" />

          {/* Twitter button */}
          <button
            onClick={() => handleShare("twitter")}
            className="p-2 hover:bg-accent/20 rounded transition-colors duration-200 group"
            title="Share on Twitter"
          >
            <Twitter className="w-4 h-4 text-gray-400 group-hover:text-[#1DA1F2] transition-colors" />
          </button>

          {/* LinkedIn button */}
          <button
            onClick={() => handleShare("linkedin")}
            className="p-2 hover:bg-accent/20 rounded transition-colors duration-200 group"
            title="Share on LinkedIn"
          >
            <Linkedin className="w-4 h-4 text-gray-400 group-hover:text-[#0A66C2] transition-colors" />
          </button>

          {/* Copy button */}
          <button
            onClick={() => handleShare("copy")}
            className="p-2 hover:bg-accent/20 rounded transition-colors duration-200 group"
            title="Copy quote"
          >
            <Link2 className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors" />
          </button>

          {/* Copy success message */}
          {copySuccess && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="absolute -right-2 top-1/2 -translate-y-1/2 translate-x-full text-xs font-mono bg-accent/20 text-accent px-2 py-1 rounded whitespace-nowrap"
            >
              Copied!
            </motion.div>
          )}

          {/* Arrow pointing down */}
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-black/95 border-r border-b border-accent/20 rotate-45" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}