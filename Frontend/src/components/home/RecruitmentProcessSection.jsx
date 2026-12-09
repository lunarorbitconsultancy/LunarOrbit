import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { MOTION_EASE, MOTION_VIEWPORT } from '../../config/motion';
import { PROCESS_SECTION } from '../../data/homeData';
import { Container, Reveal, Section, SectionHeading } from '../ui';

/**
 * Homepage Section 5: Four-stage recruitment delivery framework with scroll progress accent.
 */
export default function RecruitmentProcessSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section surface="light" aria-labelledby="process-heading">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={PROCESS_SECTION.eyebrow}
            title={PROCESS_SECTION.title}
            description={PROCESS_SECTION.description}
            align="center"
            headingId="process-heading"
          />
        </Reveal>

        <div className="relative mt-12">
          {/* Desktop scroll-triggered orbital connector track */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-10 right-10 top-1/2 hidden h-0.5 -translate-y-1/2 overflow-hidden rounded-full bg-midnight-navy/10 lg:block"
          >
            {prefersReducedMotion ? (
              <div className="h-full w-full bg-gradient-to-r from-orbit-cyan via-lunar-gold to-orbit-cyan opacity-45" />
            ) : (
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={MOTION_VIEWPORT}
                transition={{ duration: 0.75, ease: MOTION_EASE }}
                style={{ transformOrigin: 'left' }}
                className="h-full w-full bg-gradient-to-r from-orbit-cyan via-lunar-gold to-orbit-cyan opacity-45"
              />
            )}
          </div>

          <div className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_SECTION.stages.map((stage, index) => {
              const Icon = stage.icon;
              const isLast = index === PROCESS_SECTION.stages.length - 1;

              return (
                <Reveal key={stage.step} delay={index * 0.06} className="relative h-full">
                  <div className="flex h-full flex-col rounded-2xl border border-midnight-navy/10 bg-white p-6 shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:border-orbit-cyan/40 hover:shadow-[var(--shadow-card-hover)]">
                    <div className="mb-5 flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-midnight-navy text-lunar-gold">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-display text-sm font-bold tracking-wider text-orbit-cyan-dark">
                        STEP {stage.step}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-semibold text-midnight-navy">
                      {stage.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-secondary-navy/85">
                      {stage.description}
                    </p>
                  </div>

                  {!isLast && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-3 top-1/2 z-10 hidden h-6 w-6 translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-midnight-navy/10 bg-white text-orbit-cyan-dark shadow-xs lg:flex"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </div>
                  )}
                </Reveal>
              );
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
}
