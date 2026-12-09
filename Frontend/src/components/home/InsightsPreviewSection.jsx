import { INSIGHTS_SECTION } from '../../data/homeData';
import { ArticleCard, Container, Reveal, Section, SectionHeading } from '../ui';

/**
 * Homepage Section 7: Three illustrative sample insight cards.
 */
export default function InsightsPreviewSection() {
  return (
    <Section surface="light" aria-labelledby="insights-heading">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={INSIGHTS_SECTION.eyebrow}
            title={INSIGHTS_SECTION.title}
            description={INSIGHTS_SECTION.description}
            headingId="insights-heading"
          />
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {INSIGHTS_SECTION.articles.map((article, index) => (
            <Reveal key={article.id} delay={index * 0.05} className="h-full">
              <ArticleCard
                category={article.category}
                dateLabel={article.dateLabel}
                title={article.title}
                excerpt={article.excerpt}
                to={article.to}
                readLabel={article.readLabel}
              />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
