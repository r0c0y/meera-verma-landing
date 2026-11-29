import { sectionIds, services } from '../content/site.js';
import Section from './layout/Section.jsx';
import Card from './ui/Card.jsx';
import CardGrid from './ui/CardGrid.jsx';

/** Services: what the studio offers, on sage cards to set them apart from the benefits. */
export default function Services() {
  return (
    <Section id={sectionIds.services} title={services.title}>
      <CardGrid>
        {services.items.map((item) => (
          <Card key={item.title} title={item.title} text={item.text} surface="sage" />
        ))}
      </CardGrid>
    </Section>
  );
}
