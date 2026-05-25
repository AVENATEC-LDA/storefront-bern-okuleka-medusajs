import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          pink: "#290c0c",
          coral: "#290c0c",
          hover: "#d1abab",
          ink: "#212121",
          muted: "#787878",
          line: "#ededed",
          soft: "#f7f7f7",
          blush: "#f9e9ea",
          wine: "#290c0c",
          rose: "#d1abab",
          champagne: "#fbf4f1",
          cream: "#fffaf7",
          cocoa: "#3a2720",
          mist: "#f6eeee"
        }
      },
      borderRadius: {
        sm: "6px",
        md: "8px",
        lg: "10px",
        xl: "14px",
        "2xl": "18px"
      },
      fontFamily: {
        sans: ["var(--font-bern-sans)", "Segoe UI", "ui-sans-serif", "system-ui"]
      },
      boxShadow: {
        soft: "0 12px 30px rgba(0, 0, 0, 0.08)",
        card: "0 10px 24px rgba(41, 12, 12, 0.08)",
        floating: "0 18px 45px rgba(41, 12, 12, 0.14)",
        modal: "0 28px 80px rgba(41, 12, 12, 0.22)",
        inset: "inset 0 1px 0 rgba(255, 255, 255, 0.65)"
      }
    }
  },
  plugins: []
};

export default config;
