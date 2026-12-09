const COVER_THEMES = {
  'orbital-navy': {
    bg: 'bg-midnight-navy',
    primary: '#F6B91A',
    secondary: '#159DD1',
  },
  'cyan-grid': {
    bg: 'bg-secondary-navy',
    primary: '#159DD1',
    secondary: '#F6B91A',
  },
  'gold-rings': {
    bg: 'bg-midnight-navy',
    primary: '#F6B91A',
    secondary: '#FFFFFF',
  },
  'slate-nodes': {
    bg: 'bg-secondary-navy',
    primary: '#FFFFFF',
    secondary: '#159DD1',
  },
  'indigo-arc': {
    bg: 'bg-midnight-navy',
    primary: '#159DD1',
    secondary: '#FFFFFF',
  },
  'cyan-waves': {
    bg: 'bg-secondary-navy',
    primary: '#F6B91A',
    secondary: '#159DD1',
  },
};

/**
 * Lightweight, resolution-independent SVG editorial cover graphic for sample articles.
 */
export default function ArticleCover({ theme = 'orbital-navy', category, className = '' }) {
  const palette = COVER_THEMES[theme] ?? COVER_THEMES['orbital-navy'];

  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden ${palette.bg} ${className}`.trim()}
    >
      <svg
        viewBox="0 0 480 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
      >
        <circle
          cx="370"
          cy="120"
          r="112"
          stroke={palette.secondary}
          strokeOpacity="0.22"
          strokeWidth="1.5"
        />
        <circle
          cx="370"
          cy="120"
          r="72"
          stroke={palette.primary}
          strokeOpacity="0.4"
          strokeWidth="1.5"
          strokeDasharray="6 6"
        />
        <ellipse
          cx="240"
          cy="120"
          rx="180"
          ry="54"
          transform="rotate(-12 240 120)"
          stroke={palette.secondary}
          strokeOpacity="0.25"
          strokeWidth="1.2"
        />
        <circle cx="370" cy="120" r="14" fill={palette.primary} fillOpacity="0.9" />
        <circle cx="132" cy="144" r="5" fill={palette.secondary} />
        <circle cx="298" cy="64" r="4" fill="#FFFFFF" fillOpacity="0.7" />
      </svg>

      {category && (
        <span className="absolute bottom-3 left-3 rounded-full bg-black/35 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-xs">
          {category}
        </span>
      )}
    </div>
  );
}
