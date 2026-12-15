"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from "sonner"
import { Card, CardContent } from "@/components/ui/card"
import {
  FormCaptcha,
  FormError,
  FormInput,
  FormSuccess,
  FormTextarea,
  SubmitButton,
} from "@/components/FormFields"
import { contactSchema, type ContactFormValues } from "@/lib/schemas"
import { sendToWeb3Forms } from "@/lib/web3forms"

const DEFAULT_VALUES: ContactFormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
  botcheck: false,
  captcha: "",
}

export default function ContactForm() {
  // Changing the key remounts the captcha, giving the visitor a fresh challenge
  const [captchaKey, setCaptchaKey] = useState(0)
  const {
    register,
    handleSubmit,
    reset,
    setError,
    setValue,
    clearErrors,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: DEFAULT_VALUES,
    mode: "onTouched",
  })

  const onSubmit = async ({ captcha, ...values }: ContactFormValues) => {
    try {
      await sendToWeb3Forms({
        ...values,
        subject: values.subject || `Portfolio message from ${values.name}`,
        captchaToken: captcha,
      })
      toast.success("Message sent! I'll get back to you soon.")
    } catch (error) {
      setError("root", { message: (error as Error).message })
      // Captcha tokens are single-use, so the retry needs a new one
      setValue("captcha", "")
      setCaptchaKey((key) => key + 1)
    }
  }

  if (isSubmitSuccessful) {
    return (
      <FormSuccess
        title="Message Sent!"
        description="Thank you for reaching out. I'll get back to you as soon as possible."
        actionLabel="Send another message"
        onAction={() => reset()}
      />
    )
  }

  return (
    <Card className="bg-card border-border">
      <CardContent className="p-6">
        <form
          noValidate
          onSubmit={handleSubmit(onSubmit)}
          onChange={() => errors.root && clearErrors("root")}
          className="space-y-4"
        >
          {/* Honeypot: hidden from users, bots that fill it get rejected by Web3Forms */}
          <input
            type="checkbox"
            {...register("botcheck")}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormInput
              label="Name"
              placeholder="Your name"
              required
              error={errors.name?.message}
              {...register("name")}
            />
            <FormInput
              label="Email"
              type="email"
              placeholder="you@example.com"
              required
              error={errors.email?.message}
              {...register("email")}
            />
          </div>

          <FormInput
            label="Subject"
            placeholder="What is this about?"
            {...register("subject")}
          />

          <FormTextarea
            label="Message"
            placeholder="Write your message here..."
            required
            error={errors.message?.message}
            {...register("message")}
          />

          <FormCaptcha
            key={captchaKey}
            error={errors.captcha?.message}
            onChange={(token) =>
              setValue("captcha", token, { shouldValidate: token !== "" })
            }
          />

          <FormError message={errors.root?.message} />

          <SubmitButton
            isSubmitting={isSubmitting}
            className="bg-emerald-700 hover:bg-emerald-700/90"
          >
            Send Message
          </SubmitButton>
        </form>
      </CardContent>
    </Card>
  )
}
