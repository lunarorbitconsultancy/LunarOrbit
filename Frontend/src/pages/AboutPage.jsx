import { ArrowRight, Check } from 'lucide-react';
import {
  Button,
  Container,
  PageHero,
  Reveal,
  Section,
  SectionHeading,
} from '../components/ui';
import {
  ABOUT_CTA,
  ABOUT_HERO,
  COMPANY_OVERVIEW,
  MISSION_VISION,
  OUR_APPROACH,
  WHO_WE_ARE,
  WHY_LUNAR_ORBIT,
} from '../data/aboutData';
import usePageMetadata from '../hooks/usePageMetadata';

/**
 * Lightweight abstract orbital network graphic for the Who We Are section.
 */
function WhoWeAreVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden rounded-2xl border border-midnight-navy/10 bg-midnight-navy p-8 text-white"
    >
      <svg
        viewBox="0 0 400 280"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-full"
      >
        <circle
          cx="200"
          cy="140"
          r="108"
          stroke="#159DD1"
          strokeOpacity="0.28"
          strokeWidth="1.5"
          strokeDasharray="6 6"
        />
        <circle
          cx="200"
          cy="140"
          r="68"
          stroke="#F6B91A"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
        <line
          x1="92"
          y1="140"
          x2="308"
          y2="140"
          stroke="#FFFFFF"
          strokeOpacity="0.12"
          strokeWidth="1"
        />
        <line
          x1="200"
          y1="32"
          x2="200"
          y2="248"
          stroke="#FFFFFF"
          strokeOpacity="0.12"
          strokeWidth="1"
        />
        <circle cx="200" cy="140" r="22" fill="#263650" stroke="#F6B91A" strokeWidth="2" />
        <circle cx="200" cy="140" r="7" fill="#F6B91A" />
        <circle cx="132" cy="140" r="6" fill="#159DD1" />
        <circle cx="268" cy="140" r="6" fill="#159DD1" />
        <circle cx="200" cy="72" r="5" fill="#FFFFFF" />
        <circle cx="200" cy="208" r="5" fill="#FFFFFF" />
      </svg>
      <p className="mt-4 text-center text-xs font-semibold uppercase tracking-[0.18em] text-orbit-cyan">
        Strategy &bull; Engineering &bull; Talent
      </p>
    </div>
  );
}

/**
 * About Us page with 7 ordered corporate sections.
 */
export default function AboutPage() {
  usePageMetadata({
    title: 'About Us',
    description: ABOUT_HERO.description,
  });

  const MissionIcon = MISSION_VISION.mission.icon;
  const VisionIcon = MISSION_VISION.vision.icon;

  return (
    <>
      {/* 1. About Us Hero */}
      <PageHero
        eyebrow={ABOUT_HERO.eyebrow}
        title={ABOUT_HERO.title}
        description={ABOUT_HERO.description}
      />

      {/* 2. Company Overview */}
      <Section surface="white" aria-labelledby="overview-heading">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-5">
              <SectionHeading
                eyebrow={COMPANY_OVERVIEW.eyebrow}
                title={COMPANY_OVERVIEW.title}
                headingId="overview-heading"
              />
              <p className="mt-5 text-base font-medium leading-relaxed text-midnight-navy sm:text-lg">
                {COMPANY_OVERVIEW.lead}
              </p>
            </Reveal>

            <Reveal delay={0.08} className="space-y-5 lg:col-span-7">
              {COMPANY_OVERVIEW.paragraphs.map((text) => (
                <p
                  key={text}
                  className="text-base leading-relaxed text-secondary-navy/90"
                >
                  {text}
                </p>
              ))}

              <dl className="mt-6 grid gap-4 border-t border-midnight-navy/10 pt-6 sm:grid-cols-3">
                {COMPANY_OVERVIEW.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-midnight-navy/10 bg-surface-light p-4"
                  >
                    <dt className="text-xs font-semibold uppercase tracking-wider text-orbit-cyan-dark">
                      {item.label}
                    </dt>
                    <dd className="mt-1.5 font-display text-sm font-semibold text-midnight-navy">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* 3. Who We Are */}
      <Section surface="light" aria-labelledby="who-we-are-heading">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-5">
              <WhoWeAreVisual />
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7">
              <SectionHeading
                eyebrow={WHO_WE_ARE.eyebrow}
                title={WHO_WE_ARE.title}
                headingId="who-we-are-heading"
              />

              <div className="mt-5 space-y-4">
                {WHO_WE_ARE.paragraphs.map((text) => (
                  <p
                    key={text}
                    className="text-base leading-relaxed text-secondary-navy/90"
                  >
                    {text}
                  </p>
                ))}
              </div>

              <ul className="mt-6 space-y-3 border-t border-midnight-navy/10 pt-6">
                {WHO_WE_ARE.principles.map((principle) => (
                  <li
                    key={principle}
                    className="flex items-center gap-3 text-sm font-medium text-midnight-navy sm:text-base"
                  >
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-orbit-cyan-dark shadow-xs">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{principle}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* 4. Mission and Vision */}
      <Section surface="white" aria-labelledby="mission-vision-heading">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow={MISSION_VISION.eyebrow}
              title={MISSION_VISION.title}
              align="center"
              headingId="mission-vision-heading"
            />
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:gap-8">
            <Reveal>
              <article className="flex h-full flex-col rounded-2xl bg-midnight-navy p-8 text-white sm:p-10">
                <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-lunar-gold">
                  <MissionIcon className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-lunar-gold">
                  {MISSION_VISION.mission.label}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-white">
                  {MISSION_VISION.mission.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-white/80">
                  {MISSION_VISION.mission.description}
                </p>
              </article>
            </Reveal>

            <Reveal delay={0.08}>
              <article className="flex h-full flex-col rounded-2xl border border-midnight-navy/12 bg-surface-light p-8 text-midnight-navy sm:p-10">
                <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white text-orbit-cyan-dark shadow-xs">
                  <VisionIcon className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orbit-cyan-dark">
                  {MISSION_VISION.vision.label}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-midnight-navy">
                  {MISSION_VISION.vision.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-secondary-navy/90">
                  {MISSION_VISION.vision.description}
                </p>
              </article>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* 5. Our Approach */}
      <Section surface="light" aria-labelledby="approach-heading">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow={OUR_APPROACH.eyebrow}
              title={OUR_APPROACH.title}
              description={OUR_APPROACH.description}
              headingId="approach-heading"
            />
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {OUR_APPROACH.pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.step} delay={index * 0.06} className="h-full">
                  <article className="flex h-full flex-col rounded-2xl border border-midnight-navy/10 bg-white p-7 shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:border-orbit-cyan/40 hover:shadow-[var(--shadow-card-hover)]">
                    <div className="mb-5 flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-surface-light text-orbit-cyan-dark">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-display text-sm font-bold tracking-wider text-lunar-gold">
                        {pillar.step}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-midnight-navy">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-secondary-navy/85 sm:text-base">
                      {pillar.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* 6. Why Work With Lunar Orbit */}
      <Section surface="navy" aria-labelledby="why-work-heading">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow={WHY_LUNAR_ORBIT.eyebrow}
              title={WHY_LUNAR_ORBIT.title}
              description={WHY_LUNAR_ORBIT.description}
              tone="dark"
              headingId="why-work-heading"
            />
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {WHY_LUNAR_ORBIT.reasons.map((reason, index) => {
              const Icon = reason.icon;
              return (
                <Reveal key={reason.title} delay={index * 0.05}>
                  <div className="h-full rounded-2xl border border-white/12 bg-secondary-navy/60 p-6 transition-colors duration-200 hover:border-orbit-cyan/40 hover:bg-secondary-navy/80 sm:p-7">
                    <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-lunar-gold">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {reason.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-white/75 sm:text-base">
                      {reason.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* 7. Contact CTA */}
      <Section surface="white" spacing="compact" aria-labelledby="about-cta-heading">
        <Container>
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-midnight-navy/10 bg-surface-light p-8 sm:p-10 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orbit-cyan-dark">
                  {ABOUT_CTA.eyebrow}
                </p>
                <h2
                  id="about-cta-heading"
                  className="mt-2 font-display text-2xl font-bold text-midnight-navy sm:text-3xl"
                >
                  {ABOUT_CTA.title}
                </h2>
                <p className="mt-2.5 text-base text-secondary-navy/85">
                  {ABOUT_CTA.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5">
                <Button
                  to={ABOUT_CTA.primaryCta.to}
                  variant="primary"
                  size="lg"
                  icon={ArrowRight}
                >
                  {ABOUT_CTA.primaryCta.label}
                </Button>
                <Button
                  to={ABOUT_CTA.secondaryCta.to}
                  variant="secondary"
                  size="lg"
                >
                  {ABOUT_CTA.secondaryCta.label}
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
