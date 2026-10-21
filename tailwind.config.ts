import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
        },
        border: "var(--border)",
        ring: "var(--ring)",
        pf: {
          bg: "rgb(var(--pf-bg) / <alpha-value>)",
          surface: {
            DEFAULT: "rgb(var(--pf-surface) / <alpha-value>)",
            2: "rgb(var(--pf-surface-2) / <alpha-value>)",
          },
          line: "rgb(var(--pf-border) / <alpha-value>)",
          content: "rgb(var(--pf-text) / <alpha-value>)",
          muted: "rgb(var(--pf-muted) / <alpha-value>)",
          accent: {
            DEFAULT: "rgb(var(--pf-accent) / <alpha-value>)",
            strong: "rgb(var(--pf-accent-strong) / <alpha-value>)",
            deep: "rgb(var(--pf-accent-deep) / <alpha-value>)",
          },
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
