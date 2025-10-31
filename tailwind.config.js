
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        customBg: '#c29e5f',   // Define your custom color name and its value
        customGreen: '#10B981',
        custombrown:'#362119' ,
        customgray:'#f2f1ed',
        customGray: {
          light: '#f5f5f5',    // You can define color shades as an object
          DEFAULT: '#6b7280',  // The default shade
          dark: '#374151',
        },
      },
      fontFamily: {
        roboto: ['Roboto', 'sans-serif'],  // Custom font (e.g., Roboto)
        customFont: ['"Your Custom Font"', 'sans-serif'], // For other custom fonts
      },
    },
  },
  plugins: [
    
  ],
}