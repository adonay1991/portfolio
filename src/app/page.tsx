"use client";

import { useRef } from "react";
import HeroSection from "@/components/hero-section";
import BrandsCarousel from "@/components/brands-carousel";
import MainContent from "@/components/main-content";
import FeaturedPosts from "@/components/featured-posts";
import ProjectsSection from "@/components/projects-section";
import CTASection from "@/components/cta-section";
import ScrollToTop from "@/components/scroll-to-top";

export default function Home() {
	const containerRef = useRef<HTMLDivElement>(null);

	return (
		<main ref={containerRef}>
			<HeroSection />

			{/* Brands Section */}
			<BrandsCarousel />

			{/* SEO Content */}
			<MainContent />

			{/* Blog Section */}
			<section className="bg-[#0A0A0A] py-32 relative">
				<div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0A0A0A]/50" />
				<div className="container relative">
					<div className="flex flex-col items-start space-y-4 mb-16">
						<span className="text-accent font-mono text-sm tracking-widest uppercase px-2 py-1 rounded-md bg-accent/10">
							Knowledge Sharing
						</span>
						<h2 className="text-4xl md:text-5xl font-display text-white font-light">
							Latest Insights
						</h2>
					</div>
					<FeaturedPosts />
				</div>
			</section>

			{/* Projects Section */}
			<ProjectsSection />

			{/* CTA Section */}
			<CTASection />

			{/* Scroll to Top Button */}
			<ScrollToTop />
		</main>
	);
}
