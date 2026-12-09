const SURFACE_CLASSES = {
  white: 'bg-white text-midnight-navy',
  light: 'bg-surface-light text-midnight-navy',
  navy: 'bg-midnight-navy text-white',
  'secondary-navy': 'bg-secondary-navy text-white',
};

const PADDING_CLASSES = {
  compact: 'py-12 md:py-16',
  default: 'py-16 md:py-24',
  spacious: 'py-20 md:py-28',
};

/**
 * Page section wrapper providing consistent surface theming and vertical rhythm.
 */
export default function Section({
  children,
  surface = 'white',
  spacing = 'default',
  className = '',
  id,
  'aria-labelledby': ariaLabelledby,
}) {
  const surfaceClass = SURFACE_CLASSES[surface] ?? SURFACE_CLASSES.white;
  const paddingClass = PADDING_CLASSES[spacing] ?? PADDING_CLASSES.default;

  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledby}
      className={`${surfaceClass} ${paddingClass} ${className}`.trim()}
    >
      {children}
    </section>
  );
}
