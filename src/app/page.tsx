"use client";

import { useRef } from "react";
import HeroSection from "@/components/hero-section";
import BrandsCarousel from "@/components/brands-carousel";
import ExpertiseOverview from "@/components/expertise-overview";
import ProjectsSection from "@/components/projects-section";
import FeaturedPosts from "@/components/featured-posts";
import CTASection from "@/components/cta-section";
import ScrollToTop from "@/components/scroll-to-top";

export default function Home() {
	const containerRef = useRef<HTMLDivElement>(null);

	return (
		<main ref={containerRef}>
			<HeroSection />
			<BrandsCarousel />
			<ExpertiseOverview />
			<ProjectsSection />
			<FeaturedPosts />
			<CTASection />
			<ScrollToTop />
		</main>
	);
}
