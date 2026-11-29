import heroArtUrl from '../assets/hero-workspace.svg';
import { hero, sectionIds } from '../content/site.js';
import Container from './layout/Container.jsx';
import Button from './ui/Button.jsx';

/**
 * Hero: the page's only h1, campaign copy, both CTAs and the supplied
 * workspace illustration. Two columns from 1024px, stacked below.
 */
export default function Hero() {
  const headingId = `${sectionIds.home}-title`;

  return (
    <section id={sectionIds.home} aria-labelledby={headingId} className="scroll-mt-4 pt-hero-top">
      <Container>
        <div className="grid gap-8 rounded-hero bg-sage p-hero-pad pt-9 lg:grid-cols-[minmax(0,1.01fr)_minmax(0,1fr)] lg:items-start lg:gap-16 lg:pb-[6.25rem] lg:pr-[3.875rem] lg:pt-[2.125rem]">
          <div className="lg:pt-7">
            <p className="max-w-[11.5em] text-eyebrow font-bold uppercase text-teal md:max-w-none md:tracking-[0.12em]">
              {hero.eyebrow}
            </p>
            <h1
              id={headingId}
              className="mt-3 text-balance text-display font-extrabold text-ink lg:mt-4"
            >
              {hero.title}
            </h1>
            <p className="mt-5 max-w-[30rem] text-lead text-copy lg:mt-6">{hero.text}</p>
            <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-1 lg:mt-8">
              <Button href={hero.primaryCta.href}>{hero.primaryCta.label}</Button>
              <Button href={hero.secondaryCta.href} variant="text">
                {hero.secondaryCta.label}
              </Button>
            </div>
          </div>

          {/* Above the fold, so it loads eagerly; width and height prevent layout shift. */}
          <img
            src={heroArtUrl}
            alt={hero.imageAlt}
            width="960"
            height="720"
            decoding="async"
            className="h-auto w-full max-w-[35rem] justify-self-center rounded-art lg:max-w-none"
          />
        </div>
      </Container>
    </section>
  );
}
