import Link from "next/link";
import { motion } from "framer-motion";

const posts = [
	{
		title: "Implementing LLMs in Production: Best Practices",
		excerpt:
			"A comprehensive guide to deploying and scaling large language models in production environments.",
		date: "2024-01-15",
		readTime: "8 min read",
		slug: "implementing-llms-in-production",
		tags: ["LLM", "MLOps", "Production"],
	},
	{
		title: "Computer Vision for Real-time Analytics",
		excerpt:
			"How to build scalable computer vision systems for real-time data processing and analytics.",
		date: "2024-01-10",
		readTime: "6 min read",
		slug: "computer-vision-realtime-analytics",
		tags: ["Computer Vision", "Real-time", "Analytics"],
	},
	{
		title: "Optimizing Cloud Costs for AI Workloads",
		excerpt:
			"Strategies and best practices for managing and optimizing cloud costs in AI-intensive applications.",
		date: "2024-01-05",
		readTime: "7 min read",
		slug: "optimizing-cloud-costs-ai",
		tags: ["Cloud", "Cost Optimization", "AI"],
	},
];

export default function FeaturedPosts() {
	return (
		<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
			{posts.map((post, index) => (
				<motion.div
					key={post.slug}
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5, delay: index * 0.1 }}
					className="bg-secondary rounded-xl overflow-hidden"
				>
					<Link
						href={`/blog/${post.slug}`}
						className="block p-6 h-full hover:bg-white/5 transition-colors duration-300"
					>
						<div className="flex flex-col h-full">
							<div className="flex gap-3 mb-3">
								{post.tags.map((tag) => (
									<span key={tag} className="text-xs text-accent font-mono">
										{tag}
									</span>
								))}
							</div>
							<h3 className="text-xl text-white font-display mb-3">
								{post.title}
							</h3>
							<p className="text-gray-400 text-sm mb-4 flex-grow">
								{post.excerpt}
							</p>
							<div className="flex items-center justify-between text-sm text-gray-500">
								<span>{post.date}</span>
								<span>{post.readTime}</span>
							</div>
						</div>
					</Link>
				</motion.div>
			))}
		</div>
	);
}
