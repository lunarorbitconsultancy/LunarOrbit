import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const CARD_TONE_CLASSES = {
  light:
    'bg-white border-midnight-navy/10 text-midnight-navy shadow-[var(--shadow-card)]',
  tinted:
    'bg-surface-light border-midnight-navy/10 text-midnight-navy',
  dark:
    'bg-secondary-navy/70 border-white/12 text-white',
};

/**
 * Base card primitive enforcing consistent borders, shadows, and corner radii.
 */
export function Card({
  children,
  tone = 'light',
  interactive = true,
  className = '',
}) {
  const toneClass = CARD_TONE_CLASSES[tone] ?? CARD_TONE_CLASSES.light;
  const interactiveClass = interactive
    ? 'transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-card-hover)] hover:border-orbit-cyan/40'
    : '';

  return (
    <article
      className={`rounded-2xl border p-6 sm:p-7 ${toneClass} ${interactiveClass} ${className}`.trim()}
    >
      {children}
    </article>
  );
}

/**
 * Service offering card with icon badge, heading, summary, and optional destination link.
 */
export function ServiceCard({
  icon: Icon,
  title,
  description,
  to,
  linkLabel = 'Explore service',
  tone = 'light',
}) {
  const isDark = tone === 'dark';

  return (
    <Card tone={tone} className="flex h-full flex-col">
      {Icon && (
        <div
          className={`mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl ${
            isDark
              ? 'bg-orbit-cyan/15 text-orbit-cyan'
              : 'bg-surface-light text-orbit-cyan-dark'
          }`}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
      )}

      <h3 className="font-display text-xl font-semibold">{title}</h3>

      <p
        className={`mt-3 flex-1 text-sm leading-relaxed sm:text-base ${
          isDark ? 'text-white/75' : 'text-secondary-navy/85'
        }`}
      >
        {description}
      </p>

      {to && (
        <Link
          to={to}
          className={`mt-5 inline-flex items-center gap-1.5 text-sm font-semibold ${
            isDark
              ? 'text-lunar-gold hover:text-white'
              : 'text-orbit-cyan-dark hover:text-midnight-navy'
          }`}
        >
          <span>{linkLabel}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      )}
    </Card>
  );
}

/**
 * Industry vertical card with compact metadata tag and summary.
 */
export function IndustryCard({
  icon: Icon,
  title,
  description,
  focusTag,
  tone = 'light',
}) {
  const isDark = tone === 'dark';

  return (
    <Card tone={tone} className="flex h-full flex-col">
      <div className="mb-4 flex items-center justify-between gap-3">
        {Icon && (
          <div
            className={`inline-flex h-10 w-10 items-center justify-center rounded-lg ${
              isDark
                ? 'bg-white/10 text-lunar-gold'
                : 'bg-midnight-navy text-lunar-gold'
            }`}
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
        )}
        {focusTag && (
          <span
            className={`rounded-full px-3 py-1 text-xs font-medium ${
              isDark
                ? 'bg-white/10 text-white/80'
                : 'bg-surface-light text-secondary-navy'
            }`}
          >
            {focusTag}
          </span>
        )}
      </div>

      <h3 className="font-display text-lg font-semibold">{title}</h3>

      <p
        className={`mt-2.5 text-sm leading-relaxed ${
          isDark ? 'text-white/75' : 'text-secondary-navy/85'
        }`}
      >
        {description}
      </p>
    </Card>
  );
}

/**
 * Editorial / Insights article card with category label, date, title, and excerpt.
 */
export function ArticleCard({
  category,
  dateLabel,
  title,
  excerpt,
  to,
  readLabel = 'Read article',
  tone = 'light',
}) {
  const isDark = tone === 'dark';

  return (
    <Card tone={tone} className="flex h-full flex-col">
      <div className="mb-3 flex items-center justify-between gap-2 text-xs">
        {category && (
          <span
            className={`font-semibold uppercase tracking-wider ${
              isDark ? 'text-orbit-cyan' : 'text-orbit-cyan-dark'
            }`}
          >
            {category}
          </span>
        )}
        {dateLabel && (
          <span className={isDark ? 'text-white/60' : 'text-secondary-navy/65'}>
            {dateLabel}
          </span>
        )}
      </div>

      <h3 className="font-display text-lg font-semibold leading-snug">{title}</h3>

      <p
        className={`mt-2.5 flex-1 text-sm leading-relaxed ${
          isDark ? 'text-white/75' : 'text-secondary-navy/85'
        }`}
      >
        {excerpt}
      </p>

      {to && (
        <Link
          to={to}
          className={`mt-5 inline-flex items-center gap-1.5 text-sm font-semibold ${
            isDark
              ? 'text-lunar-gold hover:text-white'
              : 'text-midnight-navy hover:text-orbit-cyan-dark'
          }`}
        >
          <span>{readLabel}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      )}
    </Card>
  );
}
