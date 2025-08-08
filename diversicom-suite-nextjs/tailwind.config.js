
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { brand: { navy: "#0E2C5A", red: "#7A0E17", gray: "#f5f7fb" } }, boxShadow:{ soft:"0 8px 30px rgba(0,0,0,0.06)" } } },
  plugins: [],
};
