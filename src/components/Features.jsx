import { benefits, sectionIds } from '../content/site.js';
import Section from './layout/Section.jsx';
import Card from './ui/Card.jsx';
import CardGrid from './ui/CardGrid.jsx';

/** Features: the three numbered benefits (the "Explore our approach" target). */
export default function Features() {
  return (
    <Section id={sectionIds.approach} title={benefits.title}>
      <CardGrid>
        {benefits.items.map((item) => (
          <Card key={item.number} title={`${item.number} / ${item.title}`} text={item.text} />
        ))}
      </CardGrid>
    </Section>
  );
}
