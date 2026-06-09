import type { Config } from "tailwindcss";

/**
 * Blush & Charcoal (id: blush-charcoal) — locked palette.
 * order bg/surface/accent/contrast: #FDF5F2 #F4C9C1 #3B3236 #191418
 */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./content/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#FDF5F2",        // blush page background
        surface: "#F4C9C1",   // blush-pink soft surface / accent fields
        primary: "#3B3236",   // charcoal — ink, brand emphasis, buttons
        accent: "#F4C9C1",    // blush-pink accent
        ink: "#191418",       // deepest charcoal — footer / contrast blocks
        fg: "#3B3236",        // charcoal body text
      },
      fontFamily: {
        display: ["var(--font-display)", "Instrument Serif", "serif"],
        body: ["var(--font-body)", "Work Sans", "sans-serif"],
        mono: ["var(--font-body)", "Work Sans", "sans-serif"],
        serif: ["var(--font-display)", "Instrument Serif", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
