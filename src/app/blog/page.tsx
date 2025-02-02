import { Metadata } from "next";
import { BlogClient } from "./blog-client";

export const metadata: Metadata = {
	title: "AI Engineering Blog | Petru Arakiss",
	description: "Expert insights on AI systems, multi-agent architectures, and advanced RAG implementations. Learn about enterprise AI solutions and system design.",
	openGraph: {
		title: "AI Engineering Blog | Petru Arakiss",
		description: "Expert insights on AI systems, multi-agent architectures, and advanced RAG implementations. Learn about enterprise AI solutions and system design.",
	},
};

export default function BlogPage() {
	return <BlogClient />;
}
