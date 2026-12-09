/**
 * Centralized Framer Motion configuration for Lunar Orbit Consultancy.
 * Keeps easing, durations, and viewport thresholds consistent across all pages.
 */

export const MOTION_EASE = [0.22, 1, 0.36, 1];

export const MOTION_VIEWPORT = {
  once: true,
  amount: 0.15,
};

export const MOTION_DURATIONS = {
  fast: 0.18,
  base: 0.32,
  reveal: 0.42,
};

export const PAGE_TRANSITION = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.26, ease: MOTION_EASE },
};
