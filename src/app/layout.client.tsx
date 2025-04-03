"use client";

import {
	Space_Grotesk,
	Instrument_Sans,
	JetBrains_Mono,
	Outfit,
} from "next/font/google";
import "./globals.css";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import SmoothScroll from "@/components/smooth-scroll";
import { HeaderSkeleton, HeroSkeleton } from "@/components/ui/loading-skeleton";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ThemeProvider } from "@/components/theme-provider";
import { AnalyticsProvider } from "@/lib/analytics";
import { useHeatmapTracking, usePerformanceTracking } from "@/lib/analytics";

const spaceGrotesk = Space_Grotesk({
	subsets: ["latin"],
	display: "swap",
	variable: "--font-space-grotesk",
	preload: true,
});

const instrumentSans = Instrument_Sans({
	subsets: ["latin"],
	display: "swap",
	variable: "--font-instrument-sans",
	preload: true,
});

const jetbrainsMono = JetBrains_Mono({
	subsets: ["latin"],
	display: "swap",
	variable: "--font-jetbrains-mono",
	preload: true,
});

const outfit = Outfit({
	subsets: ["latin"],
	display: "swap",
	variable: "--font-outfit",
	weight: ["300", "400", "500", "600"],
	preload: true,
});

function AnalyticsWrapper({ children }: { children: React.ReactNode }) {
	useHeatmapTracking();
	usePerformanceTracking();
	return <>{children}</>;
}

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	const [isLoading, setIsLoading] = useState(true);
	const pathname = usePathname();

	useEffect(() => {
		// Handle initial theme
		try {
			const isDark =
				localStorage.theme === "dark" ||
				(!("theme" in localStorage) &&
					window.matchMedia("(prefers-color-scheme: dark)").matches);

			if (isDark) {
				document.documentElement.classList.add("dark");
			}
		} catch (e) {
			// Fallback to dark theme if localStorage is not available
			document.documentElement.classList.add("dark");
		}

		// Handle loading state
		const timer = setTimeout(() => {
			setIsLoading(false);
		}, 500);

		return () => clearTimeout(timer);
	}, []);

	return (
		<html
			lang="en"
			className={`${spaceGrotesk.variable} ${instrumentSans.variable} ${jetbrainsMono.variable} ${outfit.variable} dark`}
			suppressHydrationWarning
		>
			<body
				className="font-sans min-h-screen bg-background"
				suppressHydrationWarning
			>
				<AnalyticsProvider
					config={{
						debug: process.env.NODE_ENV === "development",
						trackForms: true,
						trackBlog: true,
						onEvent: (event) => {
							if (process.env.NODE_ENV === "development") {
								console.log("[Analytics Event]", event);
							}
						},
					}}
				>
					<AnalyticsWrapper>
						<ThemeProvider
							attribute="class"
							defaultTheme="dark"
							enableSystem
							disableTransitionOnChange
							forcedTheme="dark"
						>
							<SmoothScroll />
							{isLoading ? <HeaderSkeleton /> : <Navigation />}
							<div className="min-h-screen">
								<main className="pt-16 sm:pt-24">
									{isLoading ? <HeroSkeleton /> : children}
								</main>
							</div>
							<Footer />
						</ThemeProvider>
					</AnalyticsWrapper>
				</AnalyticsProvider>
			</body>
		</html>
	);
}
