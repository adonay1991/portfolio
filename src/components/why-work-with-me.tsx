import { Rocket, Shield, BarChart, Gauge } from "lucide-react";

const benefits = [
	{
		title: "Rapid Time-to-Value",
		description:
			"Get your AI system to production in weeks, not months. Using battle-tested frameworks and architectures to accelerate development.",
		icon: Gauge,
	},
	{
		title: "Risk-Free Engagement",
		description:
			"Clear milestones and deliverables from day one. Start with a proof-of-concept to validate the approach before full implementation.",
		icon: Shield,
	},
	{
		title: "Measurable Impact",
		description:
			"Focus on metrics that matter to your business. From cost reduction to process automation, every project delivers quantifiable results.",
		icon: BarChart,
	},
	{
		title: "Production-Ready",
		description:
			"Enterprise-grade solutions built for reliability and scale. Your system will be ready for real-world deployment from day one.",
		icon: Rocket,
	},
];

export default function WhyWorkWithMe() {
	return (
		<section className="py-24 bg-background">
			<div className="container">
				<div className="max-w-3xl">
					<h2 className="font-display text-4xl lg:text-5xl font-light tracking-tight text-white mb-6">
						Why Work <span className="text-accent">Together?</span>
					</h2>
					<p className="text-lg text-gray-400 font-light leading-relaxed">
						Get your AI initiatives to production faster with proven expertise
						and frameworks. Clear deliverables, measurable results, and no
						long-term commitments.
					</p>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
					{benefits.map((benefit) => (
						<div
							key={benefit.title}
							className="p-6 rounded-lg bg-card hover:bg-card/80 transition-colors"
						>
							<benefit.icon className="w-8 h-8 text-accent mb-4" />
							<h3 className="text-xl font-medium text-white mb-2">
								{benefit.title}
							</h3>
							<p className="text-gray-400 text-sm leading-relaxed">
								{benefit.description}
							</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
