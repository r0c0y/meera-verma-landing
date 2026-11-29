/**
 * Design tokens for Meera Verma Studio.
 * Colours come from the brand spec and the reference designs. Sizes scale
 * fluidly between the 390px mobile and 1440px desktop references.
 */

const MIN_VIEWPORT = 390;
const MAX_VIEWPORT = 1440;
const toRem = (px) => `${+(px / 16).toFixed(4)}rem`;

/** Linear clamp() from `minPx` at 390px wide to `maxPx` at 1440px wide. */
const fluid = (minPx, maxPx) => {
  const slope = (maxPx - minPx) / (MAX_VIEWPORT - MIN_VIEWPORT);
  const intercept = minPx - slope * MIN_VIEWPORT;
  return `clamp(${toRem(minPx)}, ${toRem(intercept)} + ${+(slope * 100).toFixed(4)}vw, ${toRem(maxPx)})`;
};

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#122D32', hover: '#1E434A' },
        lime: { DEFAULT: '#D8EF80', hover: '#C9E465' },
        sage: '#E9F2E8',
        canvas: '#F7F9F5',
        copy: '#426460',
        muted: '#52716A',
        teal: '#44716E',
        link: '#365653',
        line: '#E2EAE4',
        focus: '#637B28',
      },
      fontFamily: {
        sans: ['Arial', 'Helvetica', 'sans-serif'],
      },
      fontSize: {
        display: [fluid(34, 61), { lineHeight: '1.13' }],
        h2: [fluid(26, 37), { lineHeight: '1.25' }],
        h3: [fluid(17, 21), { lineHeight: '1.3' }],
        lead: [fluid(15, 21), { lineHeight: '1.65' }],
        body: [fluid(14, 17), { lineHeight: '1.6' }],
        eyebrow: [fluid(13, 17), { lineHeight: '1.5' }],
        nav: ['1.0625rem', { lineHeight: '1.25' }],
        button: [fluid(16, 19), { lineHeight: '1.2' }],
      },
      maxWidth: {
        content: '85rem' /* 1296px design content width plus 32px gutters */,
        body: '75rem' /* 1200px body width */,
      },
      spacing: {
        gutter: '1.125rem' /* 18px mobile side gutter */,
        header: fluid(75, 96),
        'hero-top': fluid(22, 60),
        'hero-pad': fluid(20, 46),
        section: fluid(40, 64),
        'card-pad': fluid(14, 26),
        'btn-x': fluid(18, 27),
        btn: fluid(49, 61),
      },
      width: {
        logo: fluid(170, 230),
      },
      borderRadius: {
        hero: fluid(24, 42),
        art: fluid(16, 24),
        card: fluid(15, 23),
      },
    },
  },
  plugins: [],
};
