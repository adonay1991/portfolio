import { motion } from "framer-motion";
import { useSiteContent } from "@/hooks/useSiteContent";

export default function SolutionsSection() {
	const { solutions } = useSiteContent();
	const leftColumnAreas = solutions.areas.slice(0, 2);
	const rightColumnAreas = solutions.areas.slice(2);

	return (
		<section className="py-24 bg-[#0A0A0A]">
			<div className="container">
				<motion.div
					initial="initial"
					whileInView="animate"
					viewport={{ once: true, margin: "-50px" }}
					className="space-y-16"
				>
					<div className="max-w-3xl">
						<h2 className="text-3xl lg:text-4xl font-display font-light tracking-tight text-white mb-8">
							{solutions.title.split(" ").map((word, index) => (
								<span key={index} className={index === 2 ? "text-accent" : ""}>
									{word}{" "}
								</span>
							))}
						</h2>
						<p className="text-gray-400 text-lg mb-8">
							{solutions.introduction}
						</p>
					</div>

					<div className="grid lg:grid-cols-2 gap-16">
						<div className="space-y-12">
							{leftColumnAreas.map((area, index) => (
								<div key={index}>
									<h3 className="text-xl font-display text-white mb-4">
										{area.title}
									</h3>
									<ul className="space-y-4 text-gray-400">
										{area.items.map((item, itemIndex) => (
											<li key={itemIndex} className="flex gap-3">
												<span className="text-accent">→</span>
												{item}
											</li>
										))}
									</ul>
								</div>
							))}
						</div>

						<div className="space-y-12">
							{rightColumnAreas.map((area, index) => (
								<div key={index}>
									<h3 className="text-xl font-display text-white mb-4">
										{area.title}
									</h3>
									<ul className="space-y-4 text-gray-400">
										{area.items.map((item, itemIndex) => (
											<li key={itemIndex} className="flex gap-3">
												<span className="text-accent">→</span>
												{item}
											</li>
										))}
									</ul>
								</div>
							))}
						</div>
					</div>

					<div className="max-w-3xl pt-8">
						<p className="text-gray-400">{solutions.conclusion}</p>
					</div>
				</motion.div>
			</div>
		</section>
	);
}
