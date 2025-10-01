/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      fontFamily: {
        'serif': ['Playfair Display', 'serif'],
        'sans': ['Inter', 'sans-serif'],
      },
      colors: {
        'wedding': {
          'gold': '#D4AF37',
          'rose': '#F7E7CE',
          'cream': '#FFF8DC',
          'sage': '#9CAF88',
          'dusty': '#B8A082',
        }
      }
    },
  },
  plugins: [],
}

