import { INDUSTRIES_SECTION } from '../../data/homeData';
import { Container, IndustryCard, Reveal, Section, SectionHeading } from '../ui';

/**
 * Homepage Section 3: Industries We Serve.
 */
export default function IndustriesOverviewSection() {
  return (
    <Section surface="white" aria-labelledby="industries-heading">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={INDUSTRIES_SECTION.eyebrow}
            title={INDUSTRIES_SECTION.title}
            description={INDUSTRIES_SECTION.description}
            align="center"
            headingId="industries-heading"
          />
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES_SECTION.items.map((industry, index) => (
            <Reveal key={industry.id} delay={index * 0.05} className="h-full">
              <IndustryCard
                icon={industry.icon}
                title={industry.title}
                focusTag={industry.focusTag}
                description={industry.description}
              />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
