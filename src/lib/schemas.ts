import { z } from "zod";

export const contactFormSchema = z.object({
	// Service Selection
	serviceType: z.enum(["consulting", "development", "training", "other"]),
	consultingType: z.enum(["retainer", "audit", "workshop"]).optional(),

	// Project Details
	description: z.string().min(100).max(1000),

	// Contact Information
	name: z.string().min(2),
	email: z.string().email(),
	company: z.string().min(2),
	role: z.string().min(2),

	// Terms and Conditions
	hasDecisionAuthority: z.boolean(),
	acceptsPrepayment: z.boolean(),
	acceptsNDA: z.boolean(),
});

export type FormData = z.infer<typeof contactFormSchema>;
