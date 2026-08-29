/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#F2EFE9',
        graphite: '#0B0D10',
        panel: '#14171C',
        panel2: '#1B1F26',
        amber: '#FFB627',
        copper: '#C9743A',
        steel: '#5B7083',
        line: 'rgba(242,239,233,0.10)',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"IBM Plex Sans"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
