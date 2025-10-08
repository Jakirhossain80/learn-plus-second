import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

const config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      container: {
        center: true,
        padding: "2rem",
        screens: { "2xl": "1400px" },
      },
      colors: {
        /* Map semantic colors to @theme tokens */
        border: "var(--color-border)",
        input: "var(--color-input, var(--color-border))",
        ring: "var(--color-ring)",
        background: "var(--color-background)",
        foreground: "var(--color-foreground)",

        destructive: {
          DEFAULT: "var(--color-destructive)",
          foreground: "var(--color-destructive-foreground, #fff)",
        },
        muted: {
          DEFAULT: "var(--color-muted)",
          foreground: "var(--color-muted-foreground)",
        },
        accent: {
          DEFAULT: "var(--color-accent)",
          foreground: "var(--color-accent-foreground)",
        },
        popover: {
          DEFAULT: "var(--color-popover)",
          foreground: "var(--color-popover-foreground)",
        },
        card: {
          DEFAULT: "var(--color-card)",
          foreground: "var(--color-card-foreground)",
        },
        sidebar: {
          DEFAULT: "var(--sidebar-background)",
          foreground: "var(--sidebar-foreground)",
          primary: "var(--sidebar-primary)",
          "primary-foreground": "var(--sidebar-primary-foreground)",
          accent: "var(--sidebar-accent)",
          "accent-foreground": "var(--sidebar-accent-foreground)",
          border: "var(--sidebar-border)",
          ring: "var(--sidebar-ring)",
        },

        /* Named palettes via tokens (defined in @theme) */
        customgreys: {
          primarybg: "var(--color-customgreys-primarybg)",
          secondarybg: "var(--color-customgreys-secondarybg)",
          darkGrey: "var(--color-customgreys-darkGrey)",
          darkerGrey: "var(--color-customgreys-darkerGrey)",
          dirtyGrey: "var(--color-customgreys-dirtyGrey)",
        },
        primary: {
          "50": "var(--color-primary-50)",
          "100": "var(--color-primary-100)",
          "200": "var(--color-primary-200)",
          "300": "var(--color-primary-300)",
          "400": "var(--color-primary-400)",
          "500": "var(--color-primary-500)",
          "600": "var(--color-primary-600)",
          "700": "var(--color-primary-700)",
          "750": "var(--color-primary-750)",
          "800": "var(--color-primary-800)",
          "900": "var(--color-primary-900)",
          "950": "var(--color-primary-950)",
          DEFAULT: "var(--color-primary-700)",
          foreground: "var(--color-white-50)",
        },
        secondary: {
          "50": "var(--color-secondary-50)",
          "100": "var(--color-secondary-100)",
          "200": "var(--color-secondary-200)",
          "300": "var(--color-secondary-300)",
          "400": "var(--color-secondary-400)",
          "500": "var(--color-secondary-500)",
          "600": "var(--color-secondary-600)",
          "700": "var(--color-secondary-700)",
          "800": "var(--color-secondary-800)",
          "900": "var(--color-secondary-900)",
          "950": "var(--color-secondary-950)",
          DEFAULT: "var(--color-secondary-700)",
          foreground: "var(--color-white-50)",
        },
        white: {
          "50": "var(--color-white-50)",
          "100": "var(--color-white-100)",
        },
        tertiary: {
          "50": "var(--color-tertiary-50)",
        },
        chart: {
          "1": "var(--chart-1)",
          "2": "var(--chart-2)",
          "3": "var(--chart-3)",
          "4": "var(--chart-4)",
          "5": "var(--chart-5)",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": { from: { height: "0" }, to: { height: "var(--radix-accordion-content-height)" } },
        "accordion-up": { from: { height: "var(--radix-accordion-content-height)" }, to: { height: "0" } },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
      fontFamily: { sans: ["var(--font-dm-sans)"] },
      fontSize: {
        xs: ["0.75rem", { lineHeight: "1rem" }],
        sm: ["0.875rem", { lineHeight: "1.25rem" }],
        md: ["1rem", { lineHeight: "1.5rem" }],
        lg: ["1.125rem", { lineHeight: "1.75rem" }],
        xl: ["1.25rem", { lineHeight: "1.75rem" }],
        "2xl": ["1.5rem", { lineHeight: "2rem" }],
      },
    },
  },
  plugins: [animate],
} satisfies Config;

export default config;
