import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from '../src/App.jsx';

describe('App', () => {
  it('renders the semantic page landmarks', () => {
    const { container } = render(<App />);
    for (const tag of ['header', 'nav', 'main', 'section', 'footer']) {
      expect(container.querySelector(tag), tag).not.toBeNull();
    }
  });
});
