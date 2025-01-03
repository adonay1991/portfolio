"use client";

import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { FormData } from "@/lib/schemas";
import { contactFormSchema } from "@/lib/schemas";
import ContentSection from "@/components/content-section";
import {
	Form,
	FormControl,
	FormDescription,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";

const MINIMUM_PROJECT_BUDGET = 15000;
const MINIMUM_PROJECT_DURATION = 3;

export default function ContactPage() {
	const form = useForm<FormData>({
		resolver: zodResolver(contactFormSchema),
		defaultValues: {
			projectType: "consulting",
			timelineUrgency: "standard",
			preferredSchedule: "business-hours",
			hasDecisionAuthority: false,
			acceptsPrepayment: false,
			acceptsNDA: false,
		},
	});

	async function onSubmit(data: FormData) {
		// TODO: Implement form submission
		console.log(data);
	}

	return (
		<ContentSection
			badge="CONTACT"
			title="Let's Build Something Great Together"
		>
			<div className="max-w-4xl mx-auto">
				{/* Hero Section */}
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5 }}
					className="text-center mb-12"
				>
					<p className="text-gray-400 text-lg">
						Tell me about your project and let's start building your AI solution
					</p>
				</motion.div>

				{/* Main Form */}
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5, delay: 0.1 }}
					className="bg-white/5 border border-accent/20 rounded-2xl p-8"
				>
					<Form {...form}>
						<form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
							{/* Project Type Selection */}
							<div className="space-y-4">
								<FormField
									control={form.control}
									name="projectType"
									render={({ field }) => (
										<FormItem>
											<FormLabel>
												What type of project are you looking for?
											</FormLabel>
											<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
												{[
													{
														value: "consulting",
														label: "AI Consulting",
														description: "Strategic guidance and expertise",
														minBudget: "Starting at 15K€",
													},
													{
														value: "development",
														label: "Development",
														description: "Custom AI solution implementation",
														minBudget: "Projects from 20K€",
													},
													{
														value: "training",
														label: "Training",
														description: "Team upskilling and workshops",
														minBudget: "From 5K€ per session",
													},
													{
														value: "other",
														label: "Other",
														description: "Let's discuss your unique needs",
														minBudget: "Custom pricing",
													},
												].map((type) => (
													<button
														key={type.value}
														type="button"
														onClick={() => field.onChange(type.value)}
														className={`p-4 rounded-xl border ${
															field.value === type.value
																? "border-accent bg-accent/10 text-accent"
																: "border-gray-700 hover:border-accent/50 text-gray-300"
														} text-left transition-all duration-300`}
													>
														<div className="font-medium">{type.label}</div>
														<div className="text-sm text-gray-400 mt-1">
															{type.description}
														</div>
														<div className="text-sm text-accent/75 mt-2 font-light">
															{type.minBudget}
														</div>
													</button>
												))}
											</div>
											<FormMessage />
										</FormItem>
									)}
								/>
							</div>

							{/* Consulting Specific Details */}
							{form.watch("projectType") === "consulting" && (
								<motion.div
									initial={{ opacity: 0, height: 0 }}
									animate={{ opacity: 1, height: "auto" }}
									exit={{ opacity: 0, height: 0 }}
									transition={{ duration: 0.3 }}
									className="space-y-6"
								>
									<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
										<FormField
											control={form.control}
											name="consultingType"
											render={({ field }) => (
												<FormItem>
													<FormLabel>Type of Consulting</FormLabel>
													<Select
														onValueChange={field.onChange}
														defaultValue={field.value}
													>
														<FormControl>
															<SelectTrigger className="w-full bg-white/5 border-accent/20 text-white">
																<SelectValue placeholder="Select consulting type" />
															</SelectTrigger>
														</FormControl>
														<SelectContent>
															<SelectItem value="one-time">
																One-time Session (250-350€/hour)
															</SelectItem>
															<SelectItem value="retainer">
																Monthly Retainer (from 6,000€/month)
															</SelectItem>
															<SelectItem value="workshop">
																Workshop/Training (3,500€/day)
															</SelectItem>
															<SelectItem value="audit">
																Technical Audit (from 12,000€)
															</SelectItem>
														</SelectContent>
													</Select>
													<FormMessage />
												</FormItem>
											)}
										/>

										{form.watch("consultingType") === "one-time" && (
											<FormField
												control={form.control}
												name="hoursNeeded"
												render={({ field }) => (
													<FormItem>
														<FormLabel>Hours Needed</FormLabel>
														<Select
															onValueChange={field.onChange}
															defaultValue={field.value}
														>
															<FormControl>
																<SelectTrigger className="w-full bg-white/5 border-accent/20 text-white">
																	<SelectValue placeholder="Select hours package" />
																</SelectTrigger>
															</FormControl>
															<SelectContent>
																<SelectItem value="10">
																	10 hours (minimum)
																</SelectItem>
																<SelectItem value="20">20 hours</SelectItem>
																<SelectItem value="40">40 hours</SelectItem>
																<SelectItem value="custom">
																	Custom package
																</SelectItem>
															</SelectContent>
														</Select>
														<FormDescription>
															Minimum purchase: 10 hours
														</FormDescription>
														<FormMessage />
													</FormItem>
												)}
											/>
										)}
									</div>

									{form.watch("consultingType") === "retainer" && (
										<div className="rounded-lg bg-accent/5 border border-accent/10 p-4">
											<h4 className="text-accent font-medium mb-2">
												Retainer Benefits
											</h4>
											<ul className="text-sm text-gray-400 space-y-2">
												<li>• Priority access and faster response times</li>
												<li>• Reserved weekly availability</li>
												<li>• Monthly strategy sessions</li>
												<li>• Discounted rates on additional services</li>
											</ul>
										</div>
									)}
								</motion.div>
							)}

							{/* Project Details */}
							<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
								<FormField
									control={form.control}
									name="budget"
									render={({ field }) => (
										<FormItem>
											<FormLabel>Project Budget (€)</FormLabel>
											<FormControl>
												<input
													type="number"
													placeholder={`Min. ${MINIMUM_PROJECT_BUDGET.toLocaleString()}€`}
													className="w-full px-4 py-3 bg-white/5 border border-accent/20 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:border-accent/40 focus:ring-1 focus:ring-accent/40"
													{...field}
												/>
											</FormControl>
											<FormDescription>
												Minimum budget:{" "}
												{MINIMUM_PROJECT_BUDGET.toLocaleString()}€
											</FormDescription>
											<FormMessage />
										</FormItem>
									)}
								/>

								<FormField
									control={form.control}
									name="duration"
									render={({ field }) => (
										<FormItem>
											<FormLabel>Project Duration (months)</FormLabel>
											<FormControl>
												<input
													type="number"
													placeholder={`Min. ${MINIMUM_PROJECT_DURATION} months`}
													className="w-full px-4 py-3 bg-white/5 border border-accent/20 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:border-accent/40 focus:ring-1 focus:ring-accent/40"
													{...field}
												/>
											</FormControl>
											<FormDescription>
												Minimum duration: {MINIMUM_PROJECT_DURATION} months
											</FormDescription>
											<FormMessage />
										</FormItem>
									)}
								/>
							</div>

							{/* Timeline and Schedule */}
							<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
								<FormField
									control={form.control}
									name="timelineUrgency"
									render={({ field }) => (
										<FormItem>
											<FormLabel>Timeline Urgency</FormLabel>
											<Select
												onValueChange={field.onChange}
												defaultValue={field.value}
											>
												<FormControl>
													<SelectTrigger className="w-full bg-white/5 border-accent/20 text-white">
														<SelectValue placeholder="Select timeline urgency" />
													</SelectTrigger>
												</FormControl>
												<SelectContent>
													<SelectItem value="standard">
														Standard Timeline
													</SelectItem>
													<SelectItem value="urgent">
														Urgent (Premium Rates Apply)
													</SelectItem>
													<SelectItem value="flexible">
														Flexible Timeline
													</SelectItem>
												</SelectContent>
											</Select>
											<FormMessage />
										</FormItem>
									)}
								/>

								<FormField
									control={form.control}
									name="preferredSchedule"
									render={({ field }) => (
										<FormItem>
											<FormLabel>Preferred Schedule</FormLabel>
											<Select
												onValueChange={field.onChange}
												defaultValue={field.value}
											>
												<FormControl>
													<SelectTrigger className="w-full bg-white/5 border-accent/20 text-white">
														<SelectValue placeholder="Select preferred schedule" />
													</SelectTrigger>
												</FormControl>
												<SelectContent>
													<SelectItem value="business-hours">
														Business Hours (10:00-18:00 CET)
													</SelectItem>
													<SelectItem value="flexible">
														Flexible Hours
													</SelectItem>
													<SelectItem value="specific">
														Specific Time Zone Requirements
													</SelectItem>
												</SelectContent>
											</Select>
											<FormMessage />
										</FormItem>
									)}
								/>
							</div>

							{/* Project Description */}
							<FormField
								control={form.control}
								name="description"
								render={({ field }) => (
									<FormItem>
										<FormLabel>Tell me about your project</FormLabel>
										<FormControl>
											<textarea
												placeholder="Describe your project, goals, technical requirements, and any specific constraints..."
												className="w-full px-4 py-3 bg-white/5 border border-accent/20 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:border-accent/40 focus:ring-1 focus:ring-accent/40"
												rows={4}
												{...field}
											/>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>

							{/* Contact Information */}
							<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
								<FormField
									control={form.control}
									name="name"
									render={({ field }) => (
										<FormItem>
											<FormLabel>Your Name</FormLabel>
											<FormControl>
												<input
													placeholder="John Doe"
													className="w-full px-4 py-3 bg-white/5 border border-accent/20 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:border-accent/40 focus:ring-1 focus:ring-accent/40"
													{...field}
												/>
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>

								<FormField
									control={form.control}
									name="email"
									render={({ field }) => (
										<FormItem>
											<FormLabel>Email Address</FormLabel>
											<FormControl>
												<input
													type="email"
													placeholder="john@company.com"
													className="w-full px-4 py-3 bg-white/5 border border-accent/20 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:border-accent/40 focus:ring-1 focus:ring-accent/40"
													{...field}
												/>
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>
							</div>

							<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
								<FormField
									control={form.control}
									name="company"
									render={({ field }) => (
										<FormItem>
											<FormLabel>Company Name</FormLabel>
											<FormControl>
												<input
													placeholder="Company Ltd."
													className="w-full px-4 py-3 bg-white/5 border border-accent/20 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:border-accent/40 focus:ring-1 focus:ring-accent/40"
													{...field}
												/>
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>

								<FormField
									control={form.control}
									name="role"
									render={({ field }) => (
										<FormItem>
											<FormLabel>Your Role</FormLabel>
											<FormControl>
												<input
													placeholder="CTO, Project Manager, etc."
													className="w-full px-4 py-3 bg-white/5 border border-accent/20 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:border-accent/40 focus:ring-1 focus:ring-accent/40"
													{...field}
												/>
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>
							</div>

							{/* Additional Requirements */}
							<div className="space-y-4">
								<FormField
									control={form.control}
									name="hasDecisionAuthority"
									render={({ field }) => (
										<FormItem className="flex items-center space-x-3">
											<FormControl>
												<Checkbox
													checked={field.value}
													onCheckedChange={field.onChange}
													className="border-accent/20 data-[state=checked]:bg-accent data-[state=checked]:border-accent"
												/>
											</FormControl>
											<FormLabel className="text-white text-sm leading-none">
												I have budget decision authority or direct access to
												decision makers
											</FormLabel>
											<FormMessage />
										</FormItem>
									)}
								/>

								<FormField
									control={form.control}
									name="acceptsPrepayment"
									render={({ field }) => (
										<FormItem className="flex items-center space-x-3">
											<FormControl>
												<Checkbox
													checked={field.value}
													onCheckedChange={field.onChange}
													className="border-accent/20 data-[state=checked]:bg-accent data-[state=checked]:border-accent"
												/>
											</FormControl>
											<FormLabel className="text-white text-sm leading-none">
												I understand and accept that all work requires
												prepayment
											</FormLabel>
											<FormMessage />
										</FormItem>
									)}
								/>

								<FormField
									control={form.control}
									name="acceptsNDA"
									render={({ field }) => (
										<FormItem className="flex items-start space-x-3">
											<FormControl>
												<Checkbox
													checked={field.value}
													onCheckedChange={field.onChange}
													className="border-accent/20 data-[state=checked]:bg-accent data-[state=checked]:border-accent mt-1"
												/>
											</FormControl>
											<FormLabel className="text-white text-sm leading-normal">
												I understand and agree that all communications,
												including but not limited to project details, technical
												specifications, and business information shared during
												our interaction, will be kept strictly confidential by
												both parties. No information will be disclosed to third
												parties without mutual written consent.
											</FormLabel>
											<FormMessage />
										</FormItem>
									)}
								/>
							</div>

							{/* Submit Button */}
							<div className="flex justify-end">
								<motion.button
									whileHover={{ scale: 1.02 }}
									whileTap={{ scale: 0.98 }}
									type="submit"
									disabled={!form.formState.isValid}
									className="px-8 py-4 bg-accent text-black font-medium rounded-lg hover:bg-accent/90 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
								>
									Send Message
								</motion.button>
							</div>
						</form>
					</Form>
				</motion.div>

				{/* What Happens Next */}
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5, delay: 0.2 }}
					className="mt-16"
				>
					<h3 className="text-white font-medium text-lg mb-8 text-center">
						What Happens Next
					</h3>
					<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
						<div className="bg-white/5 border border-accent/20 rounded-xl p-6">
							<div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
								<span className="text-accent text-xl">1</span>
							</div>
							<h4 className="text-white font-medium mb-2">Initial Response</h4>
							<p className="text-sm text-gray-400">
								You'll hear back from me within 24-48 hours to schedule our
								first discussion
							</p>
						</div>
						<div className="bg-white/5 border border-accent/20 rounded-xl p-6">
							<div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
								<span className="text-accent text-xl">2</span>
							</div>
							<h4 className="text-white font-medium mb-2">Discovery Call</h4>
							<p className="text-sm text-gray-400">
								We'll discuss your project in detail and define clear next steps
							</p>
						</div>
						<div className="bg-white/5 border border-accent/20 rounded-xl p-6">
							<div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
								<span className="text-accent text-xl">3</span>
							</div>
							<h4 className="text-white font-medium mb-2">Project Kickoff</h4>
							<p className="text-sm text-gray-400">
								After agreement, we'll start with a structured onboarding
								process
							</p>
						</div>
					</div>
				</motion.div>

				{/* FAQ Section - Simplified */}
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5, delay: 0.3 }}
					className="mt-16"
				>
					<h3 className="text-white font-medium text-lg mb-6 text-center">
						Common Questions
					</h3>
					<Accordion type="single" collapsible className="w-full">
						<AccordionItem value="item-1" className="border-accent/20">
							<AccordionTrigger className="text-white hover:text-accent">
								What's your availability like?
							</AccordionTrigger>
							<AccordionContent className="text-gray-400">
								I maintain a limited client roster to ensure dedicated attention
								for each project. Current lead time for new projects is
								typically 2-3 weeks.
							</AccordionContent>
						</AccordionItem>

						<AccordionItem value="item-2" className="border-accent/20">
							<AccordionTrigger className="text-white hover:text-accent">
								How does the payment structure work?
							</AccordionTrigger>
							<AccordionContent className="text-gray-400">
								All work is prepaid to ensure mutual commitment. For larger
								projects, we use milestone-based payments: 50% upfront, 25% at
								midpoint, and 25% before final delivery.
							</AccordionContent>
						</AccordionItem>

						<AccordionItem value="item-3" className="border-accent/20">
							<AccordionTrigger className="text-white hover:text-accent">
								Do you sign NDAs?
							</AccordionTrigger>
							<AccordionContent className="text-gray-400">
								Yes, all client communications and project details are kept
								strictly confidential by default, and I'm happy to sign your
								company's NDA if required.
							</AccordionContent>
						</AccordionItem>
					</Accordion>
				</motion.div>

				{/* Connect Section */}
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5, delay: 0.4 }}
					className="mt-16 text-center"
				>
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
				</motion.div>
			</div>
		</ContentSection>
	);
}
