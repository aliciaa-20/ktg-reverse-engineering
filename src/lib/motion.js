// Reduced motion: pointer-driven tilt, lift and magnetic pull switch off; colour and opacity feedback stays.
export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
