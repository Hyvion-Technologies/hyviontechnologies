import { z } from "zod";

export const TIMELINE_OPTIONS = [
  "ASAP (1–2 weeks)",
  "Within 1 month",
  "1–2 months",
  "Flexible / Planning ahead",
] as const;

export const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Name must be 120 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(180, "Email address is too long."),
  phone: z
    .string()
    .trim()
    .optional()
    .default("")
    .refine((val) => {
      if (!val) return true;
      const digits = val.replace(/\D/g, "");
      return /^[+\d()\s.-]{7,25}$/.test(val) && digits.length >= 7 && digits.length <= 15;
    }, "Please enter a valid phone or WhatsApp number."),
  service: z.string().trim().min(2, "Please select a service.").max(140),
  budget: z.string().trim().min(2, "Please select a budget range.").max(140),
  timeline: z.string().trim().min(2, "Please select an estimated timeline.").max(100),
  message: z
    .string()
    .trim()
    .min(15, "Please share at least 15 characters about your project.")
    .max(5000, "Message must be 5,000 characters or fewer."),
  website: z.string().optional().default(""),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

export const newsletterSchema = z.object({
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(180, "Email address is too long."),
  website: z.string().optional().default(""),
});

export type NewsletterValues = z.infer<typeof newsletterSchema>;

export const reviewSchema = z.object({
  clientName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(120),
  roleCompany: z
    .string()
    .trim()
    .min(2, "Please include your role and company.")
    .max(140),
  email: z
    .string()
    .trim()
    .email("Please provide a valid email address for review verification.")
    .max(180),
  project: z.string().trim().min(2).max(160),
  rating: z.coerce.number().int().min(1).max(5),
  feedback: z
    .string()
    .trim()
    .min(20, "Please share at least 20 characters about your project experience.")
    .max(3000),
  website: z.string().optional().default(""),
});

export type ReviewFormValues = z.infer<typeof reviewSchema>;
