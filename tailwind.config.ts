import type { Config } from "tailwindcss";
export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#18251f",
        leaf: "#26734d",
        mint: "#e8f3ec",
        paper: "#f7f8f5",
      },
      boxShadow: { soft: "0 12px 35px rgba(24,37,31,.07)" },
    },
  },
  plugins: [],
} satisfies Config;
