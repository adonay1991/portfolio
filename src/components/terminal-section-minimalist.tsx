"use client";

import { motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";

export default function TerminalSectionMinimalist() {
  const [displayedCommand, setDisplayedCommand] = useState("");
  const [displayedText, setDisplayedText] = useState("");
  const [showEditor, setShowEditor] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  const command = "nvim philosophy.md";
  const philosophyContent = `philosophy about ai (unedited thoughts)

ok so after 9 years doing this ai thing, some real stuff:

that rag system that worked perfectly in testing? it told the ceo 
that our main product "didn't exist" during the board demo. fun times.

spent like 3-4 months building this embeddings pipeline. super proud of it.
users? they kept using cmd+f instead. literally nobody cared.

we hit $47k in openai costs one month because someone forgot to add
rate limiting. that was a fun slack message to wake up to.

built this agent system with langchain. worked maybe... 70% of the time? 
on good days. the other 30% it would just loop forever burning tokens.

another fun one: vector search returning porn sites because someone
poisoned our training data. discovered this during a client demo obviously.

but you know what? it still shipped. still running. still making money.

the secret? just make it fail gracefully. users are ok with "sorry, try again"
way more than you'd think. they just hate when it fails silently.

anyway that's what i actually do. build stuff that mostly works and 
doesn't completely fall apart when it doesn't.`;

  // Intersection observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  // Type command first
  useEffect(() => {
    if (!isVisible) return;

    let timeout: NodeJS.Timeout;
    let currentIndex = 0;

    const typeCommand = () => {
      if (currentIndex <= command.length) {
        setDisplayedCommand(command.substring(0, currentIndex));
        currentIndex++;
        timeout = setTimeout(typeCommand, 80);
      } else {
        setTimeout(() => setShowEditor(true), 300);
      }
    };

    timeout = setTimeout(typeCommand, 500);
    return () => clearTimeout(timeout);
  }, [isVisible, command]);

  // Type content after command
  useEffect(() => {
    if (!showEditor) return;

    let timeout: NodeJS.Timeout;
    let currentIndex = 0;

    const typeContent = () => {
      if (currentIndex <= philosophyContent.length) {
        setDisplayedText(philosophyContent.substring(0, currentIndex));
        currentIndex++;
        // Faster typing, with variation
        const delay = 15 + Math.random() * 10;
        timeout = setTimeout(typeContent, delay);
      }
    };

    timeout = setTimeout(typeContent, 200);
    return () => clearTimeout(timeout);
  }, [showEditor, philosophyContent]);

  // Cursor blink
  useEffect(() => {
    const interval = setInterval(() => {
      setCursorVisible(prev => !prev);
    }, 530);
    return () => clearInterval(interval);
  }, []);

  // Line numbers for the content
  const lines = displayedText.split('\n');

  return (
    <section className="py-20 bg-gradient-to-b from-gray-950 to-black relative">
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1a1a1a_1px,transparent_1px),linear-gradient(to_bottom,#1a1a1a_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-[0.02]" />
      
      <div className="container relative" ref={containerRef}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          {/* Header */}
          <div className="mb-8">
            <p className="font-mono text-xs text-gray-500 uppercase tracking-[0.2em]">
              // philosophy.load()
            </p>
          </div>

          {/* Terminal */}
          <div className="bg-black/40 border border-gray-900 rounded-lg overflow-hidden">
            {/* Terminal header */}
            <div className="flex items-center justify-between px-4 py-2 bg-gray-950 border-b border-gray-900">
              <div className="flex gap-1.5">
                <div className="w-2 h-2 rounded-full bg-gray-800"></div>
                <div className="w-2 h-2 rounded-full bg-gray-800"></div>
                <div className="w-2 h-2 rounded-full bg-gray-800"></div>
              </div>
              <span className="text-xs text-gray-600 font-mono">petru@macbook</span>
            </div>

            {/* Command line */}
            <div className="px-4 py-2 border-b border-gray-900/50 font-mono text-sm flex items-center">
              <span className="text-gray-500 mr-2">$</span>
              <span className="text-gray-300">{displayedCommand}</span>
              {!showEditor && (
                <span 
                  className={`inline-block w-2 h-4 ml-1 bg-accent/60 ${
                    cursorVisible ? 'opacity-100' : 'opacity-0'
                  }`} 
                />
              )}
            </div>

            {/* Neovim editor */}
            {showEditor && (
              <div className="flex text-sm font-mono">
                {/* Line numbers */}
                <div className="py-3 px-2 bg-gray-950/50 text-right min-w-[3rem] select-none border-r border-gray-900/50">
                  {lines.map((_, idx) => (
                    <div key={idx} className="text-gray-700 text-xs h-5 leading-5">
                      {idx + 1}
                    </div>
                  ))}
                </div>

                {/* Content area */}
                <div className="flex-1 p-3 overflow-x-auto">
                  <pre className="text-gray-400 whitespace-pre-wrap font-mono text-sm">
                    {displayedText}
                    {displayedText.length === philosophyContent.length && (
                      <span 
                        className={`inline-block w-2 h-4 bg-accent/60 ${
                          cursorVisible ? 'opacity-100' : 'opacity-0'
                        }`} 
                      />
                    )}
                  </pre>
                </div>
              </div>
            )}

            {/* Vim status bar */}
            {showEditor && displayedText.length === philosophyContent.length && (
              <div className="px-4 py-1 bg-gray-950/50 border-t border-gray-900/50 font-mono text-xs text-gray-600">
                <span className="text-gray-500">NORMAL</span>
                <span className="mx-2">philosophy.md [Modified]</span>
                <span className="float-right">{lines.length}:1</span>
              </div>
            )}
          </div>

          {/* Bottom text */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 text-center"
          >
            <p className="text-xs text-gray-600 font-mono">
              :wq
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}