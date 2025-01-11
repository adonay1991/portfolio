// Core exports
export { Analytics } from "./core/analytics";
export { AnalyticsProvider, useAnalytics } from "./core/context";

// Hooks exports
export { usePageTracking } from "./hooks/usePageTracking";
export { useFormTracking } from "./hooks/useFormTracking";
export { useBlogTracking } from "./hooks/useBlogTracking";
export { useHeatmapTracking } from "./hooks/useHeatmapTracking";
export { usePerformanceTracking } from "./hooks/usePerformanceTracking";

// Types exports
export type {
  AnalyticsConfig,
  AnalyticsEvent,
  EventType,
  Lead,
  LeadId,
  SessionId,
  FormProgress,
  BlogRead,
} from "./types"; 