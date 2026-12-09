import { ArrowRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  Button,
  Container,
  PageHero,
  Reveal,
  Section,
  SectionHeading,
} from '../components/ui';
import { SITE_INFO } from '../config/site';
import {
  CLIENT_SOLUTIONS,
  ENGAGEMENT_PATHWAYS,
  FOR_CLIENTS_CTA,
  FOR_CLIENTS_HERO,
  US_STAFFING_OPS,
} from '../data/forClientsData';
import usePageMetadata from '../hooks/usePageMetadata';

/**
 * Dedicated For Clients page detailing staffing, software consulting, business operations,
 * US IT staffing operations, and engagement pathways.
 */
export default function ForClientsPage() {
  usePageMetadata({
    title: 'For Clients',
    description: FOR_CLIENTS_HERO.description,
  });

  return (
    <>
      {/* 1. For Clients Hero */}
      <PageHero
        eyebrow={FOR_CLIENTS_HERO.eyebrow}
        title={FOR_CLIENTS_HERO.title}
        description={FOR_CLIENTS_HERO.description}
      >
        <Button
          to={FOR_CLIENTS_HERO.cta.to}
          variant="primary"
          size="lg"
          icon={ArrowRight}
        >
          {FOR_CLIENTS_HERO.cta.label}
        </Button>
      </PageHero>

      {/* 2. Three Divisions for Clients */}
      <Section surface="white" aria-labelledby="client-solutions-heading">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow={CLIENT_SOLUTIONS.eyebrow}
              title={CLIENT_SOLUTIONS.title}
              description={CLIENT_SOLUTIONS.description}
              headingId="client-solutions-heading"
            />
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {CLIENT_SOLUTIONS.divisions.map((division, index) => {
              const Icon = division.icon;
              return (
                <Reveal key={division.title} delay={index * 0.06} className="h-full">
                  <article className="flex h-full flex-col rounded-2xl border border-midnight-navy/10 bg-surface-light p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-orbit-cyan/40 hover:shadow-[var(--shadow-card-hover)]">
                    <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-midnight-navy text-lunar-gold">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-xl font-semibold text-midnight-navy">
                      {division.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-secondary-navy/85 sm:text-base">
                      {division.summary}
                    </p>

                    <ul className="mt-5 flex-1 space-y-2.5 border-t border-midnight-navy/10 pt-5">
                      {division.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-sm text-midnight-navy"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-orbit-cyan-dark"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      to={division.to}
                      className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-orbit-cyan-dark transition-colors hover:text-midnight-navy"
                    >
                      <span>View division details</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* 3. US IT Staffing Operations */}
      <Section surface="navy" aria-labelledby="us-staffing-ops-heading">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <SectionHeading
                eyebrow={US_STAFFING_OPS.eyebrow}
                title={US_STAFFING_OPS.title}
                description={US_STAFFING_OPS.description}
                tone="dark"
                headingId="us-staffing-ops-heading"
              />
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {US_STAFFING_OPS.capabilities.map((capability, index) => (
                <Reveal key={capability} delay={index * 0.04}>
                  <div className="flex items-center gap-3 rounded-xl border border-white/12 bg-secondary-navy/60 px-5 py-4">
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 shrink-0 rounded-full bg-lunar-gold"
                    />
                    <span className="font-display text-sm font-semibold text-white sm:text-base">
                      {capability}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* 4. Client Engagement Pathways */}
      <Section surface="light" aria-labelledby="engagement-pathways-heading">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow={ENGAGEMENT_PATHWAYS.eyebrow}
              title={ENGAGEMENT_PATHWAYS.title}
              description={ENGAGEMENT_PATHWAYS.description}
              align="center"
              headingId="engagement-pathways-heading"
            />
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ENGAGEMENT_PATHWAYS.pathways.map((pathway, index) => {
              const Icon = pathway.icon;
              return (
                <Reveal key={pathway.title} delay={index * 0.05}>
                  <div className="h-full rounded-2xl border border-midnight-navy/10 bg-white p-6 shadow-[var(--shadow-card)]">
                    <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-surface-light text-orbit-cyan-dark">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-midnight-navy">
                      {pathway.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-secondary-navy/85">
                      {pathway.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* 5. Request Talent CTA */}
      <Section surface="white" spacing="compact" aria-labelledby="for-clients-cta-heading">
        <Container>
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-midnight-navy p-8 text-white sm:p-10 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orbit-cyan">
                  {FOR_CLIENTS_CTA.eyebrow}
                </p>
                <h2
                  id="for-clients-cta-heading"
                  className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl"
                >
                  {FOR_CLIENTS_CTA.title}
                </h2>
                <p className="mt-2.5 text-base text-white/75">
                  {FOR_CLIENTS_CTA.description}
                </p>
                <p className="mt-3 text-sm text-white/80">
                  Business Desk:{' '}
                  <a
                    href={`mailto:${SITE_INFO.contact.email}`}
                    className="link-inline-dark"
                  >
                    {SITE_INFO.contact.email}
                  </a>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5">
                <Button
                  to={FOR_CLIENTS_CTA.primaryCta.to}
                  variant="primary"
                  size="lg"
                  icon={ArrowRight}
                >
                  {FOR_CLIENTS_CTA.primaryCta.label}
                </Button>
                <Button
                  to={FOR_CLIENTS_CTA.secondaryCta.to}
                  variant="secondary-dark"
                  size="lg"
                >
                  {FOR_CLIENTS_CTA.secondaryCta.label}
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
