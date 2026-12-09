import { ArrowRight, ExternalLink, Globe, Mail, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ContactForm from '../components/contact/ContactForm';
import {
  Button,
  Container,
  PageHero,
  Reveal,
  Section,
  SectionHeading,
} from '../components/ui';
import { getValidSocialLinks, SITE_INFO } from '../config/site';
import { CONTACT_FINAL_CTA, CONTACT_HERO } from '../data/contactData';
import usePageMetadata from '../hooks/usePageMetadata';

/**
 * Contact Us page with publicly listed company contact details, validated frontend-only forms,
 * and strictly conditional verified office/social sections.
 */
export default function ContactPage() {
  usePageMetadata({
    title: 'Contact Us',
    description: CONTACT_HERO.description,
  });

  const [searchParams] = useSearchParams();
  const initialIntent = searchParams.get('intent') ?? '';
  const initialService = searchParams.get('service') ?? '';

  const [activeForm, setActiveForm] = useState(
    initialIntent === 'candidate' ? 'general' : 'business'
  );

  const validSocialLinks = getValidSocialLinks();
  const verifiedAddress = SITE_INFO.contact.verifiedOfficeAddress?.trim();

  return (
    <>
      {/* 1. Contact Hero */}
      <PageHero
        eyebrow={CONTACT_HERO.eyebrow}
        title={CONTACT_HERO.title}
        description={CONTACT_HERO.description}
      />

      {/* 2. Contact Information Cards (Publicly Listed Details) */}
      <Section surface="white" spacing="compact" aria-labelledby="contact-info-heading">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Public Contact Details"
              title="Direct Channels"
              description="Publicly listed business and recruitment contact channels for Lunar Orbit Consultancy."
              headingId="contact-info-heading"
            />
          </Reveal>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <article className="rounded-2xl border border-midnight-navy/10 bg-surface-light p-6">
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white text-orbit-cyan-dark shadow-xs">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-display text-lg font-semibold text-midnight-navy">
                Business Email
              </h3>
              <p className="mt-2 text-sm text-secondary-navy/85">
                <a
                  href={`mailto:${SITE_INFO.contact.email}`}
                  className="link-inline break-all"
                >
                  {SITE_INFO.contact.email}
                </a>
              </p>
            </article>

            <article className="rounded-2xl border border-midnight-navy/10 bg-surface-light p-6">
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white text-orbit-cyan-dark shadow-xs">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-display text-lg font-semibold text-midnight-navy">
                Recruitment Email
              </h3>
              <p className="mt-2 text-sm text-secondary-navy/85">
                <a
                  href={`mailto:${SITE_INFO.contact.recruitmentEmail}`}
                  className="link-inline break-all"
                >
                  {SITE_INFO.contact.recruitmentEmail}
                </a>
              </p>
            </article>

            <article className="rounded-2xl border border-midnight-navy/10 bg-surface-light p-6">
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white text-orbit-cyan-dark shadow-xs">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-display text-lg font-semibold text-midnight-navy">
                Telephone
              </h3>
              <p className="mt-2 text-sm text-secondary-navy/85">
                <a href={SITE_INFO.contact.phoneHref} className="link-inline">
                  {SITE_INFO.contact.phone}
                </a>
              </p>
            </article>

            <article className="rounded-2xl border border-midnight-navy/10 bg-surface-light p-6">
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white text-orbit-cyan-dark shadow-xs">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-display text-lg font-semibold text-midnight-navy">
                Presence &amp; Website
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-secondary-navy/85">
                {SITE_INFO.contact.recruitmentLocation}
              </p>
              <p className="mt-2 text-xs">
                <a
                  href={SITE_INFO.contact.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-inline inline-flex items-center gap-1"
                >
                  <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>lunarorbitinc.com</span>
                </a>
              </p>
            </article>
          </div>
        </Container>
      </Section>

      {/* 3 & 4. Business Enquiry Form & General Enquiry Form */}
      <Section surface="light" aria-labelledby="enquiry-forms-heading">
        <Container size="narrow">
          <Reveal>
            <SectionHeading
              eyebrow="Send an Enquiry"
              title="Choose Your Enquiry Pathway"
              description="Select Business Enquiry for staffing, consulting, or operations requests, or General Enquiry for candidate and general questions."
              align="center"
              headingId="enquiry-forms-heading"
            />
          </Reveal>

          <div className="mt-8">
            <div
              role="tablist"
              aria-label="Enquiry form type"
              className="mx-auto grid max-w-md grid-cols-2 gap-2 rounded-xl border border-midnight-navy/10 bg-white p-1.5"
            >
              <button
                id="business-tab"
                type="button"
                role="tab"
                aria-selected={activeForm === 'business'}
                aria-controls="business-panel"
                onClick={() => setActiveForm('business')}
                className={`cursor-pointer rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
                  activeForm === 'business'
                    ? 'bg-midnight-navy text-white shadow-xs'
                    : 'text-secondary-navy hover:text-midnight-navy'
                }`}
              >
                Business Enquiry
              </button>
              <button
                id="general-tab"
                type="button"
                role="tab"
                aria-selected={activeForm === 'general'}
                aria-controls="general-panel"
                onClick={() => setActiveForm('general')}
                className={`cursor-pointer rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
                  activeForm === 'general'
                    ? 'bg-midnight-navy text-white shadow-xs'
                    : 'text-secondary-navy hover:text-midnight-navy'
                }`}
              >
                General Enquiry
              </button>
            </div>

            <div className="mt-6 rounded-2xl border border-midnight-navy/10 bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
              {activeForm === 'business' ? (
                <div
                  id="business-panel"
                  role="tabpanel"
                  aria-labelledby="business-tab"
                >
                  <h3 className="mb-1 font-display text-xl font-semibold text-midnight-navy">
                    Business &amp; Talent Request Form
                  </h3>
                  <p className="mb-6 text-sm text-secondary-navy/80">
                    Share your staffing, software consulting, or business operations requirements.
                  </p>
                  <ContactForm
                    key={`business-${initialService}`}
                    mode="business"
                    initialService={initialService}
                  />
                </div>
              ) : (
                <div
                  id="general-panel"
                  role="tabpanel"
                  aria-labelledby="general-tab"
                >
                  <h3 className="mb-1 font-display text-xl font-semibold text-midnight-navy">
                    General &amp; Candidate Enquiry Form
                  </h3>
                  <p className="mb-6 text-sm text-secondary-navy/80">
                    For job seekers, vendor introductions, or general questions.
                  </p>
                  <ContactForm key="general" mode="general" />
                </div>
              )}
            </div>
          </div>
        </Container>
      </Section>

      {/* 5. Office Location Section — rendered only if a verified street address is configured */}
      {verifiedAddress && (
        <Section surface="white" spacing="compact" aria-labelledby="office-location-heading">
          <Container size="narrow">
            <div className="rounded-2xl border border-midnight-navy/10 bg-surface-light p-6 sm:p-8">
              <SectionHeading
                eyebrow="Office Location"
                title="Verified Office Address"
                headingId="office-location-heading"
              />
              <p className="mt-4 text-base text-secondary-navy">{verifiedAddress}</p>
            </div>
          </Container>
        </Section>
      )}

      {/* 6. Social Media Links — rendered only if valid URLs are configured */}
      {validSocialLinks.length > 0 && (
        <Section surface="white" spacing="compact" aria-labelledby="social-links-heading">
          <Container size="narrow" className="text-center">
            <h2
              id="social-links-heading"
              className="font-display text-xl font-semibold text-midnight-navy"
            >
              Connect on LinkedIn
            </h2>
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              {validSocialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-midnight-navy/15 bg-white px-4 py-2 text-sm font-medium text-midnight-navy transition-colors hover:border-orbit-cyan hover:text-orbit-cyan-dark"
                >
                  <span>{social.label}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </Container>
        </Section>
      )}

      {/* 7. Final Contact CTA */}
      <Section surface="navy" spacing="compact" aria-labelledby="contact-final-cta-heading">
        <Container size="narrow" className="text-center">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orbit-cyan">
              {CONTACT_FINAL_CTA.eyebrow}
            </p>
            <h2
              id="contact-final-cta-heading"
              className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl"
            >
              {CONTACT_FINAL_CTA.title}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base text-white/75">
              {CONTACT_FINAL_CTA.description}
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3.5">
              <Button
                to={CONTACT_FINAL_CTA.primaryCta.to}
                variant="primary"
                size="lg"
                icon={ArrowRight}
              >
                {CONTACT_FINAL_CTA.primaryCta.label}
              </Button>
              <Button
                to={CONTACT_FINAL_CTA.secondaryCta.to}
                variant="secondary-dark"
                size="lg"
              >
                {CONTACT_FINAL_CTA.secondaryCta.label}
              </Button>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
