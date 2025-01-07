"use client";

import { motion } from "framer-motion";
import { useSiteContent } from "@/hooks/useSiteContent";

export default function ExpertiseOverview() {
	const {
		home: { expertise },
	} = useSiteContent();

	return (
		<section className="py-24 bg-[#0A0A0A]">
			<div className="container">
				<div className="max-w-4xl">
					<h2 className="text-3xl lg:text-4xl font-display font-light tracking-tight text-white mb-8">
						{expertise.title}
					</h2>
					<p className="text-gray-400 mb-16 text-lg">
						{expertise.mainDescription}
					</p>
				</div>

				<div className="grid sm:grid-cols-2 gap-12">
					{expertise.areas.map((area) => (
						<div key={area.title} className="relative group">
							<div className="absolute -inset-1 bg-gradient-to-r from-accent/20 to-transparent rounded-lg blur opacity-0 group-hover:opacity-100 transition duration-500" />
							<div className="relative">
								<h3 className="text-xl font-display font-light text-white mb-4 flex items-center gap-3">
									<span className="text-accent">#{area.number}</span>
									{area.title}
								</h3>
								<p className="text-gray-400 pl-8 border-l border-accent/20 group-hover:border-accent/40 transition-colors duration-300">
									{area.description}
								</p>
							</div>
						</div>
					))}
				</div>

				<div className="max-w-3xl mt-16">
					<p className="text-gray-400 text-lg">{expertise.conclusion}</p>
				</div>
			</div>
		</section>
	);
}
