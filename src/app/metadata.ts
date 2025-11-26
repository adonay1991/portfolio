import type { Metadata } from "next";

export const metadata: Metadata = {
	metadataBase: new URL("https://adonayrodriguez.com"),
	robots: {
		index: false,
		follow: false,
		nocache: true,
		googleBot: {
			index: false,
			follow: false,
			noimageindex: true,
		},
	},
	title: "Adonay Rodriguez | AI & Software Engineering Leader",
	description:
		"18+ years of expertise in AI systems, multi-agent architectures, and advanced RAG implementations. Building intelligent systems at the intersection of AI and enterprise software.",
	keywords: [
		"AI Engineering",
		"Multi-agent Systems",
		"RAG Architecture",
		"Software Architecture",
		"Cloud Computing",
		"Enterprise AI",
		"System Design",
		"Technical Leadership",
		"Event-driven Architecture",
		"Distributed Systems",
	].join(", "),
	openGraph: {
		title: "Adonay Rodriguez | AI & Software Engineering Leader",
		description:
			"Building next-generation intelligent systems with multi-agent architectures and advanced RAG implementations.",
		type: "website",
		locale: "en_US",
		url: "https://adonayrodriguez.com",
		siteName: "Adonay Rodriguez",
		images: [
			{
				url: "/og-image.png",
				width: 1200,
				height: 630,
				alt: "Adonay Rodriguez - AI & Software Engineering Leader",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title: "Adonay Rodriguez | AI & Software Engineering Leader",
		description:
			"Building next-generation intelligent systems with multi-agent architectures and advanced RAG implementations.",
		images: ["/og-image.png"],
	},
};
