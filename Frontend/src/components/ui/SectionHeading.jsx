/**
 * Reusable section heading with optional eyebrow, title, description, and alignment.
 * Automatically adapts contrast for light and dark surfaces.
 */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'light',
  headingId,
  as: HeadingTag = 'h2',
  className = '',
}) {
  const isDark = tone === 'dark';
  const isCentered = align === 'center';

  return (
    <div
      className={`${isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl text-left'} ${className}`.trim()}
    >
      {eyebrow && (
        <div
          className={`mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] ${
            isDark ? 'text-orbit-cyan' : 'text-orbit-cyan-dark'
          }`}
        >
          <span
            aria-hidden="true"
            className="inline-block h-1.5 w-1.5 rounded-full bg-lunar-gold"
          />
          <span>{eyebrow}</span>
        </div>
      )}

      <HeadingTag
        id={headingId}
        className={`font-display tracking-tight ${isDark ? 'text-white' : 'text-midnight-navy'}`}
      >
        {title}
      </HeadingTag>

      {description && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            isDark ? 'text-white/75' : 'text-secondary-navy/85'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
