"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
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
import {
	Tooltip,
	TooltipContent,
	TooltipProvider,
	TooltipTrigger,
} from "@/components/ui/tooltip";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import {
	CheckCircle2,
	HelpCircle,
	AlertCircle,
	Shield,
	Building2,
	Award,
	Lock,
} from "lucide-react";

const MINIMUM_PROJECT_BUDGET = 15000;
const MINIMUM_PROJECT_DURATION = 3;

const formSections = [
	{
		id: "service",
		title: "Service Type",
		description: "Choose your service and specific requirements",
		tooltip: "Select the type of service that best fits your needs",
	},
	{
		id: "scope",
		title: "Project Scope",
		description: "Define your project parameters",
		tooltip: "Specify budget, timeline, and project details",
	},
	{
		id: "contact",
		title: "Contact Info",
		description: "Tell us about yourself",
		tooltip: "Provide your contact information",
	},
	{
		id: "review",
		title: "Review & Terms",
		description: "Review and confirm",
		tooltip: "Review your choices and accept terms",
	},
] as const;

type FormSection = (typeof formSections)[number]["id"];

const stepValidationMessages = {
	service: "Please select a service type and fill in the specific requirements",
	scope: "Please provide project budget, duration, and description",
	contact: "Please fill in all contact information fields",
	review: "Please accept all terms to proceed",
} as const;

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
		mode: "onChange",
	});

	const [currentStep, setCurrentStep] = React.useState<FormSection>("service");
	const formWatch = form.watch;

	// Modificamos la lógica para mostrar extras solo en el último paso
	const showExtras = currentStep === "review";

	const canProceed = React.useMemo(() => {
		switch (currentStep) {
			case "service":
				return (
					formWatch("projectType") !== undefined &&
					(formWatch("projectType") !== "consulting" ||
						(formWatch("consultingType") !== undefined &&
							(formWatch("consultingType") !== "one-time" ||
								formWatch("hoursNeeded") !== undefined)))
				);
			case "scope":
				return (
					formWatch("budget") >= MINIMUM_PROJECT_BUDGET &&
					formWatch("duration") >= MINIMUM_PROJECT_DURATION &&
					formWatch("description")?.length >= 100 &&
					formWatch("timelineUrgency") !== undefined &&
					formWatch("preferredSchedule") !== undefined
				);
			case "contact":
				return (
					formWatch("name")?.length >= 2 &&
					formWatch("email")?.length >= 5 &&
					formWatch("company")?.length >= 2 &&
					formWatch("role")?.length >= 2
				);
			case "review":
				return (
					formWatch("hasDecisionAuthority") &&
					formWatch("acceptsPrepayment") &&
					formWatch("acceptsNDA")
				);
			default:
				return false;
		}
	}, [currentStep, formWatch]);

	const currentStepIndex = formSections.findIndex((s) => s.id === currentStep);

	const handleNext = () => {
		if (currentStepIndex < formSections.length - 1) {
			setCurrentStep(formSections[currentStepIndex + 1].id);
		}
	};

	const handleBack = () => {
		if (currentStepIndex > 0) {
			setCurrentStep(formSections[currentStepIndex - 1].id);
		}
	};

	async function onSubmit(data: FormData) {
		// TODO: Implement form submission
		console.log(data);
	}

	const renderStepContent = () => {
		switch (currentStep) {
			case "service":
				return (
					<div className="space-y-8">
						{/* Trust Indicators */}
						<motion.div
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8"
						>
							<div className="flex flex-col items-center text-center p-4 rounded-lg bg-white/5 border border-accent/10">
								<Shield className="w-6 h-6 text-accent mb-2" />
								<span className="text-sm text-gray-400">
									Client Confidentiality
								</span>
							</div>
							<div className="flex flex-col items-center text-center p-4 rounded-lg bg-white/5 border border-accent/10">
								<Building2 className="w-6 h-6 text-accent mb-2" />
								<span className="text-sm text-gray-400">
									AI Solutions Expert
								</span>
							</div>
							<div className="flex flex-col items-center text-center p-4 rounded-lg bg-white/5 border border-accent/10">
								<Award className="w-6 h-6 text-accent mb-2" />
								<span className="text-sm text-gray-400">
									Proven Track Record
								</span>
							</div>
							<div className="flex flex-col items-center text-center p-4 rounded-lg bg-white/5 border border-accent/10">
								<Lock className="w-6 h-6 text-accent mb-2" />
								<span className="text-sm text-gray-400">Secure Process</span>
							</div>
						</motion.div>

						{/* Subtle NDA Message */}
						<motion.div
							initial={{ opacity: 0, y: 10 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.2 }}
							className="text-sm text-gray-400 text-center mb-8 px-4"
						>
							<p>
								Due to the confidential nature of my work and strict NDAs, I
								can't showcase specific client projects. I specialize in
								developing cutting-edge AI solutions and maintain the highest
								standards of professional discretion in all collaborations.
							</p>
						</motion.div>

						<FormField
							control={form.control}
							name="projectType"
							render={({ field }) => (
								<FormItem>
									<FormLabel className="text-base sm:text-lg font-medium">
										What type of project are you looking for?
									</FormLabel>
									<div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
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
											<motion.button
												key={type.value}
												type="button"
												onClick={() => {
													field.onChange(type.value);
													if (canProceed) handleNext();
												}}
												whileHover={{ scale: 1.02 }}
												whileTap={{ scale: 0.98 }}
												className={cn(
													"p-4 rounded-xl border text-left transition-all duration-300",
													field.value === type.value
														? "border-accent bg-accent/10 text-accent shadow-lg shadow-accent/10"
														: "border-gray-700 hover:border-accent/50 text-gray-300",
												)}
											>
												<div className="font-medium">{type.label}</div>
												<div className="text-sm text-gray-400 mt-1">
													{type.description}
												</div>
												<div className="text-sm text-accent/75 mt-2 font-light">
													{type.minBudget}
												</div>
											</motion.button>
										))}
									</div>
									<FormMessage />
								</FormItem>
							)}
						/>
					</div>
				);
			case "scope":
				return (
					<div className="space-y-6">
						{form.watch("projectType") === "consulting" && (
							<motion.div
								initial={{ opacity: 0, height: 0 }}
								animate={{ opacity: 1, height: "auto" }}
								exit={{ opacity: 0, height: 0 }}
								transition={{ duration: 0.3 }}
								className="space-y-6"
							>
								<div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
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

						<div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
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
											Minimum budget: {MINIMUM_PROJECT_BUDGET.toLocaleString()}€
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

						<div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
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
												<SelectItem value="flexible">Flexible Hours</SelectItem>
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

						<FormField
							control={form.control}
							name="description"
							render={({ field }) => (
								<FormItem>
									<FormLabel className="text-base sm:text-lg font-medium">
										Tell me about your project
									</FormLabel>
									<FormControl>
										<textarea
											placeholder="Describe your project, goals, technical requirements, and any specific constraints..."
											className={cn(
												"w-full px-4 py-3 bg-white/5 border rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-1 transition-all duration-200",
												field.value?.length >= 100
													? "border-accent/40 focus:border-accent focus:ring-accent/40"
													: "border-accent/20 focus:border-accent/40 focus:ring-accent/20",
											)}
											rows={4}
											{...field}
										/>
									</FormControl>
									<FormDescription className="flex justify-between">
										<span>Minimum 100 characters</span>
										<span
											className={cn(
												"transition-colors",
												field.value?.length >= 100
													? "text-accent"
													: "text-gray-400",
											)}
										>
											{field.value?.length || 0}/1000
										</span>
									</FormDescription>
									<FormMessage />
								</FormItem>
							)}
						/>
					</div>
				);
			case "contact":
				return (
					<div className="space-y-6">
						<div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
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

						<div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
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
					</div>
				);
			case "review":
				return (
					<div className="space-y-6">
						<div className="rounded-lg bg-accent/5 border border-accent/10 p-6 mb-6">
							<h4 className="text-accent font-medium mb-4">Project Summary</h4>
							<dl className="space-y-2 text-sm">
								<div className="flex justify-between">
									<dt className="text-gray-400">Project Type:</dt>
									<dd className="text-white font-medium">
										{form.watch("projectType")}
									</dd>
								</div>
								<div className="flex justify-between">
									<dt className="text-gray-400">Budget:</dt>
									<dd className="text-white font-medium">
										{form.watch("budget")}€
									</dd>
								</div>
								<div className="flex justify-between">
									<dt className="text-gray-400">Duration:</dt>
									<dd className="text-white font-medium">
										{form.watch("duration")} months
									</dd>
								</div>
							</dl>
						</div>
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
											I understand and accept that all work requires prepayment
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
											I understand and agree that all communications, including
											but not limited to project details, technical
											specifications, and business information shared during our
											interaction, will be kept strictly confidential by both
											parties. No information will be disclosed to third parties
											without mutual written consent.
										</FormLabel>
										<FormMessage />
									</FormItem>
								)}
							/>
						</div>
					</div>
				);
		}
	};

	return (
		<ContentSection
			badge="CONTACT"
			title="Let's Build Something Great Together"
		>
			<div className="max-w-4xl mx-auto px-4 sm:px-6">
				{/* Progress Indicator */}
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5 }}
					className="mb-8 overflow-x-auto pb-4 -mx-4 px-4 sm:mx-0 sm:px-0"
				>
					<div className="flex justify-between items-center min-w-[600px] sm:min-w-0">
						{formSections.map((section, index) => (
							<TooltipProvider key={section.id}>
								<Tooltip>
									<TooltipTrigger asChild>
										<div className="flex flex-col items-center relative flex-1">
											<div
												className={cn(
													"w-8 h-8 rounded-full flex items-center justify-center text-sm mb-2",
													currentStep === section.id
														? "bg-accent text-black"
														: index < currentStepIndex
															? "bg-accent/20 text-accent"
															: "bg-white/5 text-gray-400",
												)}
											>
												{index < currentStepIndex ? (
													<CheckCircle2 className="w-4 h-4" />
												) : (
													index + 1
												)}
											</div>
											<div className="text-center">
												<span
													className={cn(
														"text-xs block",
														currentStep === section.id
															? "text-accent"
															: index < currentStepIndex
																? "text-accent/60"
																: "text-gray-400",
													)}
												>
													{section.title}
												</span>
												<span className="text-[10px] text-gray-500 hidden sm:block">
													{section.description}
												</span>
											</div>
											{index < formSections.length - 1 && (
												<div
													className={cn(
														"absolute top-4 left-1/2 w-full h-[1px]",
														index < currentStepIndex
															? "bg-accent/20"
															: "bg-white/5",
													)}
												/>
											)}
										</div>
									</TooltipTrigger>
									<TooltipContent>
										<p>{section.tooltip}</p>
									</TooltipContent>
								</Tooltip>
							</TooltipProvider>
						))}
					</div>
				</motion.div>

				{/* Hero Section */}
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5 }}
					className="text-center mb-8 sm:mb-12"
				>
					<p className="text-gray-400 text-base sm:text-lg">
						Tell me about your project and let's start building your AI solution
					</p>
				</motion.div>

				{/* Main Form */}
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5, delay: 0.1 }}
					className="bg-white/5 border border-accent/20 rounded-xl sm:rounded-2xl p-4 sm:p-8"
				>
					<Form {...form}>
						<form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
							<AnimatePresence mode="wait">
								<motion.div
									key={currentStep}
									initial={{ opacity: 0, x: 20 }}
									animate={{ opacity: 1, x: 0 }}
									exit={{ opacity: 0, x: -20 }}
									transition={{ duration: 0.2 }}
								>
									{renderStepContent()}
								</motion.div>
							</AnimatePresence>

							{/* Validation Message */}
							{!canProceed && (
								<motion.div
									initial={{ opacity: 0, y: -10 }}
									animate={{ opacity: 1, y: 0 }}
									className="flex items-center gap-2 text-sm text-amber-500"
								>
									<AlertCircle className="w-4 h-4" />
									<span>{stepValidationMessages[currentStep]}</span>
								</motion.div>
							)}

							{/* Navigation Buttons */}
							<div className="flex justify-between items-center pt-4 border-t border-accent/10">
								<motion.button
									type="button"
									onClick={handleBack}
									disabled={currentStepIndex === 0}
									whileHover={{ scale: 1.02 }}
									whileTap={{ scale: 0.98 }}
									className={cn(
										"px-6 py-2 rounded-lg font-medium transition-all duration-300",
										currentStepIndex === 0
											? "opacity-0 pointer-events-none"
											: "text-gray-400 hover:text-accent",
									)}
								>
									Back
								</motion.button>

								<motion.button
									type="button"
									onClick={
										currentStepIndex === formSections.length - 1
											? form.handleSubmit(onSubmit)
											: handleNext
									}
									disabled={!canProceed}
									whileHover={{ scale: 1.02 }}
									whileTap={{ scale: 0.98 }}
									className={cn(
										"px-6 py-2 rounded-lg font-medium transition-all duration-300",
										canProceed
											? "bg-accent text-black hover:bg-accent/90"
											: "bg-white/5 text-gray-400 cursor-not-allowed",
									)}
								>
									{currentStepIndex === formSections.length - 1
										? "Submit"
										: "Continue"}
								</motion.button>
							</div>
						</form>
					</Form>
				</motion.div>

				{/* Extra Sections */}
				<AnimatePresence>
					{showExtras && (
						<>
							{/* What Happens Next Section */}
							<motion.div
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								exit={{ opacity: 0, y: 20 }}
								transition={{ duration: 0.5, delay: 0.2 }}
								className="mt-8 sm:mt-12"
							>
								<h3 className="text-white font-medium text-lg mb-6 sm:mb-8 text-center">
									What Happens After You Submit
								</h3>
								<div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
									<div className="bg-white/5 border border-accent/20 rounded-xl p-6">
										<div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
											<span className="text-accent text-xl">1</span>
										</div>
										<h4 className="text-white font-medium mb-2">
											Quick Response
										</h4>
										<p className="text-sm text-gray-400">
											I'll get back to you within 24-48 hours to schedule our
											first discussion
										</p>
									</div>
									<div className="bg-white/5 border border-accent/20 rounded-xl p-6">
										<div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
											<span className="text-accent text-xl">2</span>
										</div>
										<h4 className="text-white font-medium mb-2">
											Discovery Call
										</h4>
										<p className="text-sm text-gray-400">
											We'll discuss your project in detail and I'll outline
											clear next steps
										</p>
									</div>
									<div className="bg-white/5 border border-accent/20 rounded-xl p-6">
										<div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
											<span className="text-accent text-xl">3</span>
										</div>
										<h4 className="text-white font-medium mb-2">
											Project Start
										</h4>
										<p className="text-sm text-gray-400">
											Once we agree on terms, I'll guide you through my
											structured onboarding process
										</p>
									</div>
								</div>
							</motion.div>

							{/* FAQ Section */}
							<motion.div
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								exit={{ opacity: 0, y: 20 }}
								transition={{ duration: 0.5, delay: 0.3 }}
								className="mt-8 sm:mt-12"
							>
								<h3 className="text-white font-medium text-lg mb-4 sm:mb-6 text-center">
									Before You Submit
								</h3>
								<Accordion type="single" collapsible className="w-full">
									<AccordionItem value="item-1" className="border-accent/20">
										<AccordionTrigger className="text-white hover:text-accent">
											What's your availability like?
										</AccordionTrigger>
										<AccordionContent className="text-gray-400">
											I maintain a limited client roster to ensure I can provide
											dedicated attention to each project. Current lead time for
											new projects is typically 2-3 weeks.
										</AccordionContent>
									</AccordionItem>

									<AccordionItem value="item-2" className="border-accent/20">
										<AccordionTrigger className="text-white hover:text-accent">
											How does the payment structure work?
										</AccordionTrigger>
										<AccordionContent className="text-gray-400">
											I work with a prepayment model to ensure mutual
											commitment. For larger projects, I use milestone-based
											payments: 50% upfront, 25% at midpoint, and 25% before
											final delivery.
										</AccordionContent>
									</AccordionItem>

									<AccordionItem value="item-3" className="border-accent/20">
										<AccordionTrigger className="text-white hover:text-accent">
											Do you sign NDAs?
										</AccordionTrigger>
										<AccordionContent className="text-gray-400">
											Yes, I treat all client communications and project details
											with strict confidentiality by default, and I'm happy to
											sign your company's NDA if required.
										</AccordionContent>
									</AccordionItem>
								</Accordion>
							</motion.div>

							{/* Connect Section */}
							<motion.div
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								exit={{ opacity: 0, y: 20 }}
								transition={{ duration: 0.5, delay: 0.4 }}
								className="mt-8 sm:mt-12 text-center"
							>
								<p className="text-gray-400 mb-4">
									Prefer to connect professionally first?
								</p>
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
						</>
					)}
				</AnimatePresence>
			</div>
		</ContentSection>
	);
}
