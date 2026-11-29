import logoUrl from '../../assets/meera-logo.svg';
import { brand } from '../../content/site.js';
import cx from '../../lib/cx.js';

/**
 * The supplied Meera Verma Studio wordmark (SVG, 0.5 KB).
 * Props: `lazy` (true for below-the-fold copies), `className`.
 */
export default function Logo({ lazy = false, className }) {
  return (
    <img
      src={logoUrl}
      alt={brand.logoAlt}
      width="230"
      height="53"
      loading={lazy ? 'lazy' : 'eager'}
      decoding="async"
      className={cx('h-auto w-logo', className)}
    />
  );
}
