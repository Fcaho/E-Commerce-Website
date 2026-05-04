/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}', './public/index.html'],
  theme: {
    extend: {
      colors: {
        /* Mountain Essence palette */
        'me-dark':      '#071f17',
        'me-primary':   '#0f3d2e',
        'me-secondary': '#1a6b4a',
        'me-mid':       '#2d9e6b',
        'me-gold':      '#c9a227',
        'me-gold-light':'#e8c547',
        'me-bg':        '#f4faf7',
        'me-card':      '#ffffff',
        /* keep old aliases for backward compat */
        'brand-primary':   '#0f3d2e',
        'brand-secondary': '#1a6b4a',
        'brand-accent':    '#c9a227',
        'brand-brown':     '#2d9e6b',
        'bg-light':        '#f4faf7',
      },
      fontFamily: {
        poppins:  ['Poppins', 'sans-serif'],
        playfair: ['Playfair Display', 'serif'],
        inter:    ['Inter', 'sans-serif'],
      },
      animation: {
        'fade-in-up':    'fadeInUp 0.8s ease-out forwards',
        'fade-in-down':  'fadeInDown 0.8s ease-out forwards',
        'slide-in-left': 'slideInLeft 0.8s ease-out forwards',
        'slide-in-right':'slideInRight 0.8s ease-out forwards',
        'scale-in':      'scaleIn 0.6s ease-out forwards',
        'badge-pulse':   'badgePulse 2s infinite',
        'glow-pulse':    'glowPulse 2s infinite',
        float:           'float 3s ease-in-out infinite',
        shimmer:         'shimmer 3s linear infinite',
        'mountain-rise': 'mountainRise 0.9s ease-out forwards',
      },
      keyframes: {
        fadeInUp: {
          from: { opacity: 0, transform: 'translateY(30px)' },
          to:   { opacity: 1, transform: 'translateY(0)' },
        },
        fadeInDown: {
          from: { opacity: 0, transform: 'translateY(-30px)' },
          to:   { opacity: 1, transform: 'translateY(0)' },
        },
        slideInLeft: {
          from: { opacity: 0, transform: 'translateX(-50px)' },
          to:   { opacity: 1, transform: 'translateX(0)' },
        },
        slideInRight: {
          from: { opacity: 0, transform: 'translateX(50px)' },
          to:   { opacity: 1, transform: 'translateX(0)' },
        },
        scaleIn: {
          from: { opacity: 0, transform: 'scale(0.8)' },
          to:   { opacity: 1, transform: 'scale(1)' },
        },
        badgePulse: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(201,162,39,0.7)' },
          '50%':       { boxShadow: '0 0 0 10px rgba(201,162,39,0)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 8px rgba(201,162,39,0.3)' },
          '50%':       { boxShadow: '0 0 20px rgba(201,162,39,0.7)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':       { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        mountainRise: {
          from: { opacity: 0, transform: 'translateY(20px) scale(0.95)' },
          to:   { opacity: 1, transform: 'translateY(0) scale(1)' },
        },
      },
      backgroundImage: {
        'mountain-gradient': 'linear-gradient(135deg, #071f17 0%, #0f3d2e 50%, #0d3326 100%)',
        'gold-gradient':     'linear-gradient(135deg, #c9a227 0%, #e8c547 50%, #c9a227 100%)',
        'hero-gradient':     'linear-gradient(135deg, #071f17 0%, #0f3d2e 40%, #1a6b4a 80%, #0d3326 100%)',
      },
    },
  },
  plugins: [],
};
