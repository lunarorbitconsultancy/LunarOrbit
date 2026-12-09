import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  FOOTER_COLUMNS,
  getValidSocialLinks,
  SITE_INFO,
} from '../../config/site';
import BrandLogo from '../BrandLogo';
import { Container } from '../ui';

const CURRENT_YEAR = new Date().getFullYear();

/**
 * Global dark-navy corporate footer driven by centralized site configuration.
 */
export default function Footer() {
  const validSocialLinks = getValidSocialLinks();

  return (
    <footer className="border-t border-white/10 bg-midnight-navy text-white">
      <Container className="py-14 md:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Brand Introduction & Contact Placeholders */}
          <div className="lg:col-span-4">
            <BrandLogo tone="dark" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
              {SITE_INFO.footerSummary}
            </p>

            <ul className="mt-6 space-y-2.5 text-sm text-white/75">
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-orbit-cyan" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_INFO.contact.email}`}
                  className="transition-colors hover:text-white"
                >
                  {SITE_INFO.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-orbit-cyan" aria-hidden="true" />
                <a
                  href={SITE_INFO.contact.phoneHref}
                  className="transition-colors hover:text-white"
                >
                  {SITE_INFO.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-orbit-cyan" aria-hidden="true" />
                <span>{SITE_INFO.contact.presence}</span>
              </li>
            </ul>

            {validSocialLinks.length > 0 && (
              <div className="mt-6 flex flex-wrap items-center gap-3">
                {validSocialLinks.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-xs font-medium text-white/85 transition-colors hover:border-lunar-gold hover:text-lunar-gold"
                  >
                    <span>{social.label}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Centralized Navigation Columns */}
          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-8 lg:pl-8">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title}>
                <h2 className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-lunar-gold">
                  {column.title}
                </h2>
                <ul className="mt-4 space-y-1.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="inline-block py-1 text-sm text-white/75 transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>
            &copy; {CURRENT_YEAR} {SITE_INFO.name}. All rights reserved.
          </p>
          <p>{SITE_INFO.tagline}</p>
        </div>
      </Container>
    </footer>
  );
}
