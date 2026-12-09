import { motion, useReducedMotion } from 'framer-motion';
import {
  MOTION_DURATIONS,
  MOTION_EASE,
  MOTION_VIEWPORT,
} from '../../config/motion';

/**
 * Subtle viewport reveal wrapper that automatically disables motion when reduced-motion is preferred.
 */
export default function Reveal({ children, delay = 0, className = '' }) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={MOTION_VIEWPORT}
      transition={{
        duration: MOTION_DURATIONS.reveal,
        delay,
        ease: MOTION_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
