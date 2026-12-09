import { ArrowRight, Check } from 'lucide-react';
import { INTRO_CONTENT } from '../../data/homeData';
import { Button, Container, Reveal, Section, SectionHeading } from '../ui';

/**
 * Homepage Section 1: Company Introduction with About Us link.
 */
export default function CompanyIntroSection() {
  return (
    <Section surface="white" aria-labelledby="intro-heading">
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              eyebrow={INTRO_CONTENT.eyebrow}
              title={INTRO_CONTENT.title}
              headingId="intro-heading"
            />
            <div className="mt-7">
              <Button
                to={INTRO_CONTENT.cta.to}
                variant="secondary"
                icon={ArrowRight}
              >
                {INTRO_CONTENT.cta.label}
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="space-y-5 lg:col-span-7">
            {INTRO_CONTENT.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-base leading-relaxed text-secondary-navy/90 sm:text-lg"
              >
                {paragraph}
              </p>
            ))}

            <ul className="mt-6 grid gap-3 border-t border-midnight-navy/10 pt-6 sm:grid-cols-3">
              {INTRO_CONTENT.pillars.map((pillar) => (
                <li
                  key={pillar}
                  className="flex items-start gap-2.5 text-sm font-medium text-midnight-navy"
                >
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-surface-light text-orbit-cyan-dark">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>{pillar}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
