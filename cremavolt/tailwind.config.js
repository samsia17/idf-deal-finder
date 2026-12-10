/** @type {import('tailwindcss').Config} */
// Warm, welcoming palette: cream backgrounds, espresso-brown text, caramel accent.
// Token names are kept from v1 so components stay readable: base/fg = page and text, copper = accent.
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        base: "#FBF6EF", // cream page
        base2: "#F3EADF", // warm sand sections
        base3: "#EFE2D2", // latte sections
        ivory: "#FFFFFF", // white sections (specs, FAQ)
        ink: "#2B1E16",
        fg: "#2B1E16", // espresso brown text (15:1 on cream)
        fg2: "#5E4A3C", // secondary text (7.7:1)
        muted: "#7A6454", // small print (5.2:1)
        copper: { DEFAULT: "#9A4F22", deep: "#9A4F22", ink: "#FFF8F0", soft: "#E9C9A8" }, // caramel accent / CTA
        volt: "#9A4F22",
        crema: "#B0622E", // large italic accent word, icons
      },
      fontFamily: {
        display: ['"Fraunces"', "Georgia", "serif"],
        sans: ["Inter", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        mono: ["Inter", "system-ui", "sans-serif"], // no monospace "tech" labels in v2
        serif: ['"Fraunces"', "Georgia", "serif"],
      },
      maxWidth: { content: "1200px", text: "720px" },
      borderRadius: { card: "24px" },
      boxShadow: {
        card: "0 1px 2px rgba(43,30,22,0.04), 0 18px 40px -24px rgba(43,30,22,0.25)",
      },
      transitionTimingFunction: { out: "cubic-bezier(0.22, 1, 0.36, 1)" },
    },
  },
  plugins: [],
};
