import { Cormorant_Garamond, Inter } from "next/font/google";

/**
 * Fonts are self-hosted and optimised at build time by `next/font`,
 * which removes render-blocking requests to third-party font servers.
 *
 * - `displayFont` is the editorial serif used for headings.
 * - `bodyFont` is the sans-serif used for body copy and UI.
 */
export const displayFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
