import { Link } from 'react-router-dom';
import { ROUTES, SITE_INFO } from '../config/site';

/**
 * Company brand logo component.
 * Replace the inline emblem with an imported asset from src/assets/ when the final logo file is added.
 */
export default function BrandLogo({ tone = 'light', className = '' }) {
  const isDark = tone === 'dark';

  return (
    <Link
      to={ROUTES.home}
      aria-label={`${SITE_INFO.name} — Home`}
      className={`inline-flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orbit-cyan ${className}`.trim()}
    >
      <svg
        width="36"
        height="36"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-9 w-9 shrink-0"
      >
        <rect
          width="64"
          height="64"
          rx="14"
          fill={isDark ? '#263650' : '#030B2B'}
        />
        <ellipse
          cx="32"
          cy="32"
          rx="22"
          ry="10"
          transform="rotate(-24 32 32)"
          stroke="#159DD1"
          strokeWidth="2.5"
        />
        <circle cx="32" cy="32" r="9.5" fill="#F6B91A" />
        <circle cx="49" cy="24" r="3" fill="#FFFFFF" />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-base font-bold tracking-tight sm:text-lg ${
            isDark ? 'text-white' : 'text-midnight-navy'
          }`}
        >
          LUNAR ORBIT
        </span>
        <span
          className={`mt-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] ${
            isDark ? 'text-orbit-cyan' : 'text-secondary-navy/75'
          }`}
        >
          Consultancy
        </span>
      </span>
    </Link>
  );
}
