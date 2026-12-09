import { motion, useReducedMotion } from 'framer-motion';
import Container from './Container';

/**
 * Reusable inner-page hero banner with subtle orbital line geometry and reduced-motion support.
 */
export default function PageHero({
  eyebrow,
  title,
  description,
  children,
  align = 'left',
}) {
  const prefersReducedMotion = useReducedMotion();
  const isCentered = align === 'center';

  return (
    <section className="relative overflow-hidden bg-midnight-navy py-16 text-white sm:py-20 lg:py-24">
      {/* Subtle orbital arc background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,rgba(21,157,209,0.12),transparent_45%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full border border-orbit-cyan/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full border border-lunar-gold/15"
      />

      <Container className="relative">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className={isCentered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}
        >
          {eyebrow && (
            <div className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-orbit-cyan">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-lunar-gold"
              />
              <span>{eyebrow}</span>
            </div>
          )}

          <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {title}
          </h1>

          {description && (
            <p className="mt-5 text-base leading-relaxed text-white/80 sm:text-lg">
              {description}
            </p>
          )}

          {children && <div className="mt-7">{children}</div>}
        </motion.div>
      </Container>
    </section>
  );
}
