/**
 * All page copy in one place, taken word for word from the client's approved
 * content specification. Components only lay this data out, so copy changes
 * (or a future registration section) never require touching markup.
 */

export const brand = {
  name: 'Meera Verma Studio',
  logoAlt: 'Meera Verma Studio',
};

/** Section ids used by every in-page link. */
export const sectionIds = {
  home: 'home',
  approach: 'approach',
  services: 'services',
  process: 'process',
  contact: 'contact',
  privacy: 'privacy',
};

const toAnchor = (id) => `#${id}`;

export const navigation = {
  links: [
    { label: 'Home', href: toAnchor(sectionIds.home) },
    { label: 'What we do', href: toAnchor(sectionIds.services) },
    { label: 'How it works', href: toAnchor(sectionIds.process) },
  ],
  cta: { label: 'Contact', href: toAnchor(sectionIds.contact) },
};

export const hero = {
  eyebrow: 'Smarter work. Clearer growth.',
  title: 'Make room for what comes next.',
  text: 'Build a clearer plan, sharper process and more confident next step for your business.',
  primaryCta: { label: 'Start a conversation', href: toAnchor(sectionIds.contact) },
  secondaryCta: { label: 'Explore our approach', href: toAnchor(sectionIds.approach) },
  imageAlt:
    'Illustration of a strategy dashboard with a rising trend chart and a completed checklist card.',
};

export const benefits = {
  title: 'Thoughtful strategy. Practical progress.',
  items: [
    {
      number: '01',
      title: 'Clarity',
      text: 'Understand where things stand. Map your priorities, simplify the noise and identify what matters most.',
    },
    {
      number: '02',
      title: 'Structure',
      text: 'Build a plan that fits your goals. Create practical milestones, owners and a realistic path forward.',
    },
    {
      number: '03',
      title: 'Momentum',
      text: 'Turn good ideas into better actions. Make small improvements repeatable and track progress with confidence.',
    },
  ],
};

export const services = {
  title: 'Support where it matters.',
  items: [
    { title: 'Planning workshops', text: 'Turn business questions into actionable priorities.' },
    { title: 'Process reviews', text: 'Identify bottlenecks and simplify everyday handoffs.' },
    { title: 'Growth roadmaps', text: 'Align next steps, ownership and checkpoints.' },
  ],
};

export const process = {
  title: 'Clear steps, real progress.',
  steps: [
    { title: 'Discover', text: 'Understand current context and priorities.' },
    { title: 'Design', text: 'Agree a focused plan and practical timeline.' },
    { title: 'Deliver', text: 'Support execution, review and refinement.' },
  ],
};

export const contact = {
  title: 'Ready for a clearer next step?',
  text: "Tell us what you're building and what you would like to improve.",
  cta: {
    label: 'Send an enquiry',
    href: 'mailto:hello@example.com?subject=Meera%20Verma%20Studio%20Enquiry',
  },
};

/** Brief notice required by the spec for a static page that collects no data. */
export const privacy = {
  title: 'Privacy',
  paragraphs: [
    'This is a static landing page. It uses no cookies, analytics or forms, and it does not collect any personal information.',
    'The enquiry link only opens a new message in your own email app. Nothing is sent from this page.',
  ],
};

export const footer = {
  copyright: '© 2026 Meera Verma Studio. All rights reserved.',
  links: [
    { label: 'Privacy', href: toAnchor(sectionIds.privacy) },
    { label: 'Contact', href: toAnchor(sectionIds.contact) },
  ],
};

export const a11y = {
  skipLink: 'Skip to content',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  homeLink: 'Meera Verma Studio home',
  primaryNav: 'Primary',
  footerNav: 'Footer',
};
