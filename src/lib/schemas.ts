import { z } from "zod";

const phoneRegex = /^[+\d()\s.-]{7,25}$/;

export const contactInquirySchema = z.object({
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
    .refine(
      (val) => {
        if (!val) return true;
        const digits = val.replace(/\D/g, "");
        return phoneRegex.test(val) && digits.length >= 7 && digits.length <= 15;
      },
      { message: "Please enter a valid phone or WhatsApp number." }
    ),
  service: z.string().trim().min(2, "Please select a service.").max(140),
  budget: z.string().trim().min(2, "Please select a budget range.").max(140),
  timeline: z.string().trim().min(2, "Please select a target timeline.").max(120),
  message: z
    .string()
    .trim()
    .min(15, "Please share at least 15 characters about your project.")
    .max(5000, "Message must be 5,000 characters or fewer."),
  website: z.string().optional().default(""),
});

export type ContactInquiryInput = z.infer<typeof contactInquirySchema>;

export const newsletterSchema = z.object({
  email: z
    .string()
    .trim()
    .email("Please provide a valid email address.")
    .max(180, "Email address is too long."),
  website: z.string().optional().default(""),
});

export const reviewSchema = z.object({
  clientName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(120),
  roleCompany: z
    .string()
    .trim()
    .min(2, "Please enter your role and company name.")
    .max(140),
  email: z
    .string()
    .trim()
    .email("Please provide a valid email address for verification.")
    .max(180),
  project: z.string().trim().min(2).max(160),
  rating: z.coerce
    .number()
    .int()
    .min(1, "Please select a rating between 1 and 5 stars.")
    .max(5, "Please select a rating between 1 and 5 stars."),
  feedback: z
    .string()
    .trim()
    .min(20, "Please write at least 20 characters about your project experience.")
    .max(3000),
  website: z.string().optional().default(""),
});
