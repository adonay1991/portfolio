import { Metadata } from "next";
import { BlogClientV2 } from "./blog-client-v2";

export const metadata: Metadata = {
	title: "AI Engineering Blog | Adonay Rodriguez",
	description: "Expert insights on AI systems, multi-agent architectures, and advanced RAG implementations. Learn about enterprise AI solutions and system design.",
	openGraph: {
		title: "AI Engineering Blog | Adonay Rodriguez",
		description: "Expert insights on AI systems, multi-agent architectures, and advanced RAG implementations. Learn about enterprise AI solutions and system design.",
	},
};

export default function BlogPage() {
	return <BlogClientV2 />;
}
