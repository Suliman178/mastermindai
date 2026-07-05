import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Surfaces
        night: "#1A1530", // main dark background + dark text
        obsidian: "#13101F", // deepest dark — footer + hero
        cloud: "#F9F7FB", // off-white light sections
        // Accents
        gold: "#D4AF6A", // primary accent — ALL main CTAs
        violet: "#8B7BFF", // secondary accent — links, tags, decorative
        muted: "#6B6880", // muted text on light backgrounds
        // Course identity colors
        course: {
          chatgpt: "#3FAE82",
          claude: "#D9A441",
          midjourney: "#8B7BD8",
          gemini: "#5B9BD5",
        },
      },
      fontFamily: {
        // The next/font variables already carry the properly-quoted family name
        // (incl. an auto-generated fallback). We deliberately do NOT add a bare
        // "Source Serif 4" here — the numeric token would make the whole
        // font-family declaration invalid CSS and silently drop it.
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        label: "0.2em",
      },
      maxWidth: {
        reading: "42rem",
      },
      boxShadow: {
        card: "0 1px 3px rgba(26,21,48,0.06), 0 12px 32px -12px rgba(26,21,48,0.12)",
        "card-hover":
          "0 2px 6px rgba(26,21,48,0.08), 0 24px 48px -16px rgba(26,21,48,0.22)",
      },
      keyframes: {
        "fade-in": {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.5s ease-out both",
      },
      typography: ({ theme }: { theme: (path: string) => string }) => ({
        mastermind: {
          css: {
            "--tw-prose-body": theme("colors.night"),
            "--tw-prose-headings": theme("colors.night"),
            "--tw-prose-bold": theme("colors.night"),
            "--tw-prose-links": theme("colors.night"),
            "--tw-prose-quotes": theme("colors.night"),
            "--tw-prose-bullets": theme("colors.gold"),
            "--tw-prose-counters": theme("colors.gold"),
            "--tw-prose-hr": "rgba(26,21,48,0.10)",
            "--tw-prose-quote-borders": theme("colors.gold"),
            "--tw-prose-th-borders": "rgba(26,21,48,0.15)",
            "--tw-prose-td-borders": "rgba(26,21,48,0.08)",
            maxWidth: "none",
            fontSize: "1.0625rem",
            lineHeight: "1.8",
            h1: { fontFamily: theme("fontFamily.serif").toString() },
            h2: {
              fontFamily: theme("fontFamily.serif").toString(),
              fontWeight: "600",
              marginTop: "2.25em",
            },
            h3: {
              fontFamily: theme("fontFamily.serif").toString(),
              fontWeight: "600",
            },
            blockquote: {
              fontStyle: "normal",
              fontFamily: theme("fontFamily.serif").toString(),
              backgroundColor: "rgba(212,175,106,0.08)",
              borderRadius: "0.5rem",
              padding: "1rem 1.5rem",
            },
            "blockquote p:first-of-type::before": { content: "none" },
            "blockquote p:last-of-type::after": { content: "none" },
            code: {
              backgroundColor: "rgba(139,123,255,0.12)",
              color: theme("colors.night"),
              padding: "0.15em 0.4em",
              borderRadius: "0.3rem",
              fontWeight: "500",
            },
            "code::before": { content: "none" },
            "code::after": { content: "none" },
            table: { fontSize: "0.95rem" },
            thead: { borderBottomColor: "rgba(26,21,48,0.15)" },
          },
        },
      }),
    },
  },
  plugins: [typography],
};
export default config;
