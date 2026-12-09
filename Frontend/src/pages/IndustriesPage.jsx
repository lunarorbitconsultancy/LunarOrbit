import { AlertTriangle, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import {
  Button,
  Container,
  PageHero,
  Reveal,
  Section,
  SectionHeading,
  ServiceCard,
} from '../components/ui';
import {
  INDUSTRIES_CTA,
  INDUSTRIES_HERO,
  INDUSTRIES_OVERVIEW,
  INDUSTRY_SECTORS,
  RELATED_SERVICES,
} from '../data/industriesData';
import usePageMetadata from '../hooks/usePageMetadata';

/**
 * Industries page with 6 ordered sections and interactive sector challenge/solution explorer.
 */
export default function IndustriesPage() {
  usePageMetadata({
    title: 'Industries',
    description: INDUSTRIES_HERO.description,
  });

  const [selectedSectorId, setSelectedSectorId] = useState(
    INDUSTRY_SECTORS[0].id
  );
  const selectedSector =
    INDUSTRY_SECTORS.find((item) => item.id === selectedSectorId) ??
    INDUSTRY_SECTORS[0];
  const SelectedIcon = selectedSector.icon;

  return (
    <>
      {/* 1. Industries Hero */}
      <PageHero
        eyebrow={INDUSTRIES_HERO.eyebrow}
        title={INDUSTRIES_HERO.title}
        description={INDUSTRIES_HERO.description}
      />

      {/* 2. Industry Overview */}
      <Section surface="white" spacing="compact" aria-labelledby="industries-overview-heading">
        <Container>
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-8">
              <SectionHeading
                eyebrow={INDUSTRIES_OVERVIEW.eyebrow}
                title={INDUSTRIES_OVERVIEW.title}
                description={INDUSTRIES_OVERVIEW.description}
                headingId="industries-overview-heading"
              />
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-4">
              <div className="rounded-xl border border-orbit-cyan/25 bg-surface-light p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-orbit-cyan-dark">
                  Scope Note
                </p>
                <p className="mt-2 text-sm leading-relaxed text-secondary-navy">
                  {INDUSTRIES_OVERVIEW.domainNotice}
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* 3. Responsive Industry Card Grid */}
      <Section surface="light" aria-labelledby="industries-grid-heading">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="LinkedIn Solution Domains"
              title="Technology & Solution Domains"
              align="center"
              headingId="industries-grid-heading"
            />
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRY_SECTORS.map((sector, index) => {
              const Icon = sector.icon;
              return (
                <Reveal key={sector.id} delay={(index % 3) * 0.05} className="h-full">
                  <article
                    id={sector.id}
                    className="flex h-full flex-col rounded-2xl border border-midnight-navy/10 bg-white p-7 shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:border-orbit-cyan/40 hover:shadow-[var(--shadow-card-hover)]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${sector.accentBg}`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="rounded-full bg-surface-light px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-secondary-navy/80">
                        {sector.badge}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-xl font-semibold text-midnight-navy">
                      {sector.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-orbit-cyan-dark">
                      {sector.focusArea}
                    </p>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-secondary-navy/85 sm:text-base">
                      {sector.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* 4. Industry-Specific Challenges and Solutions */}
      <Section surface="white" aria-labelledby="challenges-solutions-heading">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Challenges & Approach"
              title="Addressing Domain-Specific Delivery & Hiring Needs"
              description="Select a technology domain to inspect common engineering pressures and how our divisions support them."
              headingId="challenges-solutions-heading"
            />
          </Reveal>

          <div className="mt-8">
            <div
              role="tablist"
              aria-label="Select industry sector"
              className="flex flex-wrap gap-2"
            >
              {INDUSTRY_SECTORS.map((sector) => {
                const isSelected = sector.id === selectedSector.id;
                return (
                  <button
                    key={sector.id}
                    id={`${sector.id}-tab`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`${sector.id}-panel`}
                    onClick={() => setSelectedSectorId(sector.id)}
                    className={`cursor-pointer rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                      isSelected
                        ? 'bg-midnight-navy text-white shadow-xs'
                        : 'border border-midnight-navy/12 bg-surface-light text-secondary-navy hover:border-orbit-cyan/40 hover:text-midnight-navy'
                    }`}
                  >
                    {sector.title}
                  </button>
                );
              })}
            </div>

            <div
              id={`${selectedSector.id}-panel`}
              role="tabpanel"
              aria-labelledby={`${selectedSector.id}-tab`}
              className="mt-6 rounded-2xl border border-midnight-navy/10 bg-surface-light p-6 sm:p-8"
            >
              <div className="mb-6 flex flex-wrap items-center gap-3 border-b border-midnight-navy/10 pb-5">
                <div
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-lg ${selectedSector.accentBg}`}
                >
                  <SelectedIcon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-midnight-navy">
                    {selectedSector.title}
                  </h3>
                  <p className="text-xs font-medium text-orbit-cyan-dark">
                    {selectedSector.focusArea} &bull; {selectedSector.badge}
                  </p>
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-xl border border-midnight-navy/10 bg-white p-6">
                  <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-secondary-navy">
                    <AlertTriangle
                      className="h-4 w-4 text-lunar-gold"
                      aria-hidden="true"
                    />
                    <span>Typical Challenge</span>
                  </div>
                  <p className="text-sm leading-relaxed text-secondary-navy/90 sm:text-base">
                    {selectedSector.challenge}
                  </p>
                </div>

                <div className="rounded-xl border border-midnight-navy/10 bg-white p-6">
                  <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-orbit-cyan-dark">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>Lunar Orbit Approach</span>
                  </div>
                  <p className="text-sm leading-relaxed text-secondary-navy/90 sm:text-base">
                    {selectedSector.solution}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* 5. Related Staffing Services */}
      <Section surface="navy" aria-labelledby="related-services-heading">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow={RELATED_SERVICES.eyebrow}
              title={RELATED_SERVICES.title}
              description={RELATED_SERVICES.description}
              tone="dark"
              headingId="related-services-heading"
            />
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {RELATED_SERVICES.items.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05} className="h-full">
                <ServiceCard
                  icon={item.icon}
                  title={item.title}
                  description={item.description}
                  to={item.to}
                  linkLabel="View service"
                  tone="dark"
                />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* 6. Contact CTA */}
      <Section surface="white" spacing="compact" aria-labelledby="industries-cta-heading">
        <Container>
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-midnight-navy/10 bg-surface-light p-8 sm:p-10 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orbit-cyan-dark">
                  {INDUSTRIES_CTA.eyebrow}
                </p>
                <h2
                  id="industries-cta-heading"
                  className="mt-2 font-display text-2xl font-bold text-midnight-navy sm:text-3xl"
                >
                  {INDUSTRIES_CTA.title}
                </h2>
                <p className="mt-2.5 text-base text-secondary-navy/85">
                  {INDUSTRIES_CTA.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5">
                <Button
                  to={INDUSTRIES_CTA.primaryCta.to}
                  variant="primary"
                  size="lg"
                  icon={ArrowRight}
                >
                  {INDUSTRIES_CTA.primaryCta.label}
                </Button>
                <Button
                  to={INDUSTRIES_CTA.secondaryCta.to}
                  variant="secondary"
                  size="lg"
                >
                  {INDUSTRIES_CTA.secondaryCta.label}
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
