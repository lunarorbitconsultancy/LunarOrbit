import { ArrowRight, Mail, MapPin } from 'lucide-react';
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
  CANDIDATE_GUIDANCE,
  CANDIDATE_PROCESS,
  CAREERS_HERO,
  OPPORTUNITY_TRACKS,
  RESUME_CTA,
  WHY_CAREERS,
} from '../data/careersData';
import usePageMetadata from '../hooks/usePageMetadata';

/**
 * Careers page presenting candidate pathways, recruitment process, and verified recruitment contact.
 * Fictional vacancies are intentionally excluded until approved live roles are published.
 */
export default function CareersPage() {
  usePageMetadata({
    title: 'Careers',
    description: CAREERS_HERO.description,
  });

  return (
    <>
      {/* 1. Careers Hero */}
      <PageHero
        eyebrow={CAREERS_HERO.eyebrow}
        title={CAREERS_HERO.title}
        description={CAREERS_HERO.description}
      >
        <a
          href={CAREERS_HERO.cta.href}
          className="inline-flex items-center gap-2 rounded-lg bg-lunar-gold px-6 py-3.5 text-base font-semibold text-midnight-navy shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-lunar-gold-hover"
        >
          <span>{CAREERS_HERO.cta.label}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </PageHero>

      {/* 2. Why Explore Opportunities With Us */}
      <Section surface="white" aria-labelledby="why-careers-heading">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow={WHY_CAREERS.eyebrow}
              title={WHY_CAREERS.title}
              description={WHY_CAREERS.description}
              headingId="why-careers-heading"
            />
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CAREERS.benefits.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={index * 0.05}>
                  <div className="h-full rounded-2xl border border-midnight-navy/10 bg-surface-light p-6">
                    <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white text-orbit-cyan-dark shadow-xs">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-midnight-navy">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-secondary-navy/85">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* 3. Recruitment Tracks (No Fictional Vacancies) */}
      <Section id="opportunity-tracks" surface="light" aria-labelledby="opportunity-tracks-heading">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow={OPPORTUNITY_TRACKS.eyebrow}
              title={OPPORTUNITY_TRACKS.title}
              headingId="opportunity-tracks-heading"
            />
          </Reveal>

          <div className="mt-6 flex flex-col gap-2 rounded-xl border border-orbit-cyan/25 bg-white px-5 py-4 text-sm text-secondary-navy sm:flex-row sm:items-center sm:justify-between">
            <p>
              <span className="font-semibold text-orbit-cyan-dark">Current Status: </span>
              {OPPORTUNITY_TRACKS.notice}
            </p>
            <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-midnight-navy">
              <MapPin className="h-3.5 w-3.5 text-orbit-cyan-dark" aria-hidden="true" />
              {SITE_INFO.contact.recruitmentLocation}
            </span>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {OPPORTUNITY_TRACKS.tracks.map((track, index) => {
              const Icon = track.icon;
              return (
                <Reveal key={track.id} delay={(index % 2) * 0.05} className="h-full">
                  <article className="flex h-full flex-col rounded-2xl border border-midnight-navy/10 bg-white p-7 shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:border-orbit-cyan/40 hover:shadow-[var(--shadow-card-hover)]">
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-midnight-navy text-lunar-gold">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="rounded-full bg-surface-light px-3 py-1 text-xs font-semibold text-orbit-cyan-dark">
                        {track.focus}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-xl font-semibold text-midnight-navy">
                      {track.title}
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-secondary-navy/85 sm:text-base">
                      {track.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* 4. Recruitment Process */}
      <Section surface="white" aria-labelledby="candidate-process-heading">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow={CANDIDATE_PROCESS.eyebrow}
              title={CANDIDATE_PROCESS.title}
              description={CANDIDATE_PROCESS.description}
              align="center"
              headingId="candidate-process-heading"
            />
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CANDIDATE_PROCESS.stages.map((stage, index) => {
              const Icon = stage.icon;
              return (
                <Reveal key={stage.step} delay={index * 0.05}>
                  <div className="h-full rounded-2xl border border-midnight-navy/10 bg-surface-light p-6">
                    <div className="mb-4 flex items-center justify-between">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-midnight-navy text-lunar-gold">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-display text-sm font-bold tracking-wider text-orbit-cyan-dark">
                        {stage.step}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-midnight-navy">
                      {stage.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-secondary-navy/85">
                      {stage.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* 5. Candidate Guidance */}
      <Section surface="navy" aria-labelledby="candidate-guidance-heading">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow={CANDIDATE_GUIDANCE.eyebrow}
              title={CANDIDATE_GUIDANCE.title}
              description={CANDIDATE_GUIDANCE.description}
              tone="dark"
              headingId="candidate-guidance-heading"
            />
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {CANDIDATE_GUIDANCE.tips.map((tip, index) => (
              <Reveal key={tip.title} delay={index * 0.06}>
                <article className="h-full rounded-2xl border border-white/12 bg-secondary-navy/60 p-6 sm:p-7">
                  <span className="text-xs font-semibold uppercase tracking-wider text-lunar-gold">
                    Guidance 0{index + 1}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-white">
                    {tip.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/75 sm:text-base">
                    {tip.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* 6. Resume Submission CTA */}
      <Section id="submit-resume" surface="white" spacing="compact" aria-labelledby="resume-cta-heading">
        <Container>
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-midnight-navy/10 bg-surface-light p-8 sm:p-10 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orbit-cyan-dark">
                  {RESUME_CTA.eyebrow}
                </p>
                <h2
                  id="resume-cta-heading"
                  className="mt-2 font-display text-2xl font-bold text-midnight-navy sm:text-3xl"
                >
                  {RESUME_CTA.title}
                </h2>
                <p className="mt-2.5 text-base text-secondary-navy/85">
                  {RESUME_CTA.description}
                </p>
                <p className="mt-3 text-sm font-medium text-midnight-navy">
                  Recruitment Email:{' '}
                  <a
                    href={`mailto:${SITE_INFO.contact.recruitmentEmail}?subject=Candidate%20Resume%20Submission`}
                    className="link-inline"
                  >
                    {SITE_INFO.contact.recruitmentEmail}
                  </a>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href={`mailto:${SITE_INFO.contact.recruitmentEmail}?subject=Candidate%20Resume%20Submission`}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-lunar-gold px-6 py-3.5 text-base font-semibold text-midnight-navy shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-lunar-gold-hover"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email Resume</span>
                </a>
                <Button
                  to={RESUME_CTA.secondaryCta.to}
                  variant="secondary"
                  size="lg"
                  icon={ArrowRight}
                >
                  {RESUME_CTA.secondaryCta.label}
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
