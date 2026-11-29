/**
 * Approved strings copied verbatim from the client's CONTENT_AND_DESIGN_SPEC.txt.
 * Tests compare case-insensitively, because the spec writes the eyebrow in capitals
 * (rendered with CSS) and lowercases service and step descriptions after a dash.
 */
export const approvedCopy = [
  // Navigation and CTAs
  'Home',
  'What we do',
  'How it works',
  'Contact',
  'Start a conversation',
  'Explore our approach',
  // Hero
  'SMARTER WORK. CLEARER GROWTH.',
  'Make room for what comes next.',
  'Build a clearer plan, sharper process and more confident next step for your business.',
  // Benefits
  'Thoughtful strategy. Practical progress.',
  'Clarity',
  'Understand where things stand. Map your priorities, simplify the noise and identify what matters most.',
  'Structure',
  'Build a plan that fits your goals. Create practical milestones, owners and a realistic path forward.',
  'Momentum',
  'Turn good ideas into better actions. Make small improvements repeatable and track progress with confidence.',
  // Services
  'Support where it matters.',
  'Planning workshops',
  'turn business questions into actionable priorities.',
  'Process reviews',
  'identify bottlenecks and simplify everyday handoffs.',
  'Growth roadmaps',
  'align next steps, ownership and checkpoints.',
  // Process
  'Clear steps, real progress.',
  'Discover',
  'understand current context and priorities.',
  'Design',
  'agree a focused plan and practical timeline.',
  'Deliver',
  'support execution, review and refinement.',
  // Contact
  'Ready for a clearer next step?',
  "Tell us what you're building and what you would like to improve.",
  'Send an enquiry',
  // Footer
  '© 2026 Meera Verma Studio. All rights reserved.',
  'Privacy',
];

export const approvedMailto = 'mailto:hello@example.com?subject=Meera%20Verma%20Studio%20Enquiry';

export const normalise = (text) => text.replace(/\s+/g, ' ').trim().toLowerCase();
