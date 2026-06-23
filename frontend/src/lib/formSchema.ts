import { z } from "zod";

export const leadSchema = z.object({
  full_name: z
    .string()
    .min(1, "Full name is required")
    .transform((s) => s.trim()),
  company_name: z
    .string()
    .min(1, "Company name is required")
    .transform((s) => s.trim()),
  work_email: z
    .string()
    .min(1, "Email is required")
    .email("Invalid email")
    .transform((s) => s.trim()),
  phone_number: z
    .string()
    .min(1, "Phone number is required")
    .max(32)
    .regex(/^[0-9+()\s-]{6,32}$/, "Invalid phone number")
    .transform((s) => s.trim()),
  service_interest: z
    .string()
    .min(1, "Service interest is required")
    .transform((s) => s.trim()),
  project_budget: z
    .string()
    .optional()
    .transform((s) => (s ? s.trim() : "")),
  project_description: z
    .string()
    .optional()
    .transform((s) => (s ? s.trim() : "")),
  // honeypot field
  hp_field: z.string().max(0).optional(),
});

export type LeadFormValues = z.input<typeof leadSchema>;
