import configurations from "@/lib/config"

interface Web3FormsPayload {
  name: string
  email: string
  subject: string
  message: string
  botcheck?: boolean
  /** Single-use token from the hCaptcha widget */
  captchaToken: string
}

/** Sends a form submission to Web3Forms. Throws an Error with a user-facing message on failure. */
export async function sendToWeb3Forms({
  captchaToken,
  ...fields
}: Web3FormsPayload) {
  let result: { success: boolean; message?: string }

  try {
    const response = await fetch(configurations.WEB3FORMS_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: configurations.WEB3FORMS_ACCESS_KEY,
        from_name: fields.name,
        ...fields,
        "h-captcha-response": captchaToken,
      }),
    })
    result = await response.json()
  } catch {
    throw new Error(
      "Network error. Please check your connection and try again.",
    )
  }

  if (!result.success) {
    throw new Error(result.message || "Failed to send. Please try again.")
  }
}
