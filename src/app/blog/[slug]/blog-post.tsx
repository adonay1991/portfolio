"use client";

import type { MDXContent } from "mdx/types";
import { motion, useScroll, useTransform } from "framer-motion";
import { ReadingProgress } from "./reading-progress";
import BlogNewsletterSection from "@/components/blog-newsletter-section";
import "@/styles/blog-typography.css";
import Link from "next/link";
import { ArrowLeft, Clock, Share2, BookOpen, Tag } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useSiteContent } from "@/hooks/useSiteContent";
import { SimpleShareToolbar } from "@/components/blog/simple-share-toolbar";
import { TextHighlighter } from "@/components/blog/text-highlighter";
import { AuthorCard } from "@/components/blog/author-card";
import { SimpleRelatedArticles } from "@/components/blog/simple-related-articles";

interface FrontMatter {
  title: string;
  description: string;
  date: string;
  readTime: string;
  category: string;
  tags: string[];
}

interface BlogPostProps {
  content: React.ReactNode;
  frontmatter: FrontMatter;
}

function BlogHeader({ frontmatter }: { frontmatter: FrontMatter }) {
  const { blog } = useSiteContent();
  const [isShareVisible, setIsShareVisible] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsShareVisible(scrollPosition > 200);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${blog.share.shareData.titlePrefix}${frontmatter.title}`,
        text: `${blog.share.shareData.textPrefix}${frontmatter.description}`,
        url: window.location.href,
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href).then(() => {
        setCopySuccess(true);
        setTimeout(() => setCopySuccess(false), 2000);
      });
    }
  };

  return (
    <header className="relative">
      {/* Navigation and title */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-accent hover:text-accent-light transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
            <span className="font-mono">{blog.navigation.backToText}</span>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex gap-3"
        >
          <time className="font-mono text-sm text-gray-400">{frontmatter.date}</time>
          <div className="flex items-center gap-2 text-gray-400">
            <Clock className="w-4 h-4" />
            <span className="text-sm">{frontmatter.readTime}</span>
          </div>
        </motion.div>
      </div>

      {/* Category */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="mb-6"
      >
        <span className="px-3 py-1.5 text-xs font-medium text-accent font-mono tracking-wider uppercase rounded-full bg-accent/10 border border-accent/20">
          {frontmatter.category}
        </span>
      </motion.div>

      {/* Title and description */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mb-8"
      >
        <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-display font-light text-white mb-6 tracking-tight">
          {frontmatter.title}
        </h1>
        <p className="text-xl text-gray-300 max-w-4xl leading-relaxed">
          {frontmatter.description}
        </p>
      </motion.div>

      {/* Article header image */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="mb-6"
      >
        <div className="w-full h-[180px] rounded-xl overflow-hidden relative bg-black/40 border border-accent/10">
          <div className={`absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent opacity-50`}></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="p-4 rounded-full bg-black/40 border border-accent/20">
              {frontmatter.category === "Thinking" ? (
                <svg className="w-8 h-8 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              ) : frontmatter.category === "Engineering" ? (
                <svg className="w-8 h-8 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              ) : (
                <svg className="w-8 h-8 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              )}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Tags */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="flex flex-wrap gap-2 mb-10"
      >
        {frontmatter.tags.map((tag) => (
          <span
            key={tag}
            className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-accent/90 font-mono rounded-full bg-accent/5 border border-accent/10 hover:bg-accent/10 hover:border-accent/20 transition-colors duration-300"
          >
            <Tag className="w-3 h-3" />
            {tag}
          </span>
        ))}
      </motion.div>

      {/* Separator */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="w-full h-px bg-gradient-to-r from-accent/50 via-accent/20 to-transparent mb-16"
      />

      {/* Floating share button */}
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{
          opacity: isShareVisible ? 1 : 0,
          scale: isShareVisible ? 1 : 0.8,
          y: isShareVisible ? 0 : 20,
        }}
        className="fixed right-8 top-24 bg-accent/10 hover:bg-accent/20 border border-accent/20 hover:border-accent/30 rounded-full p-3 transition-all duration-300 z-50"
        title={copySuccess ? "Link copied!" : blog.share.title}
        onClick={handleShare}
      >
        <Share2 className="w-5 h-5 text-accent" />
        
        {copySuccess && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute -bottom-10 right-0 text-xs font-mono bg-black/80 text-accent px-2 py-1 rounded whitespace-nowrap"
          >
            Link copied!
          </motion.div>
        )}
      </motion.button>
    </header>
  );
}

export function BlogPost({ content, frontmatter }: BlogPostProps) {
  const { scrollY } = useScroll();
  const backgroundY = useTransform(scrollY, [0, 1000], [0, 200]);
  const [readingTime, setReadingTime] = useState(0);
  const [hasReachedNewsletter, setHasReachedNewsletter] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const [highlightedHeadings, setHighlightedHeadings] = useState<string[]>([]);
  const [activeHeading, setActiveHeading] = useState<string | null>(null);
  const [slug, setSlug] = useState("");

  useEffect(() => {
    // Get slug from URL
    const pathParts = window.location.pathname.split("/");
    const currentSlug = pathParts[pathParts.length - 1];
    setSlug(currentSlug);
    
    // Estimar tiempo total de lectura
    const text = document.querySelector(".blog-content")?.textContent || "";
    const wordsPerMinute = 200;
    const words = text.trim().split(/\s+/).length;
    setReadingTime(Math.ceil(words / wordsPerMinute));

    // Extraer títulos para la tabla de contenido
    if (contentRef.current) {
      const headings = Array.from(contentRef.current.querySelectorAll('h2')).map(h => ({
        id: h.id || h.textContent?.toLowerCase().replace(/\s+/g, '-') || '',
        text: h.textContent || ''
      }));
      
      setHighlightedHeadings(headings.map(h => h.text));
      
      // Configurar observer para observar qué encabezado está activo
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              setActiveHeading(entry.target.textContent);
            }
          });
        },
        { rootMargin: "-100px 0px -80% 0px" }
      );
      
      contentRef.current.querySelectorAll('h2').forEach(heading => {
        observer.observe(heading);
      });
      
      return () => observer.disconnect();
    }
  }, []);

  useEffect(() => {
    const newsletterSection = document.querySelector(".newsletter-section");
    if (!newsletterSection) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasReachedNewsletter) {
          setHasReachedNewsletter(true);
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(newsletterSection);
    return () => observer.disconnect();
  }, [hasReachedNewsletter]);

  // Manejar el scroll a secciones
  const scrollToHeading = (heading: string) => {
    const element = Array.from(contentRef.current?.querySelectorAll('h2') || [])
      .find(h => h.textContent === heading);
      
    if (element) {
      const topOffset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: elementPosition - topOffset,
        behavior: 'smooth'
      });
    }
  };

  return (
    <main className="min-h-screen relative bg-transparent">
      {/* Background gradient */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/[0.03] via-transparent to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-accent/[0.05] via-transparent to-transparent opacity-70" />
      </div>

      {/* Reading progress indicator */}
      <ReadingProgress />
      
      {/* Share toolbar */}
      <SimpleShareToolbar 
        title={frontmatter.title}
        description={frontmatter.description}
      />
      
      {/* Text highlighter */}
      <TextHighlighter articleTitle={frontmatter.title} />

      {/* Article content */}
      <article className="relative">
        <div className="py-24 lg:py-32">
          <div className="container px-4 sm:px-6 lg:px-8">
            <div className="blog-article mx-auto px-4 sm:px-6">
              <BlogHeader frontmatter={frontmatter} />

              {/* Table of contents for large screens (desktop) */}
              {highlightedHeadings.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  className="hidden xl:block fixed top-32 right-8 max-w-xs"
                >
                  <div className="bg-black/30 backdrop-blur-sm rounded-lg border border-accent/10 p-4">
                    <div className="flex items-center gap-2 mb-4 text-white font-mono text-sm">
                      <BookOpen className="w-4 h-4 text-accent" />
                      <span>In this article</span>
                    </div>
                    <ul className="space-y-2">
                      {highlightedHeadings.map((heading) => (
                        <li key={heading}>
                          <button
                            onClick={() => scrollToHeading(heading)}
                            className={`text-left w-full px-3 py-2 rounded-md text-sm transition-colors ${
                              activeHeading === heading
                                ? "text-accent bg-accent/10 font-medium"
                                : "text-gray-400 hover:text-white"
                            }`}
                          >
                            {heading}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}

              {/* MDX Content */}
              <motion.div
                ref={contentRef}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="blog-content
                  prose-h2:after:content-[''] prose-h2:after:absolute prose-h2:after:left-0 prose-h2:after:bottom-0 prose-h2:after:w-16 prose-h2:after:h-[2px] prose-h2:after:bg-accent/30
                  prose-h3:text-2xl prose-h3:mt-12 prose-h3:mb-6
                  prose-p:text-gray-300 prose-p:leading-relaxed prose-p:text-lg
                  prose-a:text-accent prose-a:no-underline hover:prose-a:text-accent-light prose-a:transition-colors
                  prose-strong:text-white prose-strong:font-medium
                  prose-code:text-accent-light prose-code:bg-accent/5 prose-code:px-1 prose-code:rounded prose-code:text-sm
                  prose-pre:bg-[#0F0F0F] prose-pre:border prose-pre:border-accent/10 prose-pre:transition-all prose-pre:duration-300 hover:prose-pre:border-accent/20 hover:prose-pre:translate-y-[-2px] hover:prose-pre:shadow-lg hover:prose-pre:shadow-accent/5
                  prose-img:rounded-lg prose-img:shadow-xl hover:prose-img:shadow-accent/10
                  prose-blockquote:border-l-accent prose-blockquote:border-l-[3px] prose-blockquote:bg-accent/5 prose-blockquote:py-1 prose-blockquote:px-4 prose-blockquote:rounded-r-sm prose-blockquote:italic
                  prose-li:marker:text-accent/50 prose-li:my-1"
              >
                {content}
              </motion.div>

              {/* Separator after content */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: hasReachedNewsletter ? 1 : 0 }}
                transition={{ duration: 0.8 }}
                className="w-full h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent my-16"
              />

              {/* Newsletter section */}
              {/* Author Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="mt-16"
              >
                <AuthorCard variant="full" />
              </motion.div>

              {/* Related Articles */}
              <SimpleRelatedArticles currentSlug={slug} />

              {/* Newsletter Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{
                  opacity: hasReachedNewsletter ? 1 : 0,
                  y: hasReachedNewsletter ? 0 : 20,
                }}
                transition={{ duration: 0.6 }}
                className="newsletter-section transform mt-16"
              >
                <BlogNewsletterSection />
              </motion.div>
              
              {/* Back button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{
                  opacity: hasReachedNewsletter ? 1 : 0,
                  y: hasReachedNewsletter ? 0 : 20,
                }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-16 text-center"
              >
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-2 text-accent hover:text-accent-light transition-colors group font-mono text-sm border border-accent/20 hover:border-accent/50 rounded-full px-6 py-3"
                >
                  <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
                  <span>Back to all articles</span>
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </article>
    </main>
  );
}