import { useEffect } from "react";
import { useAnalytics } from "../core/context";

interface PerformanceMetric {
  name: string;
  value: number;
  rating: "good" | "needs-improvement" | "poor";
}

interface PerformanceEntry extends PerformanceEntry {
  value?: number;
}

const PERFORMANCE_THRESHOLDS = {
  FCP: { good: 1800, poor: 3000 }, // First Contentful Paint
  LCP: { good: 2500, poor: 4000 }, // Largest Contentful Paint
  FID: { good: 100, poor: 300 },   // First Input Delay
  CLS: { good: 0.1, poor: 0.25 },  // Cumulative Layout Shift
  TTFB: { good: 800, poor: 1800 }, // Time to First Byte
};

const getRating = (name: string, value: number): PerformanceMetric["rating"] => {
  const threshold = PERFORMANCE_THRESHOLDS[name as keyof typeof PERFORMANCE_THRESHOLDS];
  if (!threshold) return "needs-improvement";
  
  if (value <= threshold.good) return "good";
  if (value >= threshold.poor) return "poor";
  return "needs-improvement";
};

export function usePerformanceTracking() {
  const analytics = useAnalytics();

  useEffect(() => {
    // Crear un PerformanceObserver para métricas web vitales
    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        const metric: PerformanceMetric = {
          name: entry.name,
          value: entry.name === "CLS" ? ((entry as PerformanceEntry).value ?? 0) * 1000 : entry.startTime,
          rating: getRating(entry.name, entry.startTime)
        };

        analytics.track("performance_metric", {
          ...metric,
          entryType: entry.entryType,
          duration: entry.duration,
          url: window.location.pathname,
        });
      }
    });

    // Observar métricas importantes
    try {
      observer.observe({ 
        entryTypes: [
          "paint",
          "largest-contentful-paint",
          "first-input",
          "layout-shift",
          "navigation"
        ] 
      });
    } catch (error) {
      console.warn("Performance tracking not supported:", error);
    }

    // Trackear métricas de navegación
    const trackNavigationTiming = () => {
      const timing = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming;
      if (!timing) return;

      const metrics = {
        TTFB: timing.responseStart,
        domLoad: timing.domContentLoadedEventEnd,
        windowLoad: timing.loadEventEnd,
        dnsTime: timing.domainLookupEnd - timing.domainLookupStart,
        connectTime: timing.connectEnd - timing.connectStart,
        requestTime: timing.responseEnd - timing.requestStart,
        responseTime: timing.responseEnd - timing.responseStart,
        domProcessingTime: timing.domComplete - timing.domInteractive,
        totalTime: timing.loadEventEnd - timing.startTime,
      };

      for (const [name, value] of Object.entries(metrics)) {
        analytics.track("performance_navigation", {
          name,
          value,
          rating: getRating(name, value),
          url: window.location.pathname,
        });
      }
    };

    // Trackear métricas de recursos
    const trackResourceTiming = () => {
      const resources = performance.getEntriesByType("resource");
      const summary = resources.reduce((acc, resource) => {
        const type = resource.initiatorType;
        if (!acc[type]) {
          acc[type] = {
            count: 0,
            totalSize: 0,
            totalTime: 0,
          };
        }
        acc[type].count++;
        acc[type].totalTime += resource.duration;
        if ('transferSize' in resource) {
          acc[type].totalSize += (resource as PerformanceResourceTiming).transferSize;
        }
        return acc;
      }, {} as Record<string, { count: number; totalSize: number; totalTime: number }>);

      analytics.track("performance_resources", {
        summary,
        totalResources: resources.length,
        url: window.location.pathname,
      });
    };

    // Ejecutar tracking de navegación y recursos cuando la página cargue
    window.addEventListener("load", () => {
      setTimeout(() => {
        trackNavigationTiming();
        trackResourceTiming();
      }, 0);
    });

    return () => observer.disconnect();
  }, [analytics]);
} 