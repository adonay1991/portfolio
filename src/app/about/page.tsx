import { Metadata } from "next";
import { AboutClient } from "./about-client";

export const metadata: Metadata = {
	title: "About Me | Adonay Rodriguez",
	description: "From jQuery to multi-agent AI systems - my 18-year journey through code, failures, successes, and what I've learned about building systems that actually work in the real world.",
	openGraph: {
		title: "The Human Behind the Code | Adonay Rodriguez",
		description: "From jQuery to multi-agent AI systems - my 18-year journey through code, failures, successes, and what I've learned about building systems that actually work in the real world.",
		type: "profile",
	},
};

export default function AboutPage() {
	return <AboutClient />;
}