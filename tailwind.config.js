/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(210 70% 50%)',
        accent: 'hsl(140 50% 50%)',
        bg: 'hsl(210 20% 98%)',
        surface: 'hsl(210 20% 100%)',
        textPrimary: 'hsl(210 15% 25%)',
        textSecondary: 'hsl(210 15% 45%)',
      },
      boxShadow: {
        card: '0 4px 12px hsla(0, 0%, 0%, 0.08)',
      },
      borderRadius: {
        sm: '6px',
        md: '10px',
        lg: '16px',
      },
      spacing: {
        sm: '8px',
        md: '12px',
        lg: '20px',
      },
    },
  },
  plugins: [],
}