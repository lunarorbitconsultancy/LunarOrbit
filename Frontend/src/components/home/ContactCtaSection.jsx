import { ArrowRight } from 'lucide-react';
import { FINAL_CTA_SECTION } from '../../data/homeData';
import { Button, Container, Reveal, Section } from '../ui';

/**
 * Homepage Section 8: Final Contact CTA encouraging client and candidate outreach.
 */
export default function ContactCtaSection() {
  return (
    <Section
      surface="navy"
      spacing="default"
      aria-labelledby="final-cta-heading"
      className="relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-orbit-cyan/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full border border-lunar-gold/15"
      />

      <Container size="narrow" className="relative text-center">
        <Reveal>
          <div className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-orbit-cyan">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-lunar-gold"
            />
            <span>{FINAL_CTA_SECTION.eyebrow}</span>
          </div>

          <h2
            id="final-cta-heading"
            className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            {FINAL_CTA_SECTION.title}
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
            {FINAL_CTA_SECTION.description}
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3.5 sm:flex-row sm:items-center sm:gap-4">
            <Button
              to={FINAL_CTA_SECTION.primaryCta.to}
              variant="primary"
              size="lg"
              icon={ArrowRight}
            >
              {FINAL_CTA_SECTION.primaryCta.label}
            </Button>
            <Button
              to={FINAL_CTA_SECTION.secondaryCta.to}
              variant="secondary-dark"
              size="lg"
            >
              {FINAL_CTA_SECTION.secondaryCta.label}
            </Button>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
