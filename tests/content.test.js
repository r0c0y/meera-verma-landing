import { describe, expect, it } from 'vitest';
import * as site from '../src/content/site.js';
import { approvedCopy, approvedMailto, normalise } from './approved-copy.js';

/** Collects every string value in the content module. */
const allStrings = (value) =>
  typeof value === 'string'
    ? [value]
    : Object.values(value ?? {}).flatMap((child) => allStrings(child));

describe('content/site.js', () => {
  const corpus = normalise(allStrings(site).join(' | '));

  it.each(approvedCopy)('contains the approved string "%s"', (text) => {
    expect(corpus).toContain(normalise(text));
  });

  it('uses the exact mailto link from the spec', () => {
    expect(site.contact.cta.href).toBe(approvedMailto);
  });

  it('points every in-page link at a known section id', () => {
    const ids = Object.values(site.sectionIds);
    const anchors = allStrings(site).filter((s) => s.startsWith('#'));
    expect(anchors.length).toBeGreaterThan(0);
    for (const anchor of anchors) expect(ids).toContain(anchor.slice(1));
  });
});
