import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Core monochrome system
        primary: {
          DEFAULT: "var(--color-primary)",
          hover: "var(--color-primary-hover)",
        },
        "on-primary": "var(--color-on-primary)",
        accent: "var(--color-accent-magenta)",
        "accent-magenta": "var(--color-accent-magenta)",
        success: "var(--color-semantic-success)",
        "semantic-success": "var(--color-semantic-success)",
        warning: "var(--color-warning)",
        danger: "var(--color-danger)",
        canvas: "var(--color-canvas)",
        "inverse-canvas": "var(--color-inverse-canvas)",
        "surface-soft": "var(--color-surface-soft)",
        hairline: "var(--color-hairline)",
        "hairline-soft": "var(--color-hairline-soft)",
        ink: "var(--color-ink)",
        "inverse-ink": "var(--color-inverse-ink)",
        "on-inverse-soft": "var(--color-on-inverse-soft)",
        "overlay-scrim": "var(--color-overlay-scrim)",

        // Signature pastel color blocks
        "block-lime": "var(--color-block-lime)",
        "block-lilac": "var(--color-block-lilac)",
        "block-cream": "var(--color-block-cream)",
        "block-mint": "var(--color-block-mint)",
        "block-pink": "var(--color-block-pink)",
        "block-coral": "var(--color-block-coral)",
        "block-navy": "var(--color-block-navy)",

        // Legacy semantic aliases kept for secondary routes
        bg: "var(--color-bg)",
        surface: "var(--color-surface)",
        border: "var(--color-border)",
        "text-primary": "var(--color-text-primary)",
        "text-secondary": "var(--color-text-secondary)",
      },
      fontFamily: {
        sans: [
          "var(--font-inter)",
          "Inter",
          "SF Pro Display",
          "system-ui",
          "Helvetica",
          "sans-serif",
        ],
        mono: [
          "var(--font-jetbrains-mono)",
          "JetBrains Mono",
          "SF Mono",
          "Menlo",
          "monospace",
        ],
      },
      borderRadius: {
        xs: "2px",
        sm: "6px",
        md: "8px",
        lg: "24px",
        xl: "32px",
        card: "24px",
        pill: "50px",
      },
      spacing: {
        hair: "1px",
        section: "96px",
      },
      screens: {
        xs: "480px",
        sm: "560px",
        md: "768px",
        tablet: "960px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1440px",
      },
      maxWidth: {
        content: "1280px",
      },
      boxShadow: {
        soft: "0 4px 16px rgba(0, 0, 0, 0.06)",
      },
    },
  },
  plugins: [],
};

export default config;
