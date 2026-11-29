/**
 * The shared card list: one column on phones, three from tablet up.
 * Props: `as` ('ul' default, or 'ol' for ordered steps), `children` (Card items).
 */
export default function CardGrid({ as: Tag = 'ul', children }) {
  return <Tag className="mt-6 grid gap-3 md:mt-8 md:grid-cols-3 md:gap-[1.875rem]">{children}</Tag>;
}
