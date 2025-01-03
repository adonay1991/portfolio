"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import ContentSection from "@/components/content-section";

const MINIMUM_PROJECT_BUDGET = 15000;
const MINIMUM_PROJECT_DURATION = 3;

type ProjectType = "consulting" | "development" | "training" | "other";

export default function ContactPage() {
	const [projectType, setProjectType] = useState<ProjectType>("consulting");
	const [budget, setBudget] = useState<string>("");
	const [duration, setDuration] = useState<string>("");
	const [description, setDescription] = useState<string>("");
	const [email, setEmail] = useState<string>("");
	const [name, setName] = useState<string>("");
	const [company, setCompany] = useState<string>("");

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		// TODO: Implement form submission
		console.log({
			projectType,
			budget,
			duration,
			description,
			email,
			name,
			company,
		});
	};

	return (
		<ContentSection
			badge="CONTACT"
			title="Let's Build Something Great Together"
		>
			<div className="max-w-4xl mx-auto mt-12">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5 }}
					className="bg-white/5 border border-accent/20 rounded-2xl p-8"
				>
					<form onSubmit={handleSubmit} className="space-y-8">
						{/* Project Type Selection */}
						<div className="space-y-4">
							<label
								htmlFor="project-type"
								className="block text-white font-medium"
							>
								What type of project are you looking for?
							</label>
							<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
								{[
									{
										value: "consulting",
										label: "AI Consulting",
										description: "Strategic guidance and expertise",
									},
									{
										value: "development",
										label: "Development",
										description: "Custom AI solution implementation",
									},
									{
										value: "training",
										label: "Training",
										description: "Team upskilling and workshops",
									},
									{
										value: "other",
										label: "Other",
										description: "Let's discuss your unique needs",
									},
								].map((type) => (
									<button
										key={type.value}
										type="button"
										id={type.value === projectType ? "project-type" : undefined}
										onClick={() => setProjectType(type.value as ProjectType)}
										className={`p-4 rounded-xl border ${
											projectType === type.value
												? "border-accent bg-accent/10 text-accent"
												: "border-gray-700 hover:border-accent/50 text-gray-300"
										} text-left transition-all duration-300`}
									>
										<div className="font-medium">{type.label}</div>
										<div className="text-sm text-gray-400 mt-1">
											{type.description}
										</div>
									</button>
								))}
							</div>
						</div>

						{/* Project Details */}
						<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
							<div className="space-y-2">
								<label
									htmlFor="budget"
									className="block text-white font-medium"
								>
									Project Budget (€)
								</label>
								<input
									id="budget"
									type="number"
									value={budget}
									onChange={(e) => setBudget(e.target.value)}
									placeholder={`Min. ${MINIMUM_PROJECT_BUDGET.toLocaleString()}€`}
									className="w-full px-4 py-3 bg-white/5 border border-accent/20 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:border-accent/40 focus:ring-1 focus:ring-accent/40"
								/>
								<p className="text-sm text-gray-400">
									Minimum budget: {MINIMUM_PROJECT_BUDGET.toLocaleString()}€
								</p>
							</div>

							<div className="space-y-2">
								<label
									htmlFor="duration"
									className="block text-white font-medium"
								>
									Project Duration (months)
								</label>
								<input
									id="duration"
									type="number"
									value={duration}
									onChange={(e) => setDuration(e.target.value)}
									placeholder={`Min. ${MINIMUM_PROJECT_DURATION} months`}
									className="w-full px-4 py-3 bg-white/5 border border-accent/20 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:border-accent/40 focus:ring-1 focus:ring-accent/40"
								/>
								<p className="text-sm text-gray-400">
									Minimum duration: {MINIMUM_PROJECT_DURATION} months
								</p>
							</div>
						</div>

						{/* Project Description */}
						<div className="space-y-2">
							<label
								htmlFor="description"
								className="block text-white font-medium"
							>
								Tell me about your project
							</label>
							<textarea
								id="description"
								value={description}
								onChange={(e) => setDescription(e.target.value)}
								placeholder="Describe your project, goals, and any specific requirements..."
								rows={4}
								className="w-full px-4 py-3 bg-white/5 border border-accent/20 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:border-accent/40 focus:ring-1 focus:ring-accent/40"
							/>
						</div>

						{/* Contact Information */}
						<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
							<div className="space-y-2">
								<label htmlFor="name" className="block text-white font-medium">
									Your Name
								</label>
								<input
									id="name"
									type="text"
									value={name}
									onChange={(e) => setName(e.target.value)}
									placeholder="John Doe"
									className="w-full px-4 py-3 bg-white/5 border border-accent/20 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:border-accent/40 focus:ring-1 focus:ring-accent/40"
								/>
							</div>

							<div className="space-y-2">
								<label htmlFor="email" className="block text-white font-medium">
									Email Address
								</label>
								<input
									id="email"
									type="email"
									value={email}
									onChange={(e) => setEmail(e.target.value)}
									placeholder="john@company.com"
									className="w-full px-4 py-3 bg-white/5 border border-accent/20 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:border-accent/40 focus:ring-1 focus:ring-accent/40"
								/>
							</div>

							<div className="space-y-2">
								<label
									htmlFor="company"
									className="block text-white font-medium"
								>
									Company Name
								</label>
								<input
									id="company"
									type="text"
									value={company}
									onChange={(e) => setCompany(e.target.value)}
									placeholder="Company Ltd."
									className="w-full px-4 py-3 bg-white/5 border border-accent/20 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:border-accent/40 focus:ring-1 focus:ring-accent/40"
								/>
							</div>
						</div>

						{/* Submit Button */}
						<div className="flex justify-end">
							<motion.button
								whileHover={{ scale: 1.02 }}
								whileTap={{ scale: 0.98 }}
								type="submit"
								className="px-8 py-4 bg-accent text-black font-medium rounded-lg hover:bg-accent/90 transition-colors duration-300"
							>
								Send Message
							</motion.button>
						</div>
					</form>
				</motion.div>

				{/* Additional Contact Information */}
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5, delay: 0.2 }}
					className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8"
				>
					<div className="text-center">
						<h3 className="text-white font-medium mb-2">Response Time</h3>
						<p className="text-gray-400">Usually within 24-48 hours</p>
					</div>
					<div className="text-center">
						<h3 className="text-white font-medium mb-2">Connect</h3>
						<div className="flex justify-center gap-4">
							<a
								href="https://linkedin.com"
								target="_blank"
								rel="noopener noreferrer"
								className="text-gray-400 hover:text-accent transition-colors duration-300"
							>
								LinkedIn
							</a>
							<a
								href="https://twitter.com"
								target="_blank"
								rel="noopener noreferrer"
								className="text-gray-400 hover:text-accent transition-colors duration-300"
							>
								Twitter
							</a>
						</div>
					</div>
				</motion.div>
			</div>
		</ContentSection>
	);
}
