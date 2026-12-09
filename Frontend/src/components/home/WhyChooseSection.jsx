import { WHY_CHOOSE_SECTION } from '../../data/homeData';
import { Container, Reveal, Section, SectionHeading } from '../ui';

/**
 * Homepage Section 4: Differentiators and service approach on dark navy surface.
 */
export default function WhyChooseSection() {
  return (
    <Section surface="navy" aria-labelledby="why-choose-heading">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              eyebrow={WHY_CHOOSE_SECTION.eyebrow}
              title={WHY_CHOOSE_SECTION.title}
              description={WHY_CHOOSE_SECTION.description}
              tone="dark"
              headingId="why-choose-heading"
            />
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            {WHY_CHOOSE_SECTION.differentiators.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={index * 0.05}>
                  <div className="h-full rounded-2xl border border-white/12 bg-secondary-navy/60 p-6 transition-colors duration-200 hover:border-orbit-cyan/40 hover:bg-secondary-navy/80">
                    <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-lunar-gold">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
}
