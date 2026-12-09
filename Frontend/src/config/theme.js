/**
 * Centralized brand colors and design tokens for Lunar Orbit Consultancy.
 * Keep in sync with CSS custom properties in src/styles/global.css.
 */
export const BRAND_COLORS = {
  midnightNavy: '#030B2B',
  lunarGold: '#F6B91A',
  orbitCyan: '#159DD1',
  white: '#FFFFFF',
  lightBackground: '#F4F7FB',
  secondaryNavy: '#263650',
};

export const DESIGN_TOKENS = {
  colors: BRAND_COLORS,
  typography: {
    displayFont: '"Plus Jakarta Sans", system-ui, -apple-system, sans-serif',
    bodyFont: '"Inter", system-ui, -apple-system, sans-serif',
  },
  layout: {
    maxContainerWidth: '1280px',
    sectionPaddingY: {
      compact: '3rem',
      default: '5rem',
      spacious: '6.5rem',
    },
  },
  radii: {
    control: '0.5rem',
    card: '0.875rem',
    pill: '9999px',
  },
  shadows: {
    card: '0 4px 20px -2px rgba(3, 11, 43, 0.06)',
    cardHover: '0 12px 32px -4px rgba(3, 11, 43, 0.12)',
  },
  motion: {
    defaultDuration: 0.35,
    defaultEase: [0.22, 1, 0.36, 1],
  },
};

export default DESIGN_TOKENS;
