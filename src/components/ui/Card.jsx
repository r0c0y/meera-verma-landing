import cx from '../../lib/cx.js';

const SURFACES = {
  white: 'border-line bg-white',
  sage: 'border-sage bg-sage',
};

/**
 * A list-item card with a title and short copy, used by Features, Services and Process.
 * Props: `title`, `text`, `surface` ('white' | 'sage'), `badge` (optional step marker).
 */
export default function Card({ title, text, surface = 'white', badge }) {
  return (
    <li className={cx('rounded-card border p-card-pad', SURFACES[surface])}>
      {badge && (
        <span
          aria-hidden="true"
          className="mb-4 grid size-11 place-items-center rounded-full bg-lime text-h3 font-extrabold text-ink"
        >
          {badge}
        </span>
      )}
      <h3 className="text-h3 font-extrabold text-ink">{title}</h3>
      <p className="mt-3 text-body text-muted">{text}</p>
    </li>
  );
}
