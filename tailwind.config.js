/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          purple: {
            DEFAULT: '#5424A8',
            light: '#7A4FCE',
            dark: '#3D1A7E',
            soft: '#F5F0FC',
          },
          orange: {
            DEFAULT: '#FF8A24',
            light: '#FFB067',
            dark: '#E06E00',
            soft: '#FFF3E8',
          },
          ink: '#25212D',
          inkLight: '#6B6478',
        },
        surface: '#F5F0FC',
        white: '#FFFFFF',
      },
      fontFamily: {
        display: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 4px 24px rgba(84,36,168,0.10)',
        card: '0 2px 12px rgba(37,33,45,0.07)',
        story: '0 4px 16px rgba(84,36,168,0.15)',
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      },
    },
  },
  plugins: [],
}
