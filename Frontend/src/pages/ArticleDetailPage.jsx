import { ArrowLeft, ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import ArticleCover from '../components/insights/ArticleCover';
import {
  Button,
  Container,
  Section,
  SectionHeading,
} from '../components/ui';
import { ROUTES } from '../config/site';
import { SAMPLE_ARTICLES } from '../data/insightsData';
import usePageMetadata from '../hooks/usePageMetadata';

/**
 * Editorial Article Detail view with key takeaways and Related Articles.
 */
export default function ArticleDetailPage() {
  const { slug } = useParams();
  const article = SAMPLE_ARTICLES.find((item) => item.slug === slug);

  usePageMetadata({
    title: article ? article.title : 'Article Not Found',
    description: article
      ? article.excerpt
      : 'Browse editorial perspectives from Lunar Orbit Consultancy.',
  });

  if (!article) {
    return (
      <Section surface="light" spacing="spacious">
        <Container size="narrow" className="text-center">
          <SectionHeading
            eyebrow="Insights"
            title="Sample Article Not Found"
            description="The requested article could not be found. Browse our editorial library to explore available demo articles."
            align="center"
            as="h1"
          />
          <div className="mt-8">
            <Button to={ROUTES.insights} variant="primary" icon={ArrowLeft} iconPosition="left">
              Back to Insights
            </Button>
          </div>
        </Container>
      </Section>
    );
  }

  const relatedArticles = SAMPLE_ARTICLES.filter((item) => item.id !== article.id)
    .sort((a, b) => {
      const aMatch = a.category === article.category ? 0 : 1;
      const bMatch = b.category === article.category ? 0 : 1;
      return aMatch - bMatch;
    })
    .slice(0, 3);

  return (
    <>
      {/* Editorial Article Header */}
      <section className="bg-midnight-navy py-14 text-white sm:py-20">
        <Container size="narrow">
          <Link
            to={ROUTES.insights}
            className="inline-flex items-center gap-2 text-sm font-medium text-orbit-cyan transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Insights</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-medium">
            <span className="rounded-full bg-white/10 px-3 py-1 font-semibold uppercase tracking-wider text-lunar-gold">
              {article.category}
            </span>
            <span className="inline-flex items-center gap-1 text-white/75">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {article.readTime}
            </span>
            <span className="rounded-full border border-white/15 px-3 py-1 text-white/75">
              {article.dateLabel}
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
            {article.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-white/80 sm:text-lg">
            {article.excerpt}
          </p>
        </Container>
      </section>

      {/* Article Body */}
      <Section surface="white" spacing="compact">
        <Container size="narrow">
          <ArticleCover
            theme={article.coverTheme}
            className="h-56 w-full rounded-2xl sm:h-64"
          />

          <div className="mt-4 rounded-xl border border-orbit-cyan/25 bg-surface-light px-4 py-3 text-xs font-medium text-secondary-navy sm:text-sm">
            <span className="font-semibold text-orbit-cyan-dark">Demo Notice: </span>
            This is an illustrative sample article for layout and editorial review.
          </div>

          <div className="mt-8 space-y-5">
            {article.body.map((paragraph) => (
              <p
                key={paragraph}
                className="text-base leading-relaxed text-secondary-navy/90 sm:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {article.takeaways?.length > 0 && (
            <aside className="mt-10 rounded-2xl border border-midnight-navy/10 bg-surface-light p-6 sm:p-8">
              <h2 className="font-display text-lg font-semibold text-midnight-navy">
                Key Takeaways
              </h2>
              <ul className="mt-4 space-y-3">
                {article.takeaways.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-secondary-navy sm:text-base"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-orbit-cyan-dark"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </Container>
      </Section>

      {/* 6. Related Articles */}
      <Section surface="light" spacing="compact" aria-labelledby="related-articles-heading">
        <Container>
          <SectionHeading
            eyebrow="Continue Reading"
            title="Related Sample Articles"
            headingId="related-articles-heading"
          />

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {relatedArticles.map((related) => (
              <article
                key={related.id}
                className="flex h-full flex-col rounded-2xl border border-midnight-navy/10 bg-white p-6 shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:border-orbit-cyan/40 hover:shadow-[var(--shadow-card-hover)]"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold uppercase tracking-wider text-orbit-cyan-dark">
                    {related.category}
                  </span>
                  <span className="text-secondary-navy/65">{related.dateLabel}</span>
                </div>

                <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-midnight-navy">
                  {related.title}
                </h3>

                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-secondary-navy/85">
                  {related.excerpt}
                </p>

                <Link
                  to={`${ROUTES.insights}/${related.slug}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-midnight-navy transition-colors hover:text-orbit-cyan-dark"
                >
                  <span>Read sample</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
