/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        base: "#0A0908",
        base2: "#12100E",
        base3: "#1A1613",
        ivory: "#F3EEE7",
        ink: "#14110F",
        fg: "#F6F1EB",
        fg2: "#B8ADA2",
        // #7D746B in the brief measures 4.3:1 on #0A0908; nudged to pass AA (≈5.2:1)
        muted: "#8E857B",
        copper: { DEFAULT: "#C98A5B", deep: "#8A5530", ink: "#120D0A" },
        volt: "#8FD3FF",
        crema: "#E8C49A",
      },
      fontFamily: {
        display: ['"Space Grotesk"', "system-ui", "sans-serif"],
        sans: ["Inter", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
        serif: ['"Instrument Serif"', "Georgia", "serif"],
      },
      maxWidth: { content: "1200px", text: "720px" },
      borderRadius: { card: "20px" },
      transitionTimingFunction: { out: "cubic-bezier(0.22, 1, 0.36, 1)" },
    },
  },
  plugins: [],
};
