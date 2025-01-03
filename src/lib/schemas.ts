import { z } from "zod";

const MINIMUM_PROJECT_BUDGET = 15000;
const MINIMUM_PROJECT_DURATION = 3;

export const contactFormSchema = z.object({
	projectType: z.enum(["consulting", "development", "training", "other"]),
	consultingType: z
		.enum(["one-time", "retainer", "workshop", "audit"])
		.optional(),
	hoursNeeded: z.enum(["10", "20", "40", "custom"]).optional(),
	budget: z
		.number()
		.min(
			MINIMUM_PROJECT_BUDGET,
			`Minimum budget is ${MINIMUM_PROJECT_BUDGET}€`,
		),
	duration: z
		.number()
		.min(
			MINIMUM_PROJECT_DURATION,
			`Minimum duration is ${MINIMUM_PROJECT_DURATION} months`,
		),
	timelineUrgency: z.enum(["standard", "urgent", "flexible"]),
	preferredSchedule: z.enum(["business-hours", "flexible", "specific"]),
	description: z
		.string()
		.min(100, "Please provide at least 100 characters")
		.max(1000, "Please keep it under 1000 characters"),
	name: z.string().min(2, "Please enter your name"),
	email: z.string().email("Please enter a valid email address"),
	company: z.string().min(2, "Please enter your company name"),
	role: z.string().min(2, "Please enter your role"),
	hasDecisionAuthority: z.boolean(),
	acceptsPrepayment: z.boolean(),
	acceptsNDA: z.boolean(),
});

export type FormData = z.infer<typeof contactFormSchema>;
