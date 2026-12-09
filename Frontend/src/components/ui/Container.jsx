const WIDTH_CLASSES = {
  narrow: 'max-w-4xl',
  default: 'max-w-7xl',
  wide: 'max-w-[1400px]',
};

/**
 * Centered layout container with consistent horizontal gutters.
 */
export default function Container({
  children,
  size = 'default',
  className = '',
  as: Component = 'div',
}) {
  const widthClass = WIDTH_CLASSES[size] ?? WIDTH_CLASSES.default;

  return (
    <Component className={`mx-auto w-full px-4 sm:px-6 lg:px-8 ${widthClass} ${className}`.trim()}>
      {children}
    </Component>
  );
}
