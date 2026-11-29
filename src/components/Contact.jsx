import { contact, sectionIds } from '../content/site.js';
import Section from './layout/Section.jsx';
import Button from './ui/Button.jsx';

/**
 * Contact: the closing call to action on the dark ink panel. The enquiry
 * button is a plain mailto link; the page sends nothing itself.
 */
export default function Contact() {
  return (
    <Section id={sectionIds.contact} title={contact.title} tone="dark">
      <p className="mt-4 max-w-[34rem] text-lead text-sage">{contact.text}</p>
      <Button href={contact.cta.href} variant="accent" className="mt-8">
        {contact.cta.label}
      </Button>
    </Section>
  );
}
