const configurations = {
  WEB3FORMS_ACCESS_KEY: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "",
  WEB3FORMS_URL: process.env.NEXT_PUBLIC_WEB3FORMS_URL || "",
  // Web3Forms' shared hCaptcha sitekey for free plans; override it if you're on a paid plan
  HCAPTCHA_SITEKEY:
    process.env.NEXT_PUBLIC_HCAPTCHA_SITEKEY ||
    "50b2fe65-b00b-4b9e-ad62-3ba471098be2",
}
Object.freeze(configurations)
export default configurations
