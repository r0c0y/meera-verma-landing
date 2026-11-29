import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import Header from '../src/components/Header.jsx';
import { navigation } from '../src/content/site.js';

const setup = () => {
  const user = userEvent.setup();
  render(<Header />);
  const button = screen.getByRole('button', { name: 'Open menu' });
  const nav = document.getElementById(button.getAttribute('aria-controls'));
  return { user, button, nav };
};

describe('Header', () => {
  it('renders every approved nav label and the Contact pill as links', () => {
    setup();
    for (const { label, href } of [...navigation.links, navigation.cta]) {
      expect(screen.getByRole('link', { name: label, hidden: true }).getAttribute('href')).toBe(
        href,
      );
    }
  });

  it('labels the primary navigation and wires the menu button to it', () => {
    const { button, nav } = setup();
    expect(nav.tagName).toBe('NAV');
    expect(nav.getAttribute('aria-label')).toBe('Primary');
    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(nav.className).toMatch(/(^|\s)hidden(\s|$)/);
  });

  it('opens and closes with a mouse click', async () => {
    const { user, button, nav } = setup();
    await user.click(button);
    expect(button.getAttribute('aria-expanded')).toBe('true');
    expect(button.textContent).toContain('Close menu');
    expect(nav.className).not.toMatch(/(^|\s)hidden(\s|$)/);
    await user.click(button);
    expect(button.getAttribute('aria-expanded')).toBe('false');
  });

  it('toggles with Enter and Space from the keyboard', async () => {
    const { user, button } = setup();
    button.focus();
    await user.keyboard('{Enter}');
    expect(button.getAttribute('aria-expanded')).toBe('true');
    await user.keyboard(' ');
    expect(button.getAttribute('aria-expanded')).toBe('false');
  });

  it('closes on Escape and returns focus to the menu button', async () => {
    const { user, button } = setup();
    await user.click(button);
    await user.tab();
    await user.keyboard('{Escape}');
    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(button);
  });

  it('closes when a navigation link is chosen', async () => {
    const { user, button } = setup();
    await user.click(button);
    await user.click(screen.getByRole('link', { name: 'How it works' }));
    expect(button.getAttribute('aria-expanded')).toBe('false');
  });

  it('closes when the logo home link is chosen', async () => {
    const { user, button } = setup();
    await user.click(button);
    await user.click(screen.getByRole('link', { name: 'Meera Verma Studio home' }));
    expect(button.getAttribute('aria-expanded')).toBe('false');
  });

  it('starts with a skip link to the main content', () => {
    setup();
    const skip = screen.getByRole('link', { name: 'Skip to content' });
    expect(skip.getAttribute('href')).toBe('#main');
  });
});
