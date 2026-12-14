import type { Config } from "tailwindcss";

// Theme colours are CSS variables, so dark and light modes switch automatically.
const themed = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: themed("bg"),
        fg: themed("fg"),
        card: themed("card"),
        muted: themed("muted"),
        brand: "#795BFF",       // Electric Violet
        lavender: "#B9A6FF",
        navy: "#11152D",        // Midnight Navy
        slate: "#252B49",       // Deep Slate
        soft: "#F5F5FF",        // Soft White
      },
      fontFamily: {
        heading: ["var(--font-heading)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        drift: {
          "0%, 100%": { transform: "translate(0,0) scale(1)" },
          "50%": { transform: "translate(40px,-30px) scale(1.08)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeSpin: {
          "0%": { opacity: "0", transform: "rotate(-90deg) scale(0.6)" },
          "100%": { opacity: "1", transform: "rotate(0) scale(1)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        drift: "drift 18s ease-in-out infinite",
        shimmer: "shimmer 4s linear infinite",
        fadeUp: "fadeUp 0.7s ease both",
        fadeSpin: "fadeSpin 0.5s ease",
      },
    },
  },
  plugins: [],
};
export default config;
