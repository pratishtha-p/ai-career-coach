/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#2F5D50",          // Forest — headings, dark surfaces, primary buttons
        moss: "#2F5D50",         // primary action — same forest identity color
        "moss-light": "#3E7364", // hover state — lighter forest
        bloom: "#C9A227",        // single accent — warm gold, used sparingly
        cloud: "#F8F5F0",        // page background — cream
        surface: "#FFFFFF",
        slate: "#5E4B43",        // warm brown — secondary/body text
        "slate-soft": "#A6907F", // lighter warm brown — muted text
        line: "#E9E1D6",         // hairline borders — soft cream
        sage: "#8FAF9B",         // success / strengths — sage green
        coral: "#D98C73",        // gaps / missing keywords — terracotta
      },
      fontFamily: {
        display: ["Cormorant Garamond", "Georgia", "serif"],
        body: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(47,93,80,0.05), 0 10px 26px -14px rgba(47,93,80,0.12)",
        lift: "0 6px 14px rgba(47,93,80,0.07), 0 22px 40px -18px rgba(47,93,80,0.16)",
        panel: "0 26px 70px -24px rgba(47,93,80,0.35)",
      },
      borderRadius: {
        "2xl": "1.375rem",
        "3xl": "2rem",
        "4xl": "2.75rem",
      },
    },
  },
  plugins: [],
}
