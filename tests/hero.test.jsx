import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Hero from '../src/components/Hero.jsx';
import { hero } from '../src/content/site.js';

describe('Hero', () => {
  it('has a single h1 with the approved headline, labelling the section', () => {
    const { container } = render(<Hero />);
    const headings = container.querySelectorAll('h1');
    expect(headings).toHaveLength(1);
    expect(headings[0].textContent).toBe('Make room for what comes next.');
    expect(container.querySelector('section#home').getAttribute('aria-labelledby')).toBe(
      headings[0].id,
    );
  });

  it('shows the approved eyebrow and paragraph', () => {
    render(<Hero />);
    expect(screen.getByText(hero.eyebrow)).toBeTruthy();
    expect(
      screen.getByText(
        'Build a clearer plan, sharper process and more confident next step for your business.',
      ),
    ).toBeTruthy();
  });

  it('links the CTAs to contact and approach', () => {
    render(<Hero />);
    expect(screen.getByRole('link', { name: 'Start a conversation' }).getAttribute('href')).toBe(
      '#contact',
    );
    expect(screen.getByRole('link', { name: 'Explore our approach' }).getAttribute('href')).toBe(
      '#approach',
    );
  });

  it('loads the hero art eagerly with size attributes and alt text', () => {
    render(<Hero />);
    const img = screen.getByRole('img');
    expect(img.getAttribute('alt')).toBe(hero.imageAlt);
    expect(img.getAttribute('loading')).not.toBe('lazy');
    expect(img.getAttribute('width')).toBe('960');
    expect(img.getAttribute('height')).toBe('720');
  });
});
