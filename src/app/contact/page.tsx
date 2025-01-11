"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { FormData } from "@/lib/schemas";
import { contactFormSchema } from "@/lib/schemas";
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
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
	CheckCircle2,
	Shield,
	Building2,
	Award,
	Lock,
	Loader2,
	ArrowLeft,
	ArrowRight,
	Check,
} from "lucide-react";
import {
	Tooltip,
	TooltipContent,
	TooltipProvider,
	TooltipTrigger,
} from "@/components/ui/tooltip";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";
import { Checkbox } from "@/components/ui/checkbox";
import ContentSection from "@/components/content-section";
import { useState } from "react";
import Link from "next/link";
import { useConsoleArt } from "@/hooks/useConsoleArt";
import { useFormTracking, useAnalytics } from "@/lib/analytics";

type ServiceOption = {
	value: "consulting" | "development" | "training" | "other";
	label: string;
	description: string;
	pricing: {
		type: string;
		amount: string;
		duration?: string;
	};
};

type FormStep = "service" | "details" | "contact" | "review";

const serviceOptions: ServiceOption[] = [
	{
		value: "consulting",
		label: "AI Strategy & Architecture",
		description:
			"Enterprise-grade AI architecture design with focus on LLM integration and RAG systems. Get your tailored strategy document within 48 hours.",
		pricing: {
			type: "Monthly Retainer",
			amount: "Starting at €8,000/month",
			duration: "3-month commitment with documented weekly progress",
		},
	},
	{
		value: "development",
		label: "AI Development",
		description:
			"Production-ready AI solutions specializing in RAG architectures and multi-agent systems. From PoC to scalable implementation.",
		pricing: {
			type: "Project Based",
			amount: "From €25,000/project",
			duration: "Timeline based on project scope with weekly written updates",
		},
	},
	{
		value: "training",
		label: "Technical AI Training",
		description:
			"Hands-on LLM and AI development workshops focused on practical implementation. Self-paced materials and expert guidance.",
		pricing: {
			type: "Workshop Package",
			amount: "From €6,000/program",
			duration: "Flexible format adapted to your team's needs",
		},
	},
	{
		value: "other",
		label: "Technical Assessment",
		description:
			"Deep-dive evaluation of your AI readiness and implementation opportunities. Includes architecture review and optimization strategies.",
		pricing: {
			type: "Strategic Session",
			amount: "From €1,500/session",
			duration: "4-hour intensive with detailed recommendations",
		},
	},
];

const formSections = [
	{
		id: "service" as const,
		title: "Service Type",
		description: "Select Your Service",
		tooltip: "Choose a service to receive a detailed written proposal",
	},
	{
		id: "details" as const,
		title: "Project Details",
		description: "Document Your Needs",
		tooltip: "Share your requirements for a comprehensive written response",
	},
	{
		id: "contact" as const,
		title: "Contact Info",
		description: "Setup Communication",
		tooltip: "Establish clear async communication channels",
	},
	{
		id: "review" as const,
		title: "Review & Terms",
		description: "Begin Collaboration",
		tooltip: "Start your efficient, meeting-free AI journey",
	},
] as const;

export default function ContactPage() {
	const form = useForm<FormData>({
		resolver: zodResolver(contactFormSchema),
		defaultValues: {
			serviceType: "consulting",
			consultingType: "retainer",
			hasDecisionAuthority: false,
			acceptsPrepayment: false,
			acceptsNDA: false,
		},
	});

	useConsoleArt("contact");

	const [currentStep, setCurrentStep] = React.useState<FormStep>("service");
	const showExtras = currentStep === "review";
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [isSubmitted, setIsSubmitted] = useState(false);

	// Analytics integration
	const analytics = useAnalytics();
	const { trackStep, trackCompletion } = useFormTracking({
		formId: "contact",
		onStepChange: (step) => {
			if (process.env.NODE_ENV === "development") {
				console.log(`Form step changed to: ${step}`);
			}
		},
	});

	const canProceed = React.useMemo(() => {
		const serviceType = form.watch("serviceType");

		switch (currentStep) {
			case "service":
				return serviceType !== undefined;
			case "details":
				return form.watch("description")?.length >= 100;
			case "contact":
				return (
					form.watch("name")?.length >= 2 &&
					form.watch("email")?.length >= 5 &&
					form.watch("company")?.length >= 2 &&
					form.watch("role")?.length >= 2
				);
			case "review":
				return (
					form.watch("hasDecisionAuthority") &&
					form.watch("acceptsPrepayment") &&
					form.watch("acceptsNDA")
				);
			default:
				return false;
		}
	}, [currentStep, form]);

	const handleNext = () => {
		if (canProceed) {
			switch (currentStep) {
				case "service":
					setCurrentStep("details");
					trackStep("details", {
						serviceType: form.watch("serviceType"),
					});
					break;
				case "details":
					setCurrentStep("contact");
					trackStep("contact", {
						description: form.watch("description"),
					});
					break;
				case "contact":
					setCurrentStep("review");
					trackStep("review", {
						name: form.watch("name"),
						email: form.watch("email"),
						company: form.watch("company"),
						role: form.watch("role"),
					});
					break;
				case "review":
					form.handleSubmit(onSubmit)();
					break;
			}
		}
	};

	const handleBack = () => {
		switch (currentStep) {
			case "details":
				setCurrentStep("service");
				break;
			case "contact":
				setCurrentStep("details");
				break;
			case "review":
				setCurrentStep("contact");
				break;
		}
	};

	const onSubmit = async (data: FormData) => {
		try {
			setIsSubmitting(true);

			// Identificar al lead
			analytics.identify({
				email: data.email,
				name: data.name,
				company: data.company,
				role: data.role,
			});

			// Trackear la submission completa
			trackCompletion({
				...data,
				submittedAt: new Date().toISOString(),
			});

			// TODO: Replace with your actual API endpoint
			await new Promise((resolve) => setTimeout(resolve, 2000));

			// Send email notification
			await fetch("/api/contact", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(data),
			});

			setIsSubmitted(true);
		} catch (error) {
			console.error("Error submitting form:", error);
			// TODO: Show error toast
		} finally {
			setIsSubmitting(false);
		}
	};

	const renderServiceSelection = () => (
		<div className="space-y-16">
			{/* Trust Indicators */}
			<div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
				{[
					{
						icon: Shield,
						label: "Client Confidentiality",
						description: "Your data is secure",
					},
					{
						icon: Building2,
						label: "AI Solutions Expert",
						description: "Since 2015",
					},
					{
						icon: Award,
						label: "Proven Track Record",
						description: "Fortune 500 clients",
					},
					{
						icon: Lock,
						label: "Secure Process",
						description: "Enterprise-grade security",
					},
				].map(({ icon: Icon, label, description }) => (
					<motion.button
						key={label}
						initial={{ opacity: 0, y: 10 }}
						animate={{ opacity: 1, y: 0 }}
						whileHover={{ scale: 1.01, transition: { duration: 0.2 } }}
						className="focus-within:ring-2 focus-within:ring-accent/20 outline-none group"
						aria-label={label}
					>
						<div className="flex flex-col items-center justify-center p-3 bg-white/[0.02] border border-accent/5 rounded-lg hover:border-accent/20 transition-all duration-300">
							<Icon className="w-5 h-5 text-accent/70 group-hover:text-accent/90 transition-colors duration-300 mb-2" />
							<span className="text-xs font-medium text-white/70 group-hover:text-white/90 transition-colors duration-300 mb-1">
								{label}
							</span>
							<span className="text-[10px] text-center text-gray-500 group-hover:text-gray-400 transition-colors duration-300">
								{description}
							</span>
						</div>
					</motion.button>
				))}
			</div>

			{/* Service Selection Title */}
			<div className="space-y-8">
				<h3 className="text-xl text-white/90 font-medium">
					Select Your Service Package
				</h3>
				<div className="space-y-16">
					<div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
						{serviceOptions.slice(0, 2).map((service) => (
							<motion.button
								key={service.value}
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								whileHover={{ scale: 1.01 }}
								whileTap={{ scale: 0.99 }}
								className="focus-within:ring-2 focus-within:ring-accent/20 rounded-xl outline-none"
								aria-label={`Select ${service.label}`}
								onClick={() => {
									form.setValue("serviceType", service.value);
									// Haptic feedback if available
									if (window.navigator.vibrate) {
										window.navigator.vibrate(50);
									}
								}}
							>
								<Card
									className={cn(
										"group relative transition-all duration-300 cursor-pointer border overflow-hidden h-full rounded-xl will-change-transform",
										form.watch("serviceType") === service.value
											? "border-accent bg-gradient-to-br from-accent/20 via-accent/10 to-transparent shadow-lg shadow-accent/20"
											: "border-gray-800 hover:border-accent bg-gradient-to-br from-white/5 via-white/[0.02] to-transparent hover:shadow-lg hover:shadow-accent/10",
									)}
								>
									<div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
										<div className="absolute inset-[-100%] bg-gradient-to-r from-transparent via-accent/10 to-transparent animate-shimmer" />
									</div>

									<CardHeader className="pb-6">
										<div className="flex items-start justify-between gap-4">
											<div className="flex-1">
												<CardTitle className="text-2xl text-white group-hover:text-accent transition-colors duration-300">
													{service.label}
												</CardTitle>
												<div className="mt-4">
													<span className="text-accent font-medium text-xl tracking-tight">
														{service.pricing.amount}
													</span>
													{service.pricing.duration && (
														<span className="text-sm text-gray-400 ml-3 block mt-1">
															{service.pricing.duration}
														</span>
													)}
												</div>
											</div>
											<motion.div
												initial={{ scale: 0.5, opacity: 0 }}
												animate={{
													scale:
														form.watch("serviceType") === service.value
															? 1
															: 0.5,
													opacity:
														form.watch("serviceType") === service.value ? 1 : 0,
												}}
												className="w-10 h-10 rounded-full bg-accent flex items-center justify-center shrink-0"
											>
												<CheckCircle2 className="w-6 h-6 text-black" />
											</motion.div>
										</div>
									</CardHeader>

									<CardContent className="space-y-6">
										<div>
											<CardDescription className="text-base text-gray-300 leading-relaxed">
												{service.description}
											</CardDescription>
										</div>

										<div className="space-y-4 pt-4 border-t border-accent/10">
											{service.value === "consulting" && (
												<>
													<motion.div
														className="flex items-start text-sm text-gray-400"
														initial={{ opacity: 0, x: -20 }}
														animate={{ opacity: 1, x: 0 }}
														transition={{ delay: 0.1 }}
													>
														<div className="bg-accent/10 rounded-full p-1.5 mr-3 mt-0.5 shrink-0 group-hover:bg-accent/20 transition-colors duration-200">
															<Check className="w-4 h-4 text-accent" />
														</div>
														<span className="group-hover:text-gray-300 transition-colors duration-200">
															LLM integration & RAG architecture design
														</span>
													</motion.div>
													<motion.div
														className="flex items-start text-sm text-gray-400"
														initial={{ opacity: 0, x: -20 }}
														animate={{ opacity: 1, x: 0 }}
														transition={{ delay: 0.2 }}
													>
														<div className="bg-accent/10 rounded-full p-1.5 mr-3 mt-0.5 shrink-0 group-hover:bg-accent/20 transition-colors duration-200">
															<Check className="w-4 h-4 text-accent" />
														</div>
														<span className="group-hover:text-gray-300 transition-colors duration-200">
															Production-ready implementation patterns
														</span>
													</motion.div>
												</>
											)}
											{service.value === "development" && (
												<>
													<motion.div
														className="flex items-start text-sm text-gray-400"
														initial={{ opacity: 0, x: -20 }}
														animate={{ opacity: 1, x: 0 }}
														transition={{ delay: 0.1 }}
													>
														<div className="bg-accent/10 rounded-full p-1.5 mr-3 mt-0.5 shrink-0 group-hover:bg-accent/20 transition-colors duration-200">
															<Check className="w-4 h-4 text-accent" />
														</div>
														<span className="group-hover:text-gray-300 transition-colors duration-200">
															Multi-agent system development
														</span>
													</motion.div>
													<motion.div
														className="flex items-start text-sm text-gray-400"
														initial={{ opacity: 0, x: -20 }}
														animate={{ opacity: 1, x: 0 }}
														transition={{ delay: 0.2 }}
													>
														<div className="bg-accent/10 rounded-full p-1.5 mr-3 mt-0.5 shrink-0 group-hover:bg-accent/20 transition-colors duration-200">
															<Check className="w-4 h-4 text-accent" />
														</div>
														<span className="group-hover:text-gray-300 transition-colors duration-200">
															Scalable RAG implementation
														</span>
													</motion.div>
												</>
											)}
											{service.value === "training" && (
												<>
													<motion.div
														className="flex items-start text-sm text-gray-400"
														initial={{ opacity: 0, x: -20 }}
														animate={{ opacity: 1, x: 0 }}
														transition={{ delay: 0.1 }}
													>
														<div className="bg-accent/10 rounded-full p-1.5 mr-3 mt-0.5 shrink-0 group-hover:bg-accent/20 transition-colors duration-200">
															<Check className="w-4 h-4 text-accent" />
														</div>
														<span className="group-hover:text-gray-300 transition-colors duration-200">
															Practical LLM implementation workshops
														</span>
													</motion.div>
													<motion.div
														className="flex items-start text-sm text-gray-400"
														initial={{ opacity: 0, x: -20 }}
														animate={{ opacity: 1, x: 0 }}
														transition={{ delay: 0.2 }}
													>
														<div className="bg-accent/10 rounded-full p-1.5 mr-3 mt-0.5 shrink-0 group-hover:bg-accent/20 transition-colors duration-200">
															<Check className="w-4 h-4 text-accent" />
														</div>
														<span className="group-hover:text-gray-300 transition-colors duration-200">
															RAG & vector database optimization
														</span>
													</motion.div>
												</>
											)}
											{service.value === "other" && (
												<>
													<motion.div
														className="flex items-start text-sm text-gray-400"
														initial={{ opacity: 0, x: -20 }}
														animate={{ opacity: 1, x: 0 }}
														transition={{ delay: 0.1 }}
													>
														<div className="bg-accent/10 rounded-full p-1.5 mr-3 mt-0.5 shrink-0 group-hover:bg-accent/20 transition-colors duration-200">
															<Check className="w-4 h-4 text-accent" />
														</div>
														<span className="group-hover:text-gray-300 transition-colors duration-200">
															Architecture & performance review
														</span>
													</motion.div>
													<motion.div
														className="flex items-start text-sm text-gray-400"
														initial={{ opacity: 0, x: -20 }}
														animate={{ opacity: 1, x: 0 }}
														transition={{ delay: 0.2 }}
													>
														<div className="bg-accent/10 rounded-full p-1.5 mr-3 mt-0.5 shrink-0 group-hover:bg-accent/20 transition-colors duration-200">
															<Check className="w-4 h-4 text-accent" />
														</div>
														<span className="group-hover:text-gray-300 transition-colors duration-200">
															Implementation roadmap planning
														</span>
													</motion.div>
												</>
											)}
										</div>
									</CardContent>
								</Card>
							</motion.button>
						))}
					</div>

					<div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
						{serviceOptions.slice(2).map((service) => (
							<motion.button
								key={service.value}
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								whileHover={{ scale: 1.01 }}
								whileTap={{ scale: 0.99 }}
								className="focus-within:ring-2 focus-within:ring-accent/20 rounded-xl outline-none"
								aria-label={`Select ${service.label}`}
								onClick={() => {
									form.setValue("serviceType", service.value);
									// Haptic feedback if available
									if (window.navigator.vibrate) {
										window.navigator.vibrate(50);
									}
								}}
							>
								<Card
									className={cn(
										"group relative transition-all duration-300 cursor-pointer border overflow-hidden h-full rounded-xl will-change-transform",
										form.watch("serviceType") === service.value
											? "border-accent bg-gradient-to-br from-accent/20 via-accent/10 to-transparent shadow-lg shadow-accent/20"
											: "border-gray-800 hover:border-accent bg-gradient-to-br from-white/5 via-white/[0.02] to-transparent hover:shadow-lg hover:shadow-accent/10",
									)}
								>
									<div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
										<div className="absolute inset-[-100%] bg-gradient-to-r from-transparent via-accent/10 to-transparent animate-shimmer" />
									</div>

									<CardHeader className="pb-6">
										<div className="flex items-start justify-between gap-4">
											<div className="flex-1">
												<CardTitle className="text-2xl text-white group-hover:text-accent transition-colors duration-300">
													{service.label}
												</CardTitle>
												<div className="mt-4">
													<span className="text-accent font-medium text-xl tracking-tight">
														{service.pricing.amount}
													</span>
													{service.pricing.duration && (
														<span className="text-sm text-gray-400 ml-3 block mt-1">
															{service.pricing.duration}
														</span>
													)}
												</div>
											</div>
											<motion.div
												initial={{ scale: 0.5, opacity: 0 }}
												animate={{
													scale:
														form.watch("serviceType") === service.value
															? 1
															: 0.5,
													opacity:
														form.watch("serviceType") === service.value ? 1 : 0,
												}}
												className="w-10 h-10 rounded-full bg-accent flex items-center justify-center shrink-0"
											>
												<CheckCircle2 className="w-6 h-6 text-black" />
											</motion.div>
										</div>
									</CardHeader>

									<CardContent className="space-y-6">
										<div>
											<CardDescription className="text-base text-gray-300 leading-relaxed">
												{service.description}
											</CardDescription>
										</div>

										<div className="space-y-4 pt-4 border-t border-accent/10">
											{service.value === "consulting" && (
												<>
													<motion.div
														className="flex items-start text-sm text-gray-400"
														initial={{ opacity: 0, x: -20 }}
														animate={{ opacity: 1, x: 0 }}
														transition={{ delay: 0.1 }}
													>
														<div className="bg-accent/10 rounded-full p-1.5 mr-3 mt-0.5 shrink-0 group-hover:bg-accent/20 transition-colors duration-200">
															<Check className="w-4 h-4 text-accent" />
														</div>
														<span className="group-hover:text-gray-300 transition-colors duration-200">
															LLM integration & RAG architecture design
														</span>
													</motion.div>
													<motion.div
														className="flex items-start text-sm text-gray-400"
														initial={{ opacity: 0, x: -20 }}
														animate={{ opacity: 1, x: 0 }}
														transition={{ delay: 0.2 }}
													>
														<div className="bg-accent/10 rounded-full p-1.5 mr-3 mt-0.5 shrink-0 group-hover:bg-accent/20 transition-colors duration-200">
															<Check className="w-4 h-4 text-accent" />
														</div>
														<span className="group-hover:text-gray-300 transition-colors duration-200">
															Production-ready implementation patterns
														</span>
													</motion.div>
												</>
											)}
											{service.value === "development" && (
												<>
													<motion.div
														className="flex items-start text-sm text-gray-400"
														initial={{ opacity: 0, x: -20 }}
														animate={{ opacity: 1, x: 0 }}
														transition={{ delay: 0.1 }}
													>
														<div className="bg-accent/10 rounded-full p-1.5 mr-3 mt-0.5 shrink-0 group-hover:bg-accent/20 transition-colors duration-200">
															<Check className="w-4 h-4 text-accent" />
														</div>
														<span className="group-hover:text-gray-300 transition-colors duration-200">
															Multi-agent system development
														</span>
													</motion.div>
													<motion.div
														className="flex items-start text-sm text-gray-400"
														initial={{ opacity: 0, x: -20 }}
														animate={{ opacity: 1, x: 0 }}
														transition={{ delay: 0.2 }}
													>
														<div className="bg-accent/10 rounded-full p-1.5 mr-3 mt-0.5 shrink-0 group-hover:bg-accent/20 transition-colors duration-200">
															<Check className="w-4 h-4 text-accent" />
														</div>
														<span className="group-hover:text-gray-300 transition-colors duration-200">
															Scalable RAG implementation
														</span>
													</motion.div>
												</>
											)}
											{service.value === "training" && (
												<>
													<motion.div
														className="flex items-start text-sm text-gray-400"
														initial={{ opacity: 0, x: -20 }}
														animate={{ opacity: 1, x: 0 }}
														transition={{ delay: 0.1 }}
													>
														<div className="bg-accent/10 rounded-full p-1.5 mr-3 mt-0.5 shrink-0 group-hover:bg-accent/20 transition-colors duration-200">
															<Check className="w-4 h-4 text-accent" />
														</div>
														<span className="group-hover:text-gray-300 transition-colors duration-200">
															Practical LLM implementation workshops
														</span>
													</motion.div>
													<motion.div
														className="flex items-start text-sm text-gray-400"
														initial={{ opacity: 0, x: -20 }}
														animate={{ opacity: 1, x: 0 }}
														transition={{ delay: 0.2 }}
													>
														<div className="bg-accent/10 rounded-full p-1.5 mr-3 mt-0.5 shrink-0 group-hover:bg-accent/20 transition-colors duration-200">
															<Check className="w-4 h-4 text-accent" />
														</div>
														<span className="group-hover:text-gray-300 transition-colors duration-200">
															RAG & vector database optimization
														</span>
													</motion.div>
												</>
											)}
											{service.value === "other" && (
												<>
													<motion.div
														className="flex items-start text-sm text-gray-400"
														initial={{ opacity: 0, x: -20 }}
														animate={{ opacity: 1, x: 0 }}
														transition={{ delay: 0.1 }}
													>
														<div className="bg-accent/10 rounded-full p-1.5 mr-3 mt-0.5 shrink-0 group-hover:bg-accent/20 transition-colors duration-200">
															<Check className="w-4 h-4 text-accent" />
														</div>
														<span className="group-hover:text-gray-300 transition-colors duration-200">
															Architecture & performance review
														</span>
													</motion.div>
													<motion.div
														className="flex items-start text-sm text-gray-400"
														initial={{ opacity: 0, x: -20 }}
														animate={{ opacity: 1, x: 0 }}
														transition={{ delay: 0.2 }}
													>
														<div className="bg-accent/10 rounded-full p-1.5 mr-3 mt-0.5 shrink-0 group-hover:bg-accent/20 transition-colors duration-200">
															<Check className="w-4 h-4 text-accent" />
														</div>
														<span className="group-hover:text-gray-300 transition-colors duration-200">
															Implementation roadmap planning
														</span>
													</motion.div>
												</>
											)}
										</div>
									</CardContent>
								</Card>
							</motion.button>
						))}
					</div>
				</div>
			</div>
		</div>
	);

	const renderDetailsStep = () => (
		<div className="space-y-6">
			<FormField
				control={form.control}
				name="description"
				render={({ field }) => (
					<FormItem>
						<FormLabel className="text-base sm:text-lg font-medium mb-2">
							Tell me about your project
						</FormLabel>
						<div className="mb-4 space-y-2">
							<p className="text-gray-400 text-sm">
								To help me understand your needs better, please include:
							</p>
							<ul className="text-gray-400 text-sm space-y-1 list-disc list-inside ml-2">
								<li>Current challenges or pain points you're facing</li>
								<li>Your goals and expected outcomes</li>
								<li>
									Any specific AI technologies you're interested in (LLMs,
									Computer Vision, etc.)
								</li>
								<li>Timeline and resource constraints</li>
							</ul>
						</div>
						<FormControl>
							<textarea
								placeholder="Example: We're looking to implement a RAG system to improve our customer support efficiency. Currently, our team spends too much time searching through documentation..."
								className={cn(
									"w-full min-h-[200px] px-4 py-3 bg-black/50 border rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-1 transition-all duration-200",
									field.value?.length >= 100
										? "border-accent/40 focus:border-accent focus:ring-accent/40"
										: "border-accent/20 focus:border-accent/40 focus:ring-accent/20",
								)}
								{...field}
							/>
						</FormControl>
						<div className="mt-2 flex items-center justify-between text-sm">
							<FormDescription>
								<span
									className={
										field.value?.length >= 100 ? "text-accent" : "text-gray-500"
									}
								>
									Minimum 100 characters
								</span>
							</FormDescription>
							<span
								className={cn(
									"font-mono transition-colors",
									field.value?.length >= 100 ? "text-accent" : "text-gray-500",
								)}
							>
								{field.value?.length || 0}/1000
							</span>
						</div>
						<FormMessage />
					</FormItem>
				)}
			/>
		</div>
	);

	const renderContactStep = () => (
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
									className={cn(
										"w-full px-4 py-3 bg-black/50 border rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-1 transition-all duration-200",
										field.value?.length >= 2
											? "border-accent/40 focus:border-accent focus:ring-accent/40"
											: "border-accent/20 focus:border-accent/40 focus:ring-accent/20",
									)}
									{...field}
								/>
							</FormControl>
							<FormDescription className="text-xs">
								<span
									className={
										field.value?.length >= 2 ? "text-accent" : "text-gray-500"
									}
								>
									At least 2 characters
								</span>
							</FormDescription>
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
									className={cn(
										"w-full px-4 py-3 bg-black/50 border rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-1 transition-all duration-200",
										field.value?.length >= 5
											? "border-accent/40 focus:border-accent focus:ring-accent/40"
											: "border-accent/20 focus:border-accent/40 focus:ring-accent/20",
									)}
									{...field}
								/>
							</FormControl>
							<FormDescription className="text-xs">
								<span
									className={
										field.value?.length >= 5 ? "text-accent" : "text-gray-500"
									}
								>
									Valid email address required
								</span>
							</FormDescription>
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
									className={cn(
										"w-full px-4 py-3 bg-black/50 border rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-1 transition-all duration-200",
										field.value?.length >= 2
											? "border-accent/40 focus:border-accent focus:ring-accent/40"
											: "border-accent/20 focus:border-accent/40 focus:ring-accent/20",
									)}
									{...field}
								/>
							</FormControl>
							<FormDescription className="text-xs">
								<span
									className={
										field.value?.length >= 2 ? "text-accent" : "text-gray-500"
									}
								>
									At least 2 characters
								</span>
							</FormDescription>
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
									className={cn(
										"w-full px-4 py-3 bg-black/50 border rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-1 transition-all duration-200",
										field.value?.length >= 2
											? "border-accent/40 focus:border-accent focus:ring-accent/40"
											: "border-accent/20 focus:border-accent/40 focus:ring-accent/20",
									)}
									{...field}
								/>
							</FormControl>
							<FormDescription className="text-xs">
								<span
									className={
										field.value?.length >= 2 ? "text-accent" : "text-gray-500"
									}
								>
									At least 2 characters
								</span>
							</FormDescription>
							<FormMessage />
						</FormItem>
					)}
				/>
			</div>
		</div>
	);

	const renderReviewStep = () => (
		<div className="space-y-6">
			<div className="rounded-lg bg-accent/5 border border-accent/10 p-6 mb-6">
				<h4 className="text-accent font-medium mb-4">Project Summary</h4>
				<dl className="space-y-2 text-sm">
					<div className="flex justify-between">
						<dt className="text-gray-400">Service Type:</dt>
						<dd className="text-white font-medium">
							{
								serviceOptions.find(
									(s) => s.value === form.watch("serviceType"),
								)?.label
							}
						</dd>
					</div>
					<div className="flex justify-between">
						<dt className="text-gray-400">Pricing:</dt>
						<dd className="text-white font-medium">
							{
								serviceOptions.find(
									(s) => s.value === form.watch("serviceType"),
								)?.pricing.amount
							}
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
								I have budget decision authority or direct access to decision
								makers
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
								I understand and agree that all communications, including but
								not limited to project details, technical specifications, and
								business information shared during our interaction, will be kept
								strictly confidential by both parties.
							</FormLabel>
							<FormMessage />
						</FormItem>
					)}
				/>
			</div>
		</div>
	);

	const renderActionButtons = () => (
		<div className="flex justify-between items-center pt-6 border-t border-accent/10">
			<motion.button
				type="button"
				onClick={handleBack}
				disabled={currentStep === "service" || isSubmitting}
				whileHover={{ scale: 1.02, x: -5 }}
				whileTap={{ scale: 0.98 }}
				className={cn(
					"px-6 py-3 rounded-lg font-medium transition-all duration-300 flex items-center space-x-2",
					currentStep === "service"
						? "opacity-0 pointer-events-none"
						: "text-gray-400 hover:text-accent",
					isSubmitting && "opacity-50 cursor-not-allowed",
				)}
			>
				<ArrowLeft className="w-4 h-4" />
				<span>Back</span>
			</motion.button>

			<motion.button
				type={currentStep === "review" ? "submit" : "button"}
				onClick={currentStep !== "review" ? handleNext : undefined}
				disabled={!canProceed || isSubmitting}
				whileHover={{ scale: 1.02, x: 5 }}
				whileTap={{ scale: 0.98 }}
				className={cn(
					"px-8 py-3 rounded-lg font-medium transition-all duration-300 min-w-[160px] flex items-center justify-center space-x-2",
					canProceed && !isSubmitting
						? "bg-accent text-black hover:bg-accent/90"
						: "bg-white/5 text-gray-400 cursor-not-allowed",
				)}
			>
				{isSubmitting ? (
					<Loader2 className="w-5 h-5 animate-spin" />
				) : (
					<>
						<span>
							{currentStep === "review" ? "Start Collaboration" : "Continue"}
						</span>
						<ArrowRight className="w-4 h-4" />
					</>
				)}
			</motion.button>
		</div>
	);

	if (isSubmitted) {
		return (
			<ContentSection badge="THANK YOU" title="Your Request Has Been Received">
				<div className="max-w-4xl mx-auto px-4 sm:px-6 pb-12 sm:pb-16">
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						className="text-center space-y-6"
					>
						<div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6">
							<CheckCircle2 className="w-8 h-8 text-accent" />
						</div>
						<h3 className="text-xl sm:text-2xl text-white font-medium">
							Expect Your Detailed Proposal Within 48 Hours
						</h3>
						<p className="text-gray-400 max-w-2xl mx-auto">
							Thank you for choosing our async-first collaboration approach.
							You'll receive a comprehensive written proposal tailored to your
							needs. Meanwhile, explore our blog for insights on AI
							implementation.
						</p>
						<div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
							<Link
								href="/blog"
								className="inline-flex items-center justify-center px-6 py-3 border border-accent text-accent hover:bg-accent hover:text-black rounded-lg transition-colors duration-200"
							>
								Read AI Insights
							</Link>
							<Link
								href="/"
								className="inline-flex items-center justify-center px-6 py-3 border border-gray-700 text-gray-400 hover:text-white hover:border-white rounded-lg transition-colors duration-200"
							>
								Back to Home
							</Link>
						</div>
					</motion.div>
				</div>
			</ContentSection>
		);
	}

	return (
		<ContentSection
			badge="CONTACT"
			title="Let's Build Something Great Together"
		>
			<div className="pb-12 sm:pb-16">
				<div className="max-w-4xl mx-auto px-4 sm:px-6">
					{/* Hero Section */}
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5 }}
						className="mb-8 sm:mb-12 text-left"
					>
						<p className="text-gray-400 text-base sm:text-lg max-w-2xl">
							Ready to transform your AI vision into reality? Tell me about your
							project and let's create something exceptional. I specialize in
							turning complex AI challenges into elegant, practical solutions.
						</p>
					</motion.div>

					{/* Progress Indicator */}
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5 }}
						className="mb-8 overflow-x-auto pb-4 -mx-4 px-4 sm:mx-0 sm:px-0"
					>
						<div className="flex justify-between items-center min-w-[600px] sm:min-w-0">
							{formSections.map((section, index) => {
								const isActive = currentStep === section.id;
								const isPast =
									formSections.findIndex((s) => s.id === currentStep) > index;

								return (
									<TooltipProvider key={section.id}>
										<Tooltip>
											<TooltipTrigger asChild>
												<div className="flex flex-col items-center relative flex-1">
													<div
														className={cn(
															"w-8 h-8 rounded-full flex items-center justify-center text-sm mb-2",
															isActive
																? "bg-accent text-black"
																: isPast
																	? "bg-accent/20 text-accent"
																	: "bg-white/5 text-gray-400",
														)}
													>
														{isPast ? (
															<CheckCircle2 className="w-4 h-4" />
														) : (
															index + 1
														)}
													</div>
													<div className="text-center">
														<span
															className={cn(
																"text-xs block",
																isActive
																	? "text-accent"
																	: isPast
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
																isPast ? "bg-accent/20" : "bg-white/5",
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
								);
							})}
						</div>
					</motion.div>

					<Form {...form}>
						<form
							onSubmit={form.handleSubmit(onSubmit)}
							className="space-y-6 max-w-[95vw] mx-auto"
						>
							<motion.div
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.5, delay: 0.3 }}
								className="bg-white/5 border border-accent/20 rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8"
							>
								<AnimatePresence mode="wait">
									<motion.div
										key={currentStep}
										initial={{ opacity: 0, x: 20 }}
										animate={{ opacity: 1, x: 0 }}
										exit={{ opacity: 0, x: -20 }}
										transition={{ duration: 0.2 }}
									>
										{currentStep === "service" && (
											<div className="space-y-16">
												{renderServiceSelection()}
											</div>
										)}
										{currentStep === "details" && renderDetailsStep()}
										{currentStep === "contact" && renderContactStep()}
										{currentStep === "review" && renderReviewStep()}
									</motion.div>
								</AnimatePresence>

								{renderActionButtons()}
							</motion.div>
						</form>
					</Form>

					{/* Additional Sections */}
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
									<h3 className="text-white font-medium text-lg mb-6 sm:mb-8">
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
									<h3 className="text-white font-medium text-lg mb-4 sm:mb-6">
										Before You Submit
									</h3>
									<Accordion type="single" collapsible className="w-full">
										<AccordionItem value="item-1" className="border-accent/20">
											<AccordionTrigger className="text-white hover:text-accent">
												What's your availability like?
											</AccordionTrigger>
											<AccordionContent className="text-gray-400">
												I maintain a limited client roster to ensure I can
												provide dedicated attention to each project. Current
												lead time for new projects is typically 2-3 weeks.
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
												Yes, I treat all client communications and project
												details with strict confidentiality by default, and I'm
												happy to sign your company's NDA if required.
											</AccordionContent>
										</AccordionItem>
									</Accordion>
								</motion.div>
							</>
						)}
					</AnimatePresence>
				</div>
			</div>
		</ContentSection>
	);
}
