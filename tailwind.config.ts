import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        pixel: ["'Press Start 2P'", "'Silkscreen'", "monospace"],
        silkscreen: ["'Silkscreen'", "monospace"],
        cyber: ["'Share Tech Mono'", "'Orbitron'", "monospace"],
        futuristic: ["'Orbitron'", "monospace"],
        spacemono: ["'Space Mono'", "monospace"],
        retro: ["'Righteous'", "'Shrikhand'", "cursive"],
        shrikhand: ["'Shrikhand'", "cursive"],
        pop: ["'Bangers'", "'Bungee'", "cursive"],
        bungee: ["'Bungee'", "cursive"],
        editorial: ["'Bodoni Moda'", "'Playfair Display'", "serif"],
        playfair: ["'Playfair Display'", "serif"],
        cormorant: ["'Cormorant Garamond'", "serif"],
        victorian: ["'Cinzel Decorative'", "serif"],
        handwritten: ["'Caveat'", "cursive"],
        kalam: ["'Kalam'", "cursive"],
        marker: ["'Permanent Marker'", "cursive"],
        graffiti: ["'Sedgwick Ave'", "'Permanent Marker'", "cursive"],
        y2k: ["'Syne'", "sans-serif"],
        swiss: ["'Inter'", "Helvetica", "Arial", "sans-serif"],
        aurora: ["'Plus Jakarta Sans'", "sans-serif"],
      },
      animation: {
        "float-slow": "float 8s ease-in-out infinite",
        "glitch-jitter": "glitch 2s infinite steps(2)",
        "scanline-sweep": "scanline 6s linear infinite",
        "spin-slow": "spin 25s linear infinite",
        "pulse-glow": "pulseGlow 3s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-15px)" },
        },
        glitch: {
          "0%": { transform: "translate(0)" },
          "20%": { transform: "translate(-3px, 2px)" },
          "40%": { transform: "translate(-2px, -2px)" },
          "60%": { transform: "translate(3px, 1px)" },
          "80%": { transform: "translate(1px, -1px)" },
          "100%": { transform: "translate(0)" },
        },
        scanline: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(1000%)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.5", filter: "brightness(100%)" },
          "50%": { opacity: "0.9", filter: "brightness(140%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
