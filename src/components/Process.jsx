import { process, sectionIds } from '../content/site.js';
import Section from './layout/Section.jsx';
import Card from './ui/Card.jsx';
import CardGrid from './ui/CardGrid.jsx';

/** Process: the three working steps as an ordered list with numbered badges. */
export default function Process() {
  return (
    <Section id={sectionIds.process} title={process.title}>
      <CardGrid as="ol">
        {process.steps.map((step, index) => (
          <Card key={step.title} title={step.title} text={step.text} badge={index + 1} />
        ))}
      </CardGrid>
    </Section>
  );
}
