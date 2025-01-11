import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { useAnalytics } from "../core/context";

export function usePageTracking() {
  const analytics = useAnalytics();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    // Trackear pageview
    analytics.track("pageview", {
      path: pathname,
      query: Object.fromEntries(searchParams?.entries() || []),
      title: document.title,
      referrer: document.referrer,
    });
  }, [pathname, searchParams, analytics]);
} 