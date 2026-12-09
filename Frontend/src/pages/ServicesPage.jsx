import { ArrowRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import FaqAccordion from '../components/services/FaqAccordion';
import {
  Button,
  Container,
  PageHero,
  Reveal,
  Section,
  SectionHeading,
} from '../components/ui';
import { ROUTES } from '../config/site';
import {
  BUSINESS_DIVISIONS,
  DELIVERY_APPROACH,
  SERVICE_BENEFITS,
  SERVICES_CTA,
  SERVICES_FAQ,
  SERVICES_HERO,
  SERVICES_OVERVIEW,
} from '../data/servicesData';

/**
 * Reusable division card displaying distinct accent styling, offerings list, and optional domains.
 */
function DivisionSectionCard({ division }) {
  const Icon = division.icon;

  return (
    <article
      id={division.id}
      className="flex h-full flex-col rounded-2xl border border-midnight-navy/10 bg-white p-7 shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:border-orbit-cyan/40 hover:shadow-[var(--shadow-card-hover)] sm:p-8"
    >
      <div className="flex items-start justify-between gap-4">
        <div
          className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${division.accentBg}`}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <span className="rounded-full bg-surface-light px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-secondary-navy/80">
          {division.tag}
        </span>
      </div>

      <h3 className="mt-5 font-display text-xl font-semibold text-midnight-navy sm:text-2xl">
        {division.title}
      </h3>

      <p className="mt-3 text-sm leading-relaxed text-secondary-navy/85 sm:text-base">
        {division.summary}
      </p>

      <ul className="mt-5 grid flex-1 gap-2 border-t border-midnight-navy/10 pt-5 sm:grid-cols-2">
        {division.offerings.map((item) => (
          <li
            key={item}
            className="flex items-start gap-2 text-sm text-midnight-navy"
          >
            <Check
              className="mt-0.5 h-4 w-4 shrink-0 text-orbit-cyan-dark"
              aria-hidden="true"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      {division.domains?.length > 0 && (
        <div className="mt-5 border-t border-midnight-navy/10 pt-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-orbit-cyan-dark">
            Technology Domains
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {division.domains.map((domain) => (
              <span
                key={domain}
                className="rounded-md bg-surface-light px-2.5 py-1 text-xs font-medium text-midnight-navy"
              >
                {domain}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="mt-6 flex flex-col gap-3 border-t border-midnight-navy/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-snug text-secondary-navy/75">
          <span className="font-semibold text-midnight-navy">Best for: </span>
          {division.idealFor}
        </p>

        <Link
          to={`${ROUTES.contact}?intent=request-talent&service=${encodeURIComponent(division.id)}`}
          className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-orbit-cyan-dark transition-colors hover:text-midnight-navy"
        >
          <span>Enquire</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

/**
 * Complete Services page showcasing Lunar Orbit Consultancy's three business divisions.
 */
export default function ServicesPage() {
  return (
    <>
      {/* 1. Services Hero */}
      <PageHero
        eyebrow={SERVICES_HERO.eyebrow}
        title={SERVICES_HERO.title}
        description={SERVICES_HERO.description}
      >
        <Button
          to={SERVICES_HERO.cta.to}
          variant="primary"
          size="lg"
          icon={ArrowRight}
        >
          {SERVICES_HERO.cta.label}
        </Button>
      </PageHero>

      {/* 2. Service Overview */}
      <Section surface="white" spacing="compact" aria-labelledby="services-overview-heading">
        <Container>
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <SectionHeading
                eyebrow={SERVICES_OVERVIEW.eyebrow}
                title={SERVICES_OVERVIEW.title}
                description={SERVICES_OVERVIEW.description}
                headingId="services-overview-heading"
              />
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-5">
              <div className="rounded-xl border border-midnight-navy/10 bg-surface-light p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-orbit-cyan-dark">
                  Jump to Division
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {BUSINESS_DIVISIONS.map((division) => (
                    <a
                      key={division.id}
                      href={`#${division.id}`}
                      className="rounded-lg border border-midnight-navy/12 bg-white px-3 py-1.5 text-xs font-medium text-midnight-navy transition-colors hover:border-orbit-cyan hover:text-orbit-cyan-dark"
                    >
                      {division.title}
                    </a>
                  ))}
                </div>
                <p className="mt-3 text-xs text-secondary-navy/75">
                  {SERVICES_OVERVIEW.note}
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* 3. Business Divisions & Offerings */}
      <Section surface="light" aria-labelledby="service-divisions-heading">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Core Capabilities"
              title="Three Divisions & US Staffing Operations"
              align="center"
              headingId="service-divisions-heading"
            />
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-2 lg:gap-8">
            {BUSINESS_DIVISIONS.map((division, index) => (
              <Reveal key={division.id} delay={(index % 2) * 0.06} className="h-full">
                <DivisionSectionCard division={division} />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* 4. Service Benefits */}
      <Section surface="white" aria-labelledby="service-benefits-heading">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow={SERVICE_BENEFITS.eyebrow}
              title={SERVICE_BENEFITS.title}
              description={SERVICE_BENEFITS.description}
              headingId="service-benefits-heading"
            />
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICE_BENEFITS.items.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <Reveal key={benefit.title} delay={index * 0.05}>
                  <div className="h-full rounded-2xl border border-midnight-navy/10 bg-surface-light p-6">
                    <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white text-orbit-cyan-dark shadow-xs">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-midnight-navy">
                      {benefit.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-secondary-navy/85">
                      {benefit.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* 5. Our Delivery Approach */}
      <Section surface="navy" aria-labelledby="delivery-approach-heading">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow={DELIVERY_APPROACH.eyebrow}
              title={DELIVERY_APPROACH.title}
              description={DELIVERY_APPROACH.description}
              tone="dark"
              headingId="delivery-approach-heading"
            />
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {DELIVERY_APPROACH.steps.map((item, index) => (
              <Reveal key={item.step} delay={index * 0.06}>
                <div className="h-full rounded-2xl border border-white/12 bg-secondary-navy/60 p-6">
                  <span className="font-display text-sm font-bold tracking-wider text-lunar-gold">
                    STAGE {item.step}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* 6. Frequently Asked Questions */}
      <Section surface="light" aria-labelledby="services-faq-heading">
        <Container size="narrow">
          <Reveal>
            <SectionHeading
              eyebrow={SERVICES_FAQ.eyebrow}
              title={SERVICES_FAQ.title}
              description={SERVICES_FAQ.description}
              align="center"
              headingId="services-faq-heading"
            />
          </Reveal>

          <Reveal delay={0.08} className="mt-10">
            <FaqAccordion items={SERVICES_FAQ.items} />
          </Reveal>
        </Container>
      </Section>

      {/* 7. Request Talent CTA */}
      <Section surface="white" spacing="compact" aria-labelledby="services-cta-heading">
        <Container>
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-midnight-navy p-8 text-white sm:p-10 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orbit-cyan">
                  {SERVICES_CTA.eyebrow}
                </p>
                <h2
                  id="services-cta-heading"
                  className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl"
                >
                  {SERVICES_CTA.title}
                </h2>
                <p className="mt-2.5 text-base text-white/75">
                  {SERVICES_CTA.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5">
                <Button
                  to={SERVICES_CTA.primaryCta.to}
                  variant="primary"
                  size="lg"
                  icon={ArrowRight}
                >
                  {SERVICES_CTA.primaryCta.label}
                </Button>
                <Button
                  to={SERVICES_CTA.secondaryCta.to}
                  variant="secondary-dark"
                  size="lg"
                >
                  {SERVICES_CTA.secondaryCta.label}
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
