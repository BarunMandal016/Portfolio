import { z } from "zod"

const name = z.string().trim().min(1, "Name is required")

const email = z
  .string()
  .trim()
  .min(1, "Email is required")
  .pipe(z.email("Invalid email address"))

// Token from the hCaptcha widget; empty until the visitor solves it
const captcha = z.string().min(1, "Please complete the captcha")

export const contactSchema = z.object({
  name,
  email,
  subject: z.string().trim(),
  message: z.string().trim().min(10, "Message must be at least 10 characters"),
  // Honeypot: real users never tick this, Web3Forms rejects submissions that do
  botcheck: z.boolean(),
  captcha,
})

export const taskSchema = z.object({
  name,
  company: z.string().trim(),
  email,
  category: z.string(),
  complexity: z.string(),
  description: z
    .string()
    .trim()
    .min(10, "Task description must be at least 10 characters"),
  deadline: z.string(),
  captcha,
})

export type ContactFormValues = z.infer<typeof contactSchema>
export type TaskFormValues = z.infer<typeof taskSchema>
