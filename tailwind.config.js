/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Changing to a sturdy, industrial font stack
        serif: ['Roboto Slab', 'serif'], 
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        // New industrial palette based on the banner image
        construction: {
          blue: '#0056b3',    // The main banner blue
          darkBlue: '#003366',
          yellow: '#FFD700',  // The text highlight color
          gray: '#F3F4F6',    // Concrete background look
          dark: '#111827',    // Text color
          red: '#DC2626'      // Alert/Sale color
        },
      },
      backgroundImage: {
        'industrial-pattern': "url('https://www.transparenttextures.com/patterns/concrete-wall.png')",
      }
    },
  },
  plugins: [],
}
