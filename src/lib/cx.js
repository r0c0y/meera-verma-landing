/** Joins class names, skipping empty or false values. */
export default function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}
