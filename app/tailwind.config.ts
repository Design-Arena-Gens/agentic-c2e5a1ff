import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "#0A1D3C",
        midnight: "#071229",
        gold: "#C8A968",
        ivory: "#F5F2EA",
        slate: "#5A677A",
      },
      fontFamily: {
        display: ["var(--font-playfair)"],
        body: ["var(--font-inter)"],
      },
      boxShadow: {
        "inner-gold": "inset 0 1px 0 0 rgba(255, 255, 255, 0.1)",
        "outline-gold": "0 0 0 1px rgba(200, 169, 104, 0.4)",
      },
      backgroundImage: {
        "grain-overlay":
          "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.08) 0, rgba(255,255,255,0) 60%), radial-gradient(circle at 80% 0%, rgba(255,255,255,0.05) 0, rgba(255,255,255,0) 55%)",
      },
      container: {
        center: true,
        padding: {
          DEFAULT: "1.5rem",
          lg: "3rem",
          "2xl": "5rem",
        },
      },
    },
  },
  plugins: [],
};
export default config;
