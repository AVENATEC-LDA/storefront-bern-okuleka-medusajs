import localFont from "next/font/local";

export const bernSans = localFont({
  src: [
    { path: "./fonts/bern-sans-regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/bern-sans-medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/bern-sans-semibold.woff2", weight: "600", style: "normal" },
    { path: "./fonts/bern-sans-bold.woff2", weight: "700", style: "normal" }
  ],
  variable: "--font-bern-sans",
  display: "swap",
  fallback: ["Segoe UI", "Arial", "sans-serif"],
  preload: true
});

