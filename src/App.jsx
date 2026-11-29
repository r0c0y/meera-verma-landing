import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Features from './components/Features.jsx';
import Footer from './components/Footer.jsx';
import Section from './components/layout/Section.jsx';
import { contact, privacy, process, sectionIds, services } from './content/site.js';

/** Page shell. Placeholder sections are filled in by T-02 and T-03. */
export default function App() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Features />
        <Section id={sectionIds.services} title={services.title} />
        <Section id={sectionIds.process} title={process.title} />
        <Section id={sectionIds.contact} title={contact.title} tone="dark" />
        <Section id={sectionIds.privacy} title={privacy.title} />
      </main>
      <Footer />
    </>
  );
}
