/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#131C26", soft: "#2A3644", mute: "#5F6B7A" },
        paper: { DEFAULT: "#F3EFE6", deep: "#EAE4D6" },
        card: "#FFFDF8",
        line: { DEFAULT: "#DDD5C4", soft: "#E9E2D2" },
        pipe: { DEFAULT: "#E4571B", deep: "#C64410", soft: "#FBEADD", ring: "#F59A6C" },
        steel: { DEFAULT: "#275E7B", soft: "#E2EEF4" },
        ok: { DEFAULT: "#1E7F4F", soft: "#E1F2E8" },
        warn: { DEFAULT: "#A8650A", soft: "#FBF0D9" },
        danger: { DEFAULT: "#B3362B", soft: "#F9E5E2" },
        info: { DEFAULT: "#1D5FC2", soft: "#E4EDFB" }
      },
      fontFamily: {
        sans: ["Manrope", "system-ui", "Segoe UI", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "Consolas", "monospace"]
      },
      boxShadow: {
        card: "0 1px 2px rgba(19,28,38,.06), 0 8px 24px -12px rgba(19,28,38,.18)",
        lift: "0 2px 4px rgba(19,28,38,.08), 0 16px 40px -16px rgba(19,28,38,.28)"
      },
      keyframes: {
        rise: { "0%": { opacity: "0", transform: "translateY(14px)" }, "100%": { opacity: "1", transform: "translateY(0)" } },
        pulseRing: { "0%,100%": { boxShadow: "0 0 0 0 rgba(228,87,27,.45)" }, "50%": { boxShadow: "0 0 0 9px rgba(228,87,27,0)" } }
      },
      animation: {
        rise: "rise .55s cubic-bezier(.22,.8,.36,1) both",
        pulseRing: "pulseRing 2s ease-out infinite"
      }
    }
  },
  plugins: []
};