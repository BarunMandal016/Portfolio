"use client"

import { useId, type ComponentProps, type ReactNode } from "react"
import { AlertCircle, CheckCircle, Loader2, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import HCaptcha from "@/components/HCaptcha"
import { cn } from "@/lib/utils"

const FIELD_CLASSES =
  "w-full px-4 py-2.5 rounded-lg bg-accent/50 border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent-blue/50 focus:ring-1 focus:ring-accent-blue/25 transition-colors aria-invalid:border-red-400/60 aria-invalid:focus:ring-red-400/25"

interface FieldProps {
  label: string
  error?: string
}

function Field({
  id,
  label,
  error,
  required,
  children,
}: FieldProps & { id: string; required?: boolean; children: ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
        {required && <span className="text-accent-blue ml-0.5">*</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  )
}

/** Links a control to its label and error message for screen readers. */
function a11yProps(id: string, error?: string) {
  return {
    id,
    "aria-invalid": !!error,
    "aria-describedby": error ? `${id}-error` : undefined,
  }
}

export function FormInput({
  label,
  error,
  ...props
}: FieldProps & ComponentProps<"input">) {
  const id = useId()

  return (
    <Field id={id} label={label} error={error} required={props.required}>
      <input {...props} {...a11yProps(id, error)} className={FIELD_CLASSES} />
    </Field>
  )
}

export function FormTextarea({
  label,
  error,
  rows = 5,
  ...props
}: FieldProps & ComponentProps<"textarea">) {
  const id = useId()

  return (
    <Field id={id} label={label} error={error} required={props.required}>
      <textarea
        {...props}
        {...a11yProps(id, error)}
        rows={rows}
        className={`${FIELD_CLASSES} resize-none`}
      />
    </Field>
  )
}

export function FormSelect({
  label,
  error,
  options,
  ...props
}: FieldProps & ComponentProps<"select"> & { options: string[] }) {
  const id = useId()

  return (
    <Field id={id} label={label} error={error} required={props.required}>
      <select
        {...props}
        {...a11yProps(id, error)}
        className={`${FIELD_CLASSES} cursor-pointer`}
      >
        {options.map((option) => (
          <option key={option} value={option} className="bg-popover">
            {option}
          </option>
        ))}
      </select>
    </Field>
  )
}

/** hCaptcha with its validation message. `onChange` gets the token, or "" once it expires. */
export function FormCaptcha({
  error,
  onChange,
}: {
  error?: string
  onChange: (token: string) => void
}) {
  return (
    <div className="space-y-1.5">
      <HCaptcha onVerify={onChange} onExpire={() => onChange("")} />
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  )
}

export function FormError({ message }: { message?: string }) {
  if (!message) return null

  return (
    <div
      role="alert"
      className="flex items-center gap-2 text-sm text-red-400 bg-red-400/10 px-3 py-2 rounded-lg"
    >
      <AlertCircle className="size-4 shrink-0" />
      <span>{message}</span>
    </div>
  )
}

export function SubmitButton({
  isSubmitting,
  className,
  children,
}: {
  isSubmitting: boolean
  className?: string
  children: ReactNode
}) {
  return (
    <Button
      type="submit"
      size="lg"
      disabled={isSubmitting}
      className={cn("w-full rounded-lg text-white cursor-pointer", className)}
    >
      {isSubmitting ? <Loader2 className="animate-spin" /> : <Send />}
      {isSubmitting ? "Submitting..." : children}
    </Button>
  )
}

export function FormSuccess({
  title,
  description,
  actionLabel,
  onAction,
}: {
  title: string
  description: string
  actionLabel: string
  onAction: () => void
}) {
  return (
    <Card className="bg-card border-border">
      <CardContent className="p-8 flex flex-col items-center text-center gap-4">
        <div className="p-3 rounded-full bg-green-500/10">
          <CheckCircle className="size-8 text-green-500" />
        </div>
        <div className="space-y-1">
          <h3 className="text-lg font-bold">{title}</h3>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
        <Button
          type="button"
          variant="link"
          onClick={onAction}
          className="mt-2 text-accent-blue cursor-pointer"
        >
          {actionLabel}
        </Button>
      </CardContent>
    </Card>
  )
}
