import Contact from './components/Contact.jsx';
import Features from './components/Features.jsx';
import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Privacy from './components/Privacy.jsx';
import Process from './components/Process.jsx';
import Services from './components/Services.jsx';

/** The single page: header, the content sections in reading order, footer. */
export default function App() {
  return (
    <>
      <Header />
      <main id="main" className="pb-section">
        <Hero />
        <Features />
        <Services />
        <Process />
        <Contact />
        <Privacy />
      </main>
      <Footer />
    </>
  );
}
