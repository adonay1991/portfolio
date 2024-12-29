import { motion } from "framer-motion";

interface SectionHeaderProps {
	badge: string;
	title: string;
}

export default function SectionHeader({ badge, title }: SectionHeaderProps) {
	return (
		<motion.div
			initial={{ opacity: 0, y: 20 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true }}
			transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
			className="flex flex-col items-start space-y-4 mb-16"
		>
			<span className="text-accent font-mono text-sm tracking-widest uppercase px-2 py-1 rounded-md bg-accent/10">
				{badge}
			</span>
			<h2 className="text-4xl md:text-5xl font-display text-white font-light">
				{title}
			</h2>
		</motion.div>
	);
}
