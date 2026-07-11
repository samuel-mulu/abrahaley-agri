// Agricultural-themed color palette
export const COLORS = {
  primary: '#1B5E20', // Deep forest green
  primaryForeground: '#FFFFFF',
  secondary: '#D4A017', // Gold
  secondaryForeground: '#1B5E20',
  accent: '#C97A4F', // Terracotta
  accentForeground: '#FFFFFF',
  background: '#F5EBE0', // Warm beige
  foreground: '#2D2D2D', // Dark charcoal
  card: '#FFFFFF', // White
  cardForeground: '#2D2D2D',
  popover: '#FFFFFF',
  popoverForeground: '#2D2D2D',
  input: '#FFFFFF',
  ring: '#1B5E20',
  border: '#E0D5CA', // Light taupe
  muted: '#E8DDD0', // Soft taupe
  mutedForeground: '#7A7A7A',
  brown: '#6D4C41', // Earth brown
  red: '#DC2626', // Red for destructive actions
} as const

// Spacing scale (in rem)
export const SPACING = {
  xs: '0.25rem',
  sm: '0.5rem',
  md: '1rem',
  lg: '1.5rem',
  xl: '2rem',
  '2xl': '3rem',
  '3xl': '4rem',
  '4xl': '5rem',
  '5xl': '6rem',
} as const

// Typography scale
export const TYPOGRAPHY = {
  h1: { size: '3.5rem', weight: 800, lineHeight: '1.1' },
  h2: { size: '2.75rem', weight: 700, lineHeight: '1.2' },
  h3: { size: '2rem', weight: 700, lineHeight: '1.3' },
  h4: { size: '1.5rem', weight: 600, lineHeight: '1.4' },
  body: { size: '1rem', weight: 400, lineHeight: '1.6' },
  small: { size: '0.875rem', weight: 400, lineHeight: '1.5' },
  caption: { size: '0.75rem', weight: 500, lineHeight: '1.4' },
} as const

// Breakpoints (in pixels)
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const

// Z-index scale
export const Z_INDEX = {
  hide: -1,
  auto: 0,
  base: 0,
  docked: 10,
  dropdown: 1000,
  sticky: 1020,
  fixed: 1030,
  modalBackdrop: 1040,
  modal: 1050,
  popover: 1060,
  tooltip: 1070,
} as const

// Animation timings
export const ANIMATION = {
  fast: '150ms',
  normal: '300ms',
  slow: '500ms',
  verySlow: '800ms',
} as const

// Border radius
export const RADIUS = {
  none: '0',
  sm: '0.375rem',
  md: '0.625rem',
  lg: '0.875rem',
  xl: '1.25rem',
  full: '9999px',
} as const

// Shadows
export const SHADOWS = {
  sm: '0 1px 2px rgba(0, 0, 0, 0.05)',
  base: '0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06)',
  md: '0 4px 6px rgba(0, 0, 0, 0.1), 0 2px 4px rgba(0, 0, 0, 0.06)',
  lg: '0 10px 15px rgba(0, 0, 0, 0.1), 0 4px 6px rgba(0, 0, 0, 0.05)',
  xl: '0 20px 25px rgba(0, 0, 0, 0.1), 0 10px 10px rgba(0, 0, 0, 0.04)',
} as const

// Product categories
export const PRODUCTS = [
  { id: 1, name: 'Coffee', slug: 'coffee', icon: '☕' },
  { id: 2, name: 'Pulses', slug: 'pulses', icon: '🫘' },
  { id: 3, name: 'Spices', slug: 'spices', icon: '🌶️' },
  { id: 4, name: 'Grains', slug: 'grains', icon: '🌾' },
  { id: 5, name: 'Oilseeds', slug: 'oilseeds', icon: '🫒' },
  { id: 6, name: 'Vegetables', slug: 'vegetables', icon: '🥕' },
  { id: 7, name: 'Herbs', slug: 'herbs', icon: '🌿' },
] as const

export type Product = (typeof PRODUCTS)[number]
