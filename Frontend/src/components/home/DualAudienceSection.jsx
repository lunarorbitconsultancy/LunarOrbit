import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { DUAL_AUDIENCE_SECTION } from '../../data/homeData';
import { Button, Container, Reveal, Section, SectionHeading } from '../ui';

/**
 * Homepage Section 6: Separate client and candidate pathways.
 */
export default function DualAudienceSection() {
  const { clientPathway, candidatePathway } = DUAL_AUDIENCE_SECTION;

  return (
    <Section surface="white" aria-labelledby="pathways-heading">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={DUAL_AUDIENCE_SECTION.eyebrow}
            title={DUAL_AUDIENCE_SECTION.title}
            description={DUAL_AUDIENCE_SECTION.description}
            align="center"
            headingId="pathways-heading"
          />
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Client Pathway */}
          <Reveal>
            <article className="flex h-full flex-col rounded-2xl border border-transparent bg-midnight-navy p-8 text-white transition-colors duration-200 hover:border-orbit-cyan/40 sm:p-10">
              <span className="inline-flex w-fit items-center rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-lunar-gold">
                {clientPathway.badge}
              </span>
              <h3 className="mt-5 font-display text-2xl font-bold text-white">
                {clientPathway.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-white/75">
                {clientPathway.description}
              </p>

              <ul className="mt-6 flex-1 space-y-2.5 border-t border-white/10 pt-6">
                {clientPathway.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-white/85">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-orbit-cyan"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Button
                  to={clientPathway.cta.to}
                  variant="primary"
                  size="lg"
                  icon={ArrowRight}
                >
                  {clientPathway.cta.label}
                </Button>
              </div>
            </article>
          </Reveal>

          {/* Candidate Pathway */}
          <Reveal delay={0.08}>
            <article className="flex h-full flex-col rounded-2xl border border-midnight-navy/12 bg-surface-light p-8 text-midnight-navy transition-colors duration-200 hover:border-orbit-cyan/40 sm:p-10">
              <span className="inline-flex w-fit items-center rounded-full border border-orbit-cyan/25 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-orbit-cyan-dark">
                {candidatePathway.badge}
              </span>
              <h3 className="mt-5 font-display text-2xl font-bold text-midnight-navy">
                {candidatePathway.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-secondary-navy/85">
                {candidatePathway.description}
              </p>

              <ul className="mt-6 flex-1 space-y-2.5 border-t border-midnight-navy/10 pt-6">
                {candidatePathway.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-secondary-navy"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-orbit-cyan-dark"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Button
                  to={candidatePathway.cta.to}
                  variant="navy"
                  size="lg"
                  icon={ArrowRight}
                >
                  {candidatePathway.cta.label}
                </Button>
              </div>
            </article>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
