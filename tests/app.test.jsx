import { render, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import App from '../src/App.jsx';
import { approvedCopy, approvedMailto, normalise } from './approved-copy.js';

let page;
beforeEach(() => {
  page = render(<App />).container;
});

describe('App (whole page)', () => {
  it('uses semantic landmarks in order: header, main, footer', () => {
    const top = [...page.children].map((el) => el.tagName.toLowerCase());
    expect(top).toEqual(['header', 'main', 'footer']);
    expect(page.querySelectorAll('main > section')).toHaveLength(6);
    expect(page.querySelector('header nav')).not.toBeNull();
    expect(page.querySelector('footer nav')).not.toBeNull();
  });

  it('has exactly one h1', () => {
    expect(page.querySelectorAll('h1')).toHaveLength(1);
  });

  it('never skips a heading level', () => {
    const levels = [...page.querySelectorAll('h1, h2, h3, h4, h5, h6')].map((h) => +h.tagName[1]);
    levels.reduce((previous, level) => {
      expect(level - previous).toBeLessThanOrEqual(1);
      return level;
    });
  });

  it('labels every section with its heading', () => {
    for (const section of page.querySelectorAll('section')) {
      const heading = page.querySelector(`#${section.getAttribute('aria-labelledby')}`);
      expect(heading?.tagName).toMatch(/^H[12]$/);
    }
  });

  it.each(approvedCopy)('renders the approved string "%s"', (text) => {
    expect(normalise(page.textContent)).toContain(normalise(text));
  });

  it('points every in-page link at an element that exists', () => {
    const anchors = [...page.querySelectorAll('a[href^="#"]')];
    expect(anchors.length).toBeGreaterThan(8);
    for (const a of anchors) {
      const id = a.getAttribute('href').slice(1);
      expect(page.querySelector(`[id="${id}"]`), a.getAttribute('href')).not.toBeNull();
    }
  });

  it('uses the exact approved mailto for the enquiry button', () => {
    const enquiry = [...page.querySelectorAll('a')].find(
      (a) => a.textContent === 'Send an enquiry',
    );
    expect(enquiry.getAttribute('href')).toBe(approvedMailto);
  });

  it('gives every image useful alt text and size attributes', () => {
    const images = page.querySelectorAll('img');
    expect(images.length).toBeGreaterThanOrEqual(3);
    for (const img of images) {
      expect(img.getAttribute('alt')?.trim().length).toBeGreaterThan(5);
      expect(img.getAttribute('width')).toBeTruthy();
      expect(img.getAttribute('height')).toBeTruthy();
    }
  });

  it('lazy-loads the below-the-fold footer logo and nothing above the fold', () => {
    expect(page.querySelector('footer img').getAttribute('loading')).toBe('lazy');
    expect(page.querySelector('header img').getAttribute('loading')).not.toBe('lazy');
    expect(page.querySelector('#home img').getAttribute('loading')).not.toBe('lazy');
  });

  it('has no inline style attributes anywhere', () => {
    expect(page.querySelectorAll('[style]')).toHaveLength(0);
  });

  it('renders the steps as an ordered list and the cards as lists', () => {
    expect(page.querySelectorAll('#process ol > li')).toHaveLength(3);
    expect(page.querySelectorAll('#approach ul > li')).toHaveLength(3);
    expect(page.querySelectorAll('#services ul > li')).toHaveLength(3);
  });
});

/** Spec text with only the first letter capitalised (see specs/brief.md Decisions). */
const sentence = (text) => text[0].toUpperCase() + text.slice(1);

describe('App (exact copy, case-sensitive)', () => {
  const headingsIn = (id) => [...page.querySelectorAll(`#${id} h3`)].map((h) => h.textContent);
  const textsIn = (id) => [...page.querySelectorAll(`#${id} li p`)].map((p) => p.textContent);

  it('titles the benefit cards "NN / Name" exactly', () => {
    expect(headingsIn('approach')).toEqual(['01 / Clarity', '02 / Structure', '03 / Momentum']);
  });

  it('renders the services exactly as approved', () => {
    expect(headingsIn('services')).toEqual([
      'Planning workshops',
      'Process reviews',
      'Growth roadmaps',
    ]);
    expect(textsIn('services')).toEqual(
      [
        'turn business questions into actionable priorities.',
        'identify bottlenecks and simplify everyday handoffs.',
        'align next steps, ownership and checkpoints.',
      ].map(sentence),
    );
  });

  it('renders the process steps exactly as approved', () => {
    expect(headingsIn('process')).toEqual(['Discover', 'Design', 'Deliver']);
    expect(textsIn('process')).toEqual(
      [
        'understand current context and priorities.',
        'agree a focused plan and practical timeline.',
        'support execution, review and refinement.',
      ].map(sentence),
    );
  });

  it('hides the visual step badges from assistive tech (the list already numbers them)', () => {
    const badges = page.querySelectorAll('#process li > span');
    expect(badges).toHaveLength(3);
    for (const badge of badges) expect(badge.getAttribute('aria-hidden')).toBe('true');
  });

  it('gives the footer exactly the approved links and copyright', () => {
    const footer = within(page.querySelector('footer'));
    expect(footer.getByText('© 2026 Meera Verma Studio. All rights reserved.')).toBeTruthy();
    expect(footer.getByRole('link', { name: 'Privacy' }).getAttribute('href')).toBe('#privacy');
    expect(footer.getByRole('link', { name: 'Contact' }).getAttribute('href')).toBe('#contact');
  });

  it('names the logo link clearly and keeps the logo alt text', () => {
    const home = screen.getByRole('link', { name: 'Meera Verma Studio home' });
    expect(home.getAttribute('href')).toBe('#home');
    expect(home.querySelector('img').getAttribute('alt')).toBe('Meera Verma Studio');
  });
});
