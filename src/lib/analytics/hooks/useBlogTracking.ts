import { useEffect, useRef } from "react";
import { useAnalytics } from "../core/context";

interface BlogTrackingOptions {
  postSlug: string;
  contentSelector?: string;
}

export function useBlogTracking({
  postSlug,
  contentSelector = "article",
}: BlogTrackingOptions) {
  const analytics = useAnalytics();
  const startTimeRef = useRef<number>(Date.now());
  const maxScrollRef = useRef<number>(0);
  const intervalRef = useRef<NodeJS.Timeout>(undefined);

  useEffect(() => {
    const trackScroll = () => {
      const article = document.querySelector(contentSelector);
      if (!article) return;

      const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
      const articleRect = article.getBoundingClientRect();
      const articleVisible = articleRect.top < clientHeight && articleRect.bottom > 0;

      if (articleVisible) {
        const scrollPercentage = Math.min(
          100,
          Math.round(
            ((scrollTop + clientHeight) / scrollHeight) * 100
          )
        );

        if (scrollPercentage > maxScrollRef.current) {
          maxScrollRef.current = scrollPercentage;
          analytics.track("blog_scroll", {
            postSlug,
            scrollPercentage,
            timeSpent: Date.now() - startTimeRef.current,
          });
        }
      }
    };

    // Trackear inicio de lectura
    analytics.track("blog_read", {
      postSlug,
      timestamp: startTimeRef.current,
    });

    // Configurar tracking de scroll
    window.addEventListener("scroll", trackScroll, { passive: true });

    // Trackear engagement cada 30 segundos
    intervalRef.current = setInterval(() => {
      analytics.track("blog_engagement", {
        postSlug,
        timeSpent: Date.now() - startTimeRef.current,
        maxScroll: maxScrollRef.current,
      });
    }, 30000);

    return () => {
      window.removeEventListener("scroll", trackScroll);
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }

      // Trackear estadísticas finales
      analytics.track("blog_complete", {
        postSlug,
        timeSpent: Date.now() - startTimeRef.current,
        maxScroll: maxScrollRef.current,
      });
    };
  }, [analytics, postSlug, contentSelector]);
} 