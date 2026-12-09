import { SERVICES_SECTION } from '../../data/homeData';
import { Container, Reveal, Section, SectionHeading, ServiceCard } from '../ui';

/**
 * Homepage Section 2: Services overview grid.
 */
export default function ServicesOverviewSection() {
  return (
    <Section surface="light" aria-labelledby="services-heading">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={SERVICES_SECTION.eyebrow}
            title={SERVICES_SECTION.title}
            description={SERVICES_SECTION.description}
            headingId="services-heading"
          />
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES_SECTION.items.map((service, index) => (
            <Reveal key={service.id} delay={index * 0.05} className="h-full">
              <ServiceCard
                icon={service.icon}
                title={service.title}
                description={service.description}
                to={service.to}
                linkLabel={service.linkLabel}
              />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
