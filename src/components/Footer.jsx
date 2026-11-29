import { a11y, footer } from '../content/site.js';
import Container from './layout/Container.jsx';
import Logo from './ui/Logo.jsx';

/** Footer: wordmark (lazy-loaded, below the fold), copyright and secondary links. */
export default function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <Container className="flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <Logo lazy />
        <p className="text-body text-copy">{footer.copyright}</p>
        <nav aria-label={a11y.footerNav}>
          <ul className="flex gap-6">
            {footer.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-sm text-body font-semibold text-link underline-offset-4 hover:text-ink hover:underline"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </footer>
  );
}
