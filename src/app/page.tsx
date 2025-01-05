"use client";

import { useRef } from "react";
import HeroSection from "@/components/hero-section";
import BrandsCarousel from "@/components/brands-carousel";
import ExpertiseOverview from "@/components/expertise-overview";
import ProjectsSection from "@/components/projects-section";
import FeaturedPosts from "@/components/featured-posts";
import NewsletterSection from "@/components/newsletter-section";
import CTASection from "@/components/cta-section";
import ScrollToTop from "@/components/scroll-to-top";
import { useConsoleArt } from "@/hooks/useConsoleArt";

export default function Home() {
	const containerRef = useRef<HTMLDivElement>(null);
	useConsoleArt("home");

	return (
		<main ref={containerRef}>
			<HeroSection />
			<BrandsCarousel />
			<ExpertiseOverview />
			<FeaturedPosts />
			<NewsletterSection />
			<ProjectsSection />
			<CTASection />
			<ScrollToTop />
		</main>
	);
}
