import React, { createContext, useContext, useEffect, useRef } from "react";
import { Analytics } from "./analytics";
import type { AnalyticsConfig, AnalyticsProviderProps } from "../types";

interface AnalyticsContextValue {
	analytics: Analytics;
}

const AnalyticsContext = createContext<AnalyticsContextValue | null>(null);

export function AnalyticsProvider({
	config,
	children,
}: AnalyticsProviderProps) {
	const analyticsRef = useRef<Analytics>(undefined);

	useEffect(() => {
		// Inicializar analytics solo una vez
		if (!analyticsRef.current) {
			analyticsRef.current = new Analytics(config);
		}

		// Cleanup
		return () => {
			analyticsRef.current?.destroy();
		};
	}, [config]);

	// No renderizar nada hasta que analytics esté inicializado
	if (!analyticsRef.current) return null;

	return (
		<AnalyticsContext.Provider value={{ analytics: analyticsRef.current }}>
			{children}
		</AnalyticsContext.Provider>
	);
}

export function useAnalytics() {
	const context = useContext(AnalyticsContext);
	if (!context) {
		throw new Error("useAnalytics must be used within an AnalyticsProvider");
	}
	return context.analytics;
}
