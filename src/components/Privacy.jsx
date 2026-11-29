import { privacy, sectionIds } from '../content/site.js';
import Section from './layout/Section.jsx';

/** Privacy: the short on-page notice the footer's Privacy link points to. */
export default function Privacy() {
  return (
    <Section id={sectionIds.privacy} title={privacy.title}>
      <div className="mt-4 max-w-body space-y-3 text-body text-copy">
        {privacy.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </Section>
  );
}
