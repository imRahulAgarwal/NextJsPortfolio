import * as z from "zod";

// One set of rules for the contact form, used by the browser (instant feedback) and by the server
// (the real check: anyone can call /api/email directly, so the server never trusts the browser).
export const ContactSchema = z.object({
	firstName: z
		.string()
		.trim()
		.min(2, "First name should be at least 2 characters")
		.max(50, "First name should be at most 50 characters"),
	lastName: z.string().trim().max(50, "Last name should be at most 50 characters").optional().or(z.literal("")),
	email: z.email("Invalid email address").max(254, "Email address is too long"),
	phone: z
		.string()
		.trim()
		.regex(/^\+?[0-9\s\-()]{7,20}$/, "Invalid phone number")
		.optional()
		.or(z.literal("")),
	message: z
		.string()
		.trim()
		.min(10, "Message should be at least 10 characters")
		.max(3000, "Message should be at most 3000 characters"),
});

export type ContactFormValues = z.infer<typeof ContactSchema>;

export const CONTACT_EMAIL = "imagarwal05@gmail.com";

// Honeypot: a form field that people never see, so it stays empty. Simple spam bots fill in every
// field they find; if this one has a value, the server drops the message without sending it.
// The name looks like a real field on purpose. It is not part of ContactSchema.
export const HONEYPOT_FIELD = "website";
