"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from "sonner"
import { Lightbulb, Sparkles } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import {
  FormCaptcha,
  FormError,
  FormInput,
  FormSelect,
  FormSuccess,
  FormTextarea,
  SubmitButton,
} from "@/components/FormFields"
import { taskSchema, type TaskFormValues } from "@/lib/schemas"
import { sendToWeb3Forms } from "@/lib/web3forms"
import { TASK_CATEGORIES, TASK_COMPLEXITIES, SAMPLE_TASK_IDEAS } from "@/data"

const DEFAULT_VALUES: TaskFormValues = {
  name: "",
  company: "",
  email: "",
  category: TASK_CATEGORIES[0],
  complexity: TASK_COMPLEXITIES[1].label,
  description: "",
  deadline: "",
  captcha: "",
}

export default function AssignTaskForm() {
  // Changing the key remounts the captcha, giving the visitor a fresh challenge
  const [captchaKey, setCaptchaKey] = useState(0)
  const {
    register,
    handleSubmit,
    reset,
    setError,
    clearErrors,
    setValue,
    watch,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm({
    resolver: zodResolver(taskSchema),
    defaultValues: DEFAULT_VALUES,
    mode: "onTouched",
  })

  const complexity = watch("complexity")

  const onSubmit = async (values: TaskFormValues) => {
    try {
      await sendToWeb3Forms({
        name: values.name,
        email: values.email,
        subject: `Task assignment from ${values.name}`,
        message: [
          `Company: ${values.company || "—"}`,
          `Category: ${values.category}`,
          `Complexity: ${values.complexity}`,
          `Deadline: ${values.deadline || "—"}`,
          "",
          values.description,
        ].join("\n"),
        captchaToken: values.captcha,
      })
      toast.success("Task received! I'll get back to you with a timeline.")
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
        title="Task Received!"
        description="I'll review your task and get back to you with a timeline."
        actionLabel="Assign another task"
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
          <h3 className="text-xl font-bold">Assign Me a Task</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormInput
              label="Your Name"
              placeholder="Jane Smith"
              required
              error={errors.name?.message}
              {...register("name")}
            />
            <FormInput
              label="Company / Organization"
              placeholder="Acme Inc."
              {...register("company")}
            />
          </div>

          <FormInput
            label="Your Email"
            type="email"
            placeholder="jane@company.com"
            required
            error={errors.email?.message}
            {...register("email")}
          />

          <FormSelect
            label="Task Category"
            options={TASK_CATEGORIES}
            {...register("category")}
          />

          <fieldset className="min-w-0">
            <legend className="text-sm font-medium">Task Complexity</legend>
            <div className="mt-1.5 grid grid-cols-1 sm:grid-cols-3 gap-2">
              {TASK_COMPLEXITIES.map((option) => {
                const isSelected = complexity === option.label
                return (
                  <button
                    key={option.label}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setValue("complexity", option.label)}
                    className={`p-3 rounded-lg border text-center transition-colors cursor-pointer ${
                      isSelected
                        ? "border-accent-blue bg-accent-blue/15 text-accent-blue"
                        : "border-border bg-accent/50 text-muted-foreground hover:border-accent-blue/40"
                    }`}
                  >
                    <span className="block text-sm font-medium">
                      {option.label}
                    </span>
                    <span className="block text-xs opacity-70">
                      {option.duration}
                    </span>
                  </button>
                )
              })}
            </div>
          </fieldset>

          <FormTextarea
            label="Task Description"
            placeholder="Describe the task you'd like me to complete. Include requirements, expected deliverables, and any specific technologies you'd like me to use..."
            required
            error={errors.description?.message}
            {...register("description")}
          />

          <FormInput
            label="Deadline (Optional)"
            type="date"
            {...register("deadline")}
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
            className="bg-linear-to-r from-accent-blue to-accent-purple hover:opacity-90"
          >
            Submit Task Assignment
          </SubmitButton>

          <div className="pt-4 border-t border-border space-y-2">
            <p className="text-sm font-medium flex items-center gap-1.5">
              <Lightbulb className="size-4 text-amber-400" />
              Sample Task Ideas — click to use:
            </p>
            {SAMPLE_TASK_IDEAS.map((idea) => (
              <button
                key={idea}
                type="button"
                onClick={() => {
                  setValue("description", idea, { shouldValidate: true })
                  toast.info("Sample task added to the description field")
                }}
                className="w-full flex items-start gap-2 text-left text-xs text-muted-foreground bg-accent/50 hover:bg-accent hover:text-foreground px-3 py-2.5 rounded-lg transition-colors cursor-pointer"
              >
                <Sparkles className="size-3.5 shrink-0 text-accent-blue mt-0.5" />
                {idea}
              </button>
            ))}
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
