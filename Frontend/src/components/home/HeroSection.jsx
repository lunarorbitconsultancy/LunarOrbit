import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useRef } from 'react';
import { HERO_CONTENT } from '../../data/homeData';
import { Button, Container } from '../ui';
import OrbitalVisual from './OrbitalVisual';

/**
 * Homepage Hero section featuring executive typography, dual CTAs, and orbital visual.
 */
export default function HeroSection() {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 36]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-midnight-navy text-white"
    >
      {/* Subtle atmospheric backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_30%,rgba(21,157,209,0.12),transparent_48%),radial-gradient(circle_at_15%_80%,rgba(246,185,26,0.06),transparent_40%)]"
      />

      <Container className="relative py-16 sm:py-20 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Content Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-orbit-cyan">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-lunar-gold"
              />
              <span>{HERO_CONTENT.eyebrow}</span>
            </div>

            <h1
              id="hero-heading"
              className="font-display text-3xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]"
            >
              {HERO_CONTENT.headline}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
              {HERO_CONTENT.supportingCopy}
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4">
              <Button
                to={HERO_CONTENT.primaryCta.to}
                variant="primary"
                size="lg"
                icon={ArrowRight}
              >
                {HERO_CONTENT.primaryCta.label}
              </Button>
              <Button
                to={HERO_CONTENT.secondaryCta.to}
                variant="secondary-dark"
                size="lg"
              >
                {HERO_CONTENT.secondaryCta.label}
              </Button>
            </div>

            {/* Subtle Focus Highlights */}
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-6 text-xs font-medium tracking-wide text-white/70 sm:text-sm">
              {HERO_CONTENT.highlights.map((item) => (
                <div key={item} className="inline-flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-orbit-cyan"
                  />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Visual Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            style={prefersReducedMotion ? undefined : { y: parallaxY }}
            className="lg:col-span-5"
          >
            <OrbitalVisual />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
