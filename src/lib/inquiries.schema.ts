import { z } from "zod";

export const SERVICE_OPTIONS = [
  "Industrial",
  "Commercial",
  "Residential",
  "Steel structure",
  "Infrastructure",
  "Turnkey",
] as const;

export const inquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  phone: z
    .string()
    .trim()
    .max(40)
    .optional()
    .or(z.literal("")),
  location: z.string().trim().max(120).optional().or(z.literal("")),
  service: z.enum(SERVICE_OPTIONS, { message: "Pick a project type" }),
  message: z
    .string()
    .trim()
    .min(10, "Tell us a bit more (10+ characters)")
    .max(1500, "Keep it under 1500 characters"),
  // Honeypot — must be empty
  company_website: z.string().max(0).optional().or(z.literal("")),
});

export type InquiryInput = z.infer<typeof inquirySchema>;
