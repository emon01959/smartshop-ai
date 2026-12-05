import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: "#635BFF", dark: "#5145E5", soft: "#F0EFFF" },
      },
      fontFamily: {
        sans: ["Inter", "Arial", "sans-serif"],
      },
      boxShadow: {
        card: "0 8px 30px rgba(22, 34, 66, 0.06)",
      },
    },
  },
  plugins: [],
};
export default config;
