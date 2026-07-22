import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        agro: {
          50: "#eef8f0",
          100: "#d8f0dd",
          500: "#28a463",
          700: "#137044",
          900: "#0f3528"
        },
        soil: "#8a5a2b"
      },
      boxShadow: {
        soft: "0 18px 60px rgba(15, 53, 40, 0.14)"
      }
    }
  },
  plugins: []
};

export default config;
