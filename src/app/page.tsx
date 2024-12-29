"use client";

import { useRef } from "react";
import HeroSection from "@/components/hero-section";
import ContentSection from "@/components/content-section";
import FeaturedPosts from "@/components/featured-posts";
import Testimonials from "@/components/testimonials";

export default function Home() {
	const containerRef = useRef<HTMLDivElement>(null);

	return (
		<main ref={containerRef}>
			<HeroSection />

			<ContentSection badge="Knowledge Sharing" title="Latest Insights">
				<FeaturedPosts />
			</ContentSection>

			<ContentSection
				badge="Impact Stories"
				title="Client Success Stories"
				gradientFrom="[#0A0A0A]/50"
				gradientTo="transparent"
			>
				<Testimonials />
			</ContentSection>
		</main>
	);
}
