import { render } from '@testing-library/react';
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
