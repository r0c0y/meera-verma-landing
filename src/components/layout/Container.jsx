import cx from '../../lib/cx.js';

/**
 * Centres content at the 1296px design width (85rem includes the gutters) with fluid side gutters
 * (18px on phones, 32px from tablet up).
 * Props: `as` (element, default div), `className`, `children`.
 */
export default function Container({ as: Tag = 'div', className, children }) {
  return (
    <Tag className={cx('mx-auto w-full max-w-content px-gutter md:px-8', className)}>
      {children}
    </Tag>
  );
}
