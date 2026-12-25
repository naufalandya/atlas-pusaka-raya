/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        garuda: {
          50: '#fffbeb',
          100: '#fef3c7',
          500: '#d97706',
          600: '#b45309',
          700: '#92400e',
          900: '#78350f',
        },
        merah: {
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c',
          900: '#7f1d1d',
        },
        batik: {
          deep: '#0f172a',
          surface: '#1e293b',
          card: '#182234',
          border: '#334155',
          gold: '#f59e0b',
        },

        // Katalog Induk — token pewarna alam, mengikuti tema lewat CSS variable.
        mori: 'var(--mori)',
        kertas: 'var(--kertas)',
        'kertas-2': 'var(--kertas-2)',
        tinta: 'var(--tinta)',
        'tinta-2': 'var(--tinta-2)',
        abu: 'var(--abu)',
        garis: 'var(--garis)',
        'garis-2': 'var(--garis-2)',
        nila: 'var(--nila)',
        'nila-2': 'var(--nila-2)',
        'nila-soft': 'var(--nila-soft)',
        soga: 'var(--soga)',
        'soga-soft': 'var(--soga-soft)',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        serif: ['Newsreader', '"Playfair Display"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      }
    },
  },
  plugins: [],
}
