import { Libre_Baskerville } from "next/font/google"

// Serif display font for headings — defined once so every page shares one font load
export const libreBaskerville = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
})
