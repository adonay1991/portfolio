import { useEffect, useRef } from "react";
import { useAnalytics } from "../core/context";

interface FormTrackingOptions {
  formId: string;
  onStepChange?: (step: string) => void;
  onComplete?: () => void;
}

export function useFormTracking({
  formId,
  onStepChange,
  onComplete,
}: FormTrackingOptions) {
  const analytics = useAnalytics();
  const startTimeRef = useRef<number>(Date.now());
  const lastStepRef = useRef<string>("");

  const trackStep = (step: string, formData?: Record<string, unknown>) => {
    const timeSpent = Date.now() - startTimeRef.current;

    if (step !== lastStepRef.current) {
      analytics.track("form_step", {
        formId,
        step,
        timeSpent,
        formData,
      });

      lastStepRef.current = step;
      onStepChange?.(step);
    }
  };

  const trackCompletion = (formData: Record<string, unknown>) => {
    const totalTime = Date.now() - startTimeRef.current;

    analytics.track("form_complete", {
      formId,
      totalTime,
      formData,
    });

    onComplete?.();
  };

  useEffect(() => {
    // Trackear inicio del formulario
    analytics.track("form_start", {
      formId,
      timestamp: startTimeRef.current,
    });

    return () => {
      // Trackear abandono si no se completó
      if (lastStepRef.current && lastStepRef.current !== "completed") {
        analytics.track("form_abandon", {
          formId,
          lastStep: lastStepRef.current,
          timeSpent: Date.now() - startTimeRef.current,
        });
      }
    };
  }, [analytics, formId]);

  return {
    trackStep,
    trackCompletion,
  };
} 