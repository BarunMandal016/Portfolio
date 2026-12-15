"use client"

import { useEffect, useRef, useState } from "react"
import { useTheme } from "next-themes"
import configurations from "@/lib/config"

interface HCaptchaApi {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string
      theme: "light" | "dark"
      callback: (token: string) => void
      "expired-callback": () => void
      "error-callback": () => void
    },
  ) => string
  remove: (widgetId: string) => void
}

declare global {
  interface Window {
    hcaptcha?: HCaptchaApi
    onHCaptchaLoad?: () => void
  }
}

const SCRIPT_URL =
  "https://js.hcaptcha.com/1/api.js?render=explicit&recaptchacompat=off&onload=onHCaptchaLoad"

let scriptPromise: Promise<HCaptchaApi> | undefined

/** Loads hCaptcha's script once per page visit and resolves with its API. */
function loadHCaptcha(): Promise<HCaptchaApi> {
  if (window.hcaptcha) return Promise.resolve(window.hcaptcha)

  scriptPromise ??= new Promise((resolve, reject) => {
    window.onHCaptchaLoad = () =>
      window.hcaptcha
        ? resolve(window.hcaptcha)
        : reject(new Error("hCaptcha loaded without its API"))

    const script = document.createElement("script")
    script.src = SCRIPT_URL
    script.async = true
    script.onerror = () => {
      // Forget the failed attempt so the next form mount can retry
      scriptPromise = undefined
      script.remove()
      reject(new Error("hCaptcha failed to load"))
    }
    document.head.appendChild(script)
  })

  return scriptPromise
}

/**
 * hCaptcha checkbox using hCaptcha's own script (no wrapper package).
 * Calls `onVerify` with a single-use token, and `onExpire` when that token is no longer valid.
 */
export default function HCaptcha({
  onVerify,
  onExpire,
}: {
  onVerify: (token: string) => void
  onExpire: () => void
}) {
  const containerRef = useRef<HTMLDivElement>(null)
  const { resolvedTheme } = useTheme()
  const [failed, setFailed] = useState(false)
  // Keep the latest handlers in refs so the widget isn't re-created on every render
  const onVerifyRef = useRef(onVerify)
  const onExpireRef = useRef(onExpire)
  useEffect(() => {
    onVerifyRef.current = onVerify
    onExpireRef.current = onExpire
  })

  useEffect(() => {
    // next-themes only knows the theme after mounting; render once it does
    if (!resolvedTheme) return

    let widgetId: string | undefined
    let cancelled = false

    loadHCaptcha()
      .then((hcaptcha) => {
        if (cancelled || !containerRef.current) return
        widgetId = hcaptcha.render(containerRef.current, {
          sitekey: configurations.HCAPTCHA_SITEKEY,
          theme: resolvedTheme === "dark" ? "dark" : "light",
          callback: (token) => onVerifyRef.current(token),
          "expired-callback": () => onExpireRef.current(),
          "error-callback": () => onExpireRef.current(),
        })
      })
      .catch(() => {
        if (!cancelled) setFailed(true)
      })

    return () => {
      cancelled = true
      if (widgetId !== undefined) window.hcaptcha?.remove(widgetId)
    }
  }, [resolvedTheme])

  if (failed) {
    return (
      <p role="alert" className="text-xs text-red-400">
        The captcha couldn&apos;t load. If you use an ad or script blocker,
        allow this site and refresh, or email me directly.
      </p>
    )
  }

  // Reserve the widget's height so the form doesn't jump when it appears
  return <div ref={containerRef} className="min-h-19.5" />
}
