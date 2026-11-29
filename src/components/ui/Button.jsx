import cx from '../../lib/cx.js';

const VARIANTS = {
  primary: 'rounded-full bg-ink text-white hover:bg-ink-hover',
  accent: 'rounded-full bg-lime text-ink hover:bg-lime-hover focus-visible:outline-lime',
  text: 'text-ink underline-offset-4 hover:underline',
};

const SIZES = {
  md: 'min-h-btn px-btn-x text-button',
  sm: 'min-h-[3.1875rem] px-7 text-nav',
};

/**
 * Call-to-action link. Every CTA on this page navigates, so it is always an <a>.
 * Props: `href`, `variant` ('primary' | 'accent' | 'text'), `size` ('md' | 'sm'),
 * `className`, `onClick`, `children`.
 */
export default function Button({
  href,
  variant = 'primary',
  size = 'md',
  className,
  onClick,
  children,
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={cx(
        'inline-flex items-center justify-center whitespace-nowrap font-bold transition-colors duration-150',
        VARIANTS[variant],
        variant === 'text' ? 'min-h-btn text-button' : SIZES[size],
        className,
      )}
    >
      {children}
    </a>
  );
}
