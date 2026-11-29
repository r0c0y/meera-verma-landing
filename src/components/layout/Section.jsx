import cx from '../../lib/cx.js';
import Container from './Container.jsx';

const DARK_PANEL = 'rounded-hero bg-ink p-hero-pad text-white';

/**
 * A titled page section: <section id aria-labelledby> with an h2, inside the Container.
 * Props: `id`, `title`, `tone` ('light' default, or 'dark' for the ink panel), `className`, `children`.
 */
export default function Section({ id, title, tone = 'light', className, children }) {
  const headingId = `${id}-title`;
  const isDark = tone === 'dark';

  const body = (
    <>
      <h2
        id={headingId}
        className={cx('text-h2 font-extrabold', isDark ? 'text-white' : 'text-ink')}
      >
        {title}
      </h2>
      {children}
    </>
  );

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cx('scroll-mt-4 pt-section', className)}
    >
      <Container>{isDark ? <div className={DARK_PANEL}>{body}</div> : body}</Container>
    </section>
  );
}
