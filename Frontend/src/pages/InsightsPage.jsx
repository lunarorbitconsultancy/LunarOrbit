import { ArrowRight, Clock } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import ArticleCover from '../components/insights/ArticleCover';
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
  INSIGHT_CATEGORIES,
  INSIGHTS_HERO,
  SAMPLE_ARTICLES,
} from '../data/insightsData';
import usePageMetadata from '../hooks/usePageMetadata';

/**
 * Editorial Insights page with featured article, category filters, and demo article grid.
 */
export default function InsightsPage() {
  usePageMetadata({
    title: 'Insights',
    description: INSIGHTS_HERO.description,
  });

  const [activeCategory, setActiveCategory] = useState('All');

  const featuredArticle =
    SAMPLE_ARTICLES.find((article) => article.featured) ?? SAMPLE_ARTICLES[0];

  const filteredArticles = useMemo(() => {
    return SAMPLE_ARTICLES.filter((article) => {
      if (activeCategory === 'All') return true;
      return article.category === activeCategory;
    });
  }, [activeCategory]);

  return (
    <>
      {/* 1. Insights Hero */}
      <PageHero
        eyebrow={INSIGHTS_HERO.eyebrow}
        title={INSIGHTS_HERO.title}
        description={INSIGHTS_HERO.description}
      />

      {/* 2. Featured Article */}
      {featuredArticle && (
        <Section surface="white" spacing="compact" aria-labelledby="featured-article-heading">
          <Container>
            <Reveal>
              <div className="mb-4 flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-orbit-cyan-dark">
                  Featured Demo Article
                </span>
                <span className="rounded-full bg-surface-light px-3 py-1 text-xs font-medium text-secondary-navy">
                  Illustrative Content
                </span>
              </div>

              <article className="grid overflow-hidden rounded-2xl border border-midnight-navy/10 bg-surface-light lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <ArticleCover
                    theme={featuredArticle.coverTheme}
                    category={featuredArticle.category}
                    className="h-56 w-full lg:h-full"
                  />
                </div>

                <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-secondary-navy/75">
                    <span className="font-semibold uppercase tracking-wider text-orbit-cyan-dark">
                      {featuredArticle.category}
                    </span>
                    <span aria-hidden="true">&bull;</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {featuredArticle.readTime}
                    </span>
                    <span aria-hidden="true">&bull;</span>
                    <span>{featuredArticle.dateLabel}</span>
                  </div>

                  <h2
                    id="featured-article-heading"
                    className="mt-3 font-display text-2xl font-bold leading-snug text-midnight-navy sm:text-3xl"
                  >
                    {featuredArticle.title}
                  </h2>

                  <p className="mt-3 text-base leading-relaxed text-secondary-navy/85">
                    {featuredArticle.excerpt}
                  </p>

                  <div className="mt-6">
                    <Button
                      to={`${ROUTES.insights}/${featuredArticle.slug}`}
                      variant="primary"
                      size="md"
                      icon={ArrowRight}
                    >
                      Read Sample Article
                    </Button>
                  </div>
                </div>
              </article>
            </Reveal>
          </Container>
        </Section>
      )}

      {/* 3 & 4. Category Filters & Article Listing Grid */}
      <Section surface="light" aria-labelledby="articles-grid-heading">
        <Container>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Editorial Library"
              title="All Sample Insights"
              description="Filter illustrative articles by topic. All entries are demo placeholders."
              headingId="articles-grid-heading"
            />

            <div
              role="group"
              aria-label="Filter articles by category"
              className="flex flex-wrap gap-2"
            >
              {INSIGHT_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                      isActive
                        ? 'bg-midnight-navy text-white shadow-xs'
                        : 'border border-midnight-navy/12 bg-white text-secondary-navy hover:border-orbit-cyan/40 hover:text-midnight-navy'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <p aria-live="polite" className="mt-6 text-xs font-medium text-secondary-navy/75">
            Showing {filteredArticles.length}{' '}
            {filteredArticles.length === 1 ? 'article' : 'articles'}
            {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
          </p>

          <div className="mt-4 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredArticles.map((article) => (
              <article
                key={article.id}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-midnight-navy/10 bg-white shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:border-orbit-cyan/40 hover:shadow-[var(--shadow-card-hover)]"
              >
                <ArticleCover
                  theme={article.coverTheme}
                  category={article.category}
                  className="h-44 w-full"
                />

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2 text-xs text-secondary-navy/70">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {article.readTime}
                    </span>
                    <span className="rounded-full bg-surface-light px-2.5 py-0.5 text-[11px] font-medium text-secondary-navy">
                      {article.dateLabel}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-midnight-navy">
                    {article.title}
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-secondary-navy/85">
                    {article.excerpt}
                  </p>

                  <Link
                    to={`${ROUTES.insights}/${article.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-orbit-cyan-dark transition-colors hover:text-midnight-navy"
                  >
                    <span>Read sample</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
