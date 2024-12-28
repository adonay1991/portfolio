import type { Metadata } from "next";

export const metadata: Metadata = {
	metadataBase: new URL("https://petruarakiss.com"),
	title: "Petru Arakiss | AI & Software Engineering Leader",
	description:
		"Expert in AI systems, multi-agent architectures, and advanced RAG implementations with 18+ years of experience in software engineering and cloud computing.",
	keywords: [
		"AI Engineering",
		"Software Architecture",
		"Multi-agent Systems",
		"RAG Architecture",
		"Cloud Computing",
		"Enterprise Solutions",
		"AI Development",
		"System Design",
		"Technical Leadership",
		"Full Stack Development",
	].join(", "),
	openGraph: {
		title: "Petru Arakiss | AI & Software Engineering Leader",
		description:
			"Building next-generation intelligent systems at the intersection of AI, cloud computing, and enterprise architecture.",
		type: "website",
		locale: "en_US",
		url: "https://petruarakiss.com",
		siteName: "Petru Arakiss",
		images: [
			{
				url: "/og-image.png",
				width: 1200,
				height: 630,
				alt: "Petru Arakiss - AI & Software Engineering Leader",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title: "Petru Arakiss | AI & Software Engineering Leader",
		description:
			"Building next-generation intelligent systems at the intersection of AI, cloud computing, and enterprise architecture.",
		images: ["/og-image.png"],
	},
};
