import { z } from "zod"

const name = z.string().trim().min(1, "Name is required")

const email = z
  .string()
  .trim()
  .min(1, "Email is required")
  .pipe(z.email("Invalid email address"))

export const contactSchema = z.object({
  name,
  email,
  subject: z.string().trim(),
  message: z.string().trim().min(10, "Message must be at least 10 characters"),
  // Honeypot: real users never tick this, Web3Forms rejects submissions that do
  botcheck: z.boolean(),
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
})

export type ContactFormValues = z.infer<typeof contactSchema>
export type TaskFormValues = z.infer<typeof taskSchema>
