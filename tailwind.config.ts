/**
 * tailwind.config.ts — Tailwind CSS configuration.
 *
 * Maps CSS custom properties (from src/index.css) to Tailwind utility classes.
 * Defines custom animations, keyframes, and extended color tokens.
 *
 * Color system:
 *   - All colors reference CSS variables in HSL format via hsl(var(--name))
 *   - This allows opacity modifiers (e.g., bg-primary/50)
 *
 * Animation system:
 *   - Entrance: fade-in, scale-in, slide-up
 *   - Feedback: shake (invalid input), check-bounce (success), pulse-glow (loading)
 *   - Micro-interaction: glow-pulse (CTA attention)
 *   - Accordion: accordion-down/up (radix collapsibles)
 *
 * Dependencies:
 *   - tailwindcss-animate → Plugin for Tailwind animation utilities
 *   - src/index.css       → CSS custom properties consumed here
 */
import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        /* ─── Core semantic colors (from CSS variables) ─── */
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
          elevated: "hsl(var(--card-elevated))",
        },

        /* ─── Extended palette ─── */
        gold: {
          DEFAULT: "hsl(var(--gold))",        // Primary amber-gold
          foreground: "hsl(var(--gold-foreground))",
          light: "hsl(var(--gold-light))",    // Lighter variant for gradients
          deep: "hsl(var(--gold-deep))",      // Darker variant for gradients
        },
        success: {
          DEFAULT: "hsl(var(--success))",      // Teal-emerald (same as accent)
          foreground: "hsl(var(--success-foreground))",
        },
        warning: {
          DEFAULT: "hsl(var(--warning))",      // Amber warning
          foreground: "hsl(var(--warning-foreground))",
        },

        /* ─── Sidebar tokens (for shadcn sidebar component) ─── */
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        /* ─── Accordion (Radix UI) ─── */
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },

        /* ─── Entrance animations ─── */
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-out": {
          "0%": { opacity: "1", transform: "translateY(0)" },
          "100%": { opacity: "0", transform: "translateY(10px)" },
        },
        "scale-in": {
          "0%": { transform: "scale(0.95)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        "slide-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },

        /* ─── Feedback animations ─── */
        /** Shake — used on invalid form inputs (see FormField.tsx) */
        "shake": {
          "0%, 100%": { transform: "translateX(0)" },
          "20%, 60%": { transform: "translateX(-6px)" },
          "40%, 80%": { transform: "translateX(6px)" },
        },
        /** Pulse glow — used on loading/processing states */
        "pulse-glow": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.6" },
        },
        /** Check bounce — used in SubscriptionSuccess.tsx */
        "check-bounce": {
          "0%": { transform: "scale(0)" },
          "50%": { transform: "scale(1.2)" },
          "100%": { transform: "scale(1)" },
        },
        /** Score fill — used in ScoreCircle.tsx for animated arc */
        "score-fill": {
          "0%": { strokeDashoffset: "440" },
          "100%": { strokeDashoffset: "var(--target-offset)" },
        },

        /* ─── Micro-interactions ─── */
        /** Glow pulse — used on primary CTA buttons for attention */
        "glow-pulse": {
          "0%, 100%": { boxShadow: "0 0 0 0 hsl(32, 80%, 48%, 0.3)" },
          "50%": { boxShadow: "0 0 0 8px hsl(32, 80%, 48%, 0)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.4s ease-out",
        "fade-out": "fade-out 0.3s ease-out",
        "scale-in": "scale-in 0.3s ease-out",
        "slide-up": "slide-up 0.5s ease-out",
        "shake": "shake 0.4s ease-in-out",
        "pulse-glow": "pulse-glow 2s ease-in-out infinite",
        "check-bounce": "check-bounce 0.5s ease-out",
        "score-fill": "score-fill 1.2s ease-out forwards",
        "glow-pulse": "glow-pulse 2s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
