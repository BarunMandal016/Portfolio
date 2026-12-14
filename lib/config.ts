const configurations = {
  env: process.env.NODE_ENV,
  WEB3FORMS_ACCESS_KEY: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || '',
  WEB3FORMS_URL:
    process.env.NEXT_PUBLIC_WEB3FORMS_URL ||
    "",
}
Object.freeze(configurations)
export default configurations
