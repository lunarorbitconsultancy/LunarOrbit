import { Link } from 'react-router-dom';

const VARIANT_CLASSES = {
  primary:
    'bg-lunar-gold text-midnight-navy hover:bg-lunar-gold-hover shadow-sm',
  secondary:
    'border border-midnight-navy/20 bg-white text-midnight-navy hover:border-midnight-navy/40 hover:bg-surface-light',
  'secondary-dark':
    'border border-white/25 bg-transparent text-white hover:border-white/50 hover:bg-white/10',
  navy:
    'bg-midnight-navy text-white hover:bg-secondary-navy shadow-sm',
};

const SIZE_CLASSES = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-5 py-2.5 text-sm sm:text-base',
  lg: 'px-6 py-3.5 text-base',
};

/**
 * Reusable accessible button supporting native button, internal Router Link, and safe external links.
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  type = 'button',
  icon: Icon,
  iconPosition = 'right',
  className = '',
  ...props
}) {
  const variantClass = VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.primary;
  const sizeClass = SIZE_CLASSES[size] ?? SIZE_CLASSES.md;
  const baseClass =
    'inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.985] cursor-pointer disabled:pointer-events-none disabled:opacity-50';

  const combinedClass = `${baseClass} ${variantClass} ${sizeClass} ${className}`.trim();

  const content = (
    <>
      {Icon && iconPosition === 'left' && (
        <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
      )}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && (
        <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={combinedClass} {...props}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={combinedClass}
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={combinedClass} {...props}>
      {content}
    </button>
  );
}
