import { useEffect, useRef } from "react";
import { useAnalytics } from "../core/context";

interface PerformanceMetric {
  name: string;
  value: number;
  startTime?: number;
  duration?: number;
}

interface PerformanceTrackingOptions {
  trackWebVitals?: boolean;
  trackNavigation?: boolean;
  trackResources?: boolean;
}

export function usePerformanceTracking(options: PerformanceTrackingOptions = {}) {
  const analytics = useAnalytics();
  const metricsTracked = useRef<Set<string>>(new Set());

  // Trackear métricas web vitals
  useEffect(() => {
    if (!options.trackWebVitals) return;

    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        const metric: PerformanceMetric = {
          name: entry.name,
          value: 'value' in entry ? (entry as { value: number }).value : 0,
          startTime: entry.startTime,
          duration: entry.duration
        };

        if (!metricsTracked.current.has(entry.name)) {
          analytics.track("performance_metric", {
            ...metric,
            timestamp: Date.now()
          });
          metricsTracked.current.add(entry.name);
        }
      }
    });

    try {
      observer.observe({ entryTypes: ["paint", "largest-contentful-paint", "first-input", "layout-shift"] });
    } catch (error) {
      console.error("Error observing performance metrics:", error);
    }

    return () => observer.disconnect();
  }, [analytics, options.trackWebVitals]);

  // Trackear navegación
  useEffect(() => {
    if (!options.trackNavigation) return;

    const trackNavigation = () => {
      const entries = performance.getEntriesByType("navigation");
      if (entries.length > 0) {
        const navigation = entries[0] as PerformanceNavigationTiming;
        analytics.track("performance_navigation", {
          type: navigation.type,
          redirectCount: navigation.redirectCount,
          duration: navigation.duration,
          domInteractive: navigation.domInteractive,
          domComplete: navigation.domComplete,
          loadEventEnd: navigation.loadEventEnd,
          timestamp: Date.now()
        });
      }
    };

    trackNavigation();
  }, [analytics, options.trackNavigation]);

  // Trackear recursos
  useEffect(() => {
    if (!options.trackResources) return;

    const observer = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const resources = entries
        .filter((entry): entry is PerformanceResourceTiming => entry.entryType === "resource")
        .map(entry => ({
          name: entry.name,
          initiatorType: entry.initiatorType,
          duration: entry.duration,
          size: entry.transferSize,
          timestamp: Date.now()
        }));

      if (resources.length > 0) {
        analytics.track("performance_resources", {
          resources,
          timestamp: Date.now()
        });
      }
    });

    try {
      observer.observe({ entryTypes: ["resource"] });
    } catch (error) {
      console.error("Error observing resource timing:", error);
    }

    return () => observer.disconnect();
  }, [analytics, options.trackResources]);
} 