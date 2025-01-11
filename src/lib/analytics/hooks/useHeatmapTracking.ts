import { useEffect, useCallback } from "react";
import { useAnalytics } from "../core/context";
import { throttle } from "../utils/throttle";

interface HeatmapEvent {
  x: number;
  y: number;
  viewportWidth: number;
  viewportHeight: number;
  elementSelector?: string;
  elementText?: string;
  timestamp: number;
  type: "move" | "click" | "scroll";
}

const getCssSelector = (element: Element | null): string => {
  if (!element) return "";
  
  const path: string[] = [];
  let current: Element | null = element;
  
  while (current) {
    let selector = current.tagName.toLowerCase();
    if (current.id) {
      selector += `#${current.id}`;
      path.unshift(selector);
      break;
    }
    if (current?.classList?.length) {
      selector += `.${Array.from(current.classList).join(".")}`;
    }
    path.unshift(selector);
    current = current.parentElement;
  }
  
  return path.join(" > ");
};

export function useHeatmapTracking(options = { throttleMs: 100 }) {
  const analytics = useAnalytics();

  const trackInteraction = useCallback((event: HeatmapEvent) => {
    analytics.track("heatmap_interaction", event);
  }, [analytics]);

  const throttledTrack = throttle(trackInteraction, options.throttleMs);

  useEffect(() => {
    const trackMouseMove = (e: MouseEvent) => {
      const element = document.elementFromPoint(e.clientX, e.clientY);
      throttledTrack({
        x: e.clientX,
        y: e.clientY,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        elementSelector: getCssSelector(element),
        elementText: element?.textContent?.trim().slice(0, 50),
        timestamp: Date.now(),
        type: "move"
      });
    };

    const trackClick = (e: MouseEvent) => {
      const element = document.elementFromPoint(e.clientX, e.clientY);
      trackInteraction({
        x: e.clientX,
        y: e.clientY,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        elementSelector: getCssSelector(element),
        elementText: element?.textContent?.trim().slice(0, 50),
        timestamp: Date.now(),
        type: "click"
      });
    };

    const trackScroll = throttle(() => {
      const scrollPercentage = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
      trackInteraction({
        x: window.scrollX,
        y: window.scrollY,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        elementSelector: "document",
        timestamp: Date.now(),
        type: "scroll"
      });
    }, 100);

    // Event listeners
    window.addEventListener("mousemove", trackMouseMove, { passive: true });
    window.addEventListener("click", trackClick, { passive: true });
    window.addEventListener("scroll", trackScroll, { passive: true });

    return () => {
      window.removeEventListener("mousemove", trackMouseMove);
      window.removeEventListener("click", trackClick);
      window.removeEventListener("scroll", trackScroll);
    };
  }, [trackInteraction, throttledTrack]);
} 