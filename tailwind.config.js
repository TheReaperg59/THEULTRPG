const { fontFamily } = require("tailwindcss/defaultTheme")

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
    './*.{ts,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // Quantum UI Colors
        quantum: {
          50: '#f3f0ff',
          100: '#e9e2ff',
          200: '#d6cbff',
          300: '#b8a5ff',
          400: '#9575ff',
          500: '#7c3aed',
          600: '#6d28d9',
          700: '#5b21b6',
          800: '#4c1d95',
          900: '#3c1a78',
        },
        consciousness: {
          50: '#fef7ff',
          100: '#fdeeff',
          200: '#fddeff',
          300: '#fbbfff',
          400: '#f896ff',
          500: '#ec4899',
          600: '#db2777',
          700: '#be185d',
          800: '#9d174d',
          900: '#831843',
        },
        neural: {
          50: '#ecfeff',
          100: '#cffafe',
          200: '#a5f3fc',
          300: '#67e8f9',
          400: '#22d3ee',
          500: '#06b6d4',
          600: '#0891b2',
          700: '#0e7490',
          800: '#155e75',
          900: '#164e63',
        },
        // Gold for cosmic achievements
        gold: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", ...fontFamily.sans],
        mono: ["var(--font-mono)", ...fontFamily.mono],
        quantum: ["'Orbitron'", ...fontFamily.sans],
        consciousness: ["'Exo 2'", ...fontFamily.sans],
      },
      keyframes: {
        "accordion-down": {
          from: { height: 0 },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: 0 },
        },
        "quantum-pulse": {
          "0%, 100%": { opacity: 1, transform: "scale(1)" },
          "50%": { opacity: 0.8, transform: "scale(1.05)" },
        },
        "consciousness-flow": {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
        "neural-activity": {
          "0%, 100%": { opacity: 0.3 },
          "25%": { opacity: 0.7 },
          "50%": { opacity: 1 },
          "75%": { opacity: 0.8 },
        },
        "quantum-glow": {
          "0%, 100%": { boxShadow: "0 0 5px rgba(124, 58, 237, 0.5)" },
          "50%": { boxShadow: "0 0 20px rgba(124, 58, 237, 0.8), 0 0 30px rgba(124, 58, 237, 0.6)" },
        },
        "data-flow": {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
        "hologram": {
          "0%, 100%": { opacity: 0.8, transform: "translateY(0px)" },
          "50%": { opacity: 1, transform: "translateY(-2px)" },
        },
        "matrix-rain": {
          "0%": { transform: "translateY(-100vh)" },
          "100%": { transform: "translateY(100vh)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "quantum-pulse": "quantum-pulse 2s ease-in-out infinite",
        "consciousness-flow": "consciousness-flow 4s ease infinite",
        "neural-activity": "neural-activity 1.5s ease-in-out infinite",
        "quantum-glow": "quantum-glow 3s ease-in-out infinite",
        "data-flow": "data-flow 2s linear infinite",
        "hologram": "hologram 3s ease-in-out infinite",
        "matrix-rain": "matrix-rain 10s linear infinite",
      },
      backgroundImage: {
        'quantum-gradient': 'linear-gradient(45deg, #7c3aed, #ec4899, #06b6d4, #10b981)',
        'consciousness-gradient': 'radial-gradient(ellipse at center, rgba(124, 58, 237, 0.3) 0%, rgba(236, 72, 153, 0.2) 50%, transparent 100%)',
        'neural-pattern': 'repeating-linear-gradient(45deg, transparent, transparent 2px, rgba(124, 58, 237, 0.1) 2px, rgba(124, 58, 237, 0.1) 4px)',
        'holographic': 'linear-gradient(45deg, rgba(124, 58, 237, 0.1), rgba(236, 72, 153, 0.1), rgba(6, 182, 212, 0.1), rgba(16, 185, 129, 0.1))',
      },
      backdropBlur: {
        'ultra': '20px',
      },
      boxShadow: {
        'quantum': '0 0 20px rgba(124, 58, 237, 0.3), 0 0 40px rgba(124, 58, 237, 0.1)',
        'consciousness': '0 0 30px rgba(236, 72, 153, 0.4), 0 0 60px rgba(236, 72, 153, 0.2)',
        'neural': '0 0 25px rgba(6, 182, 212, 0.3), 0 0 50px rgba(6, 182, 212, 0.1)',
        'holographic': '0 0 15px rgba(124, 58, 237, 0.2), 0 0 30px rgba(236, 72, 153, 0.2), 0 0 45px rgba(6, 182, 212, 0.1)',
      },
      screens: {
        'xs': '475px',
        '3xl': '1600px',
        '4xl': '2000px',
        'ultrawide': '2560px',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
        '144': '36rem',
      },
      zIndex: {
        '60': '60',
        '70': '70',
        '80': '80',
        '90': '90',
        '100': '100',
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"),
    // Custom plugin for quantum effects
    function({ addUtilities, theme }) {
      const newUtilities = {
        '.quantum-text': {
          background: 'linear-gradient(45deg, #7c3aed, #ec4899, #06b6d4)',
          backgroundClip: 'text',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundSize: '200% auto',
          animation: 'consciousness-flow 3s ease infinite',
        },
        '.holographic-border': {
          background: 'linear-gradient(45deg, #7c3aed, #ec4899, #06b6d4, #10b981)',
          backgroundSize: '400% 400%',
          animation: 'consciousness-flow 4s ease infinite',
          padding: '1px',
          borderRadius: 'inherit',
        },
        '.neural-grid': {
          backgroundImage: `
            linear-gradient(rgba(124, 58, 237, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(124, 58, 237, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '20px 20px',
        },
        '.consciousness-blur': {
          backdropFilter: 'blur(10px) saturate(180%) hue-rotate(45deg)',
          WebkitBackdropFilter: 'blur(10px) saturate(180%) hue-rotate(45deg)',
        },
      }
      addUtilities(newUtilities)
    },
  ],
}