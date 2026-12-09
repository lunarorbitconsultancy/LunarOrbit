import { AlertCircle, CheckCircle2, Mail } from 'lucide-react';
import { useState } from 'react';
import { SITE_INFO } from '../../config/site';
import {
  BUSINESS_ENQUIRY_TYPES,
  FORM_DISCLAIMER,
  GENERAL_ENQUIRY_TYPES,
} from '../../data/contactData';
import { Button } from '../ui';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeText(value) {
  return value.replace(/[<>]/g, '').trim();
}

/**
 * Accessible frontend-only enquiry form supporting Business and General enquiry modes.
 * Validates and sanitizes inputs without claiming backend transmission.
 */
export default function ContactForm({
  mode = 'business',
  initialService = '',
}) {
  const enquiryOptions =
    mode === 'business' ? BUSINESS_ENQUIRY_TYPES : GENERAL_ENQUIRY_TYPES;

  const defaultEnquiryType =
    mode === 'business' && initialService
      ? enquiryOptions.find((opt) =>
          opt.toLowerCase().includes(initialService.replace(/-/g, ' ').toLowerCase())
        ) ?? enquiryOptions[0]
      : enquiryOptions[0];

  const [values, setValues] = useState({
    fullName: '',
    email: '',
    enquiryType: defaultEnquiryType,
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submittedPreview, setSubmittedPreview] = useState(null);

  const validate = (formValues) => {
    const nextErrors = {};
    const name = sanitizeText(formValues.fullName);
    const email = sanitizeText(formValues.email);
    const subject = sanitizeText(formValues.subject);
    const message = sanitizeText(formValues.message);

    if (name.length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!EMAIL_PATTERN.test(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formValues.enquiryType) {
      nextErrors.enquiryType = 'Please select an enquiry type.';
    }
    if (subject.length < 4) {
      nextErrors.subject = 'Please enter a brief subject (at least 4 characters).';
    }
    if (message.length < 15) {
      nextErrors.message = 'Please provide a message of at least 15 characters.';
    }

    return nextErrors;
  };

  const handleChange = (field) => (event) => {
    const nextValue = event.target.value;
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submittedPreview) {
      setSubmittedPreview(null);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedPreview(null);
      return;
    }

    const sanitized = {
      fullName: sanitizeText(values.fullName),
      email: sanitizeText(values.email),
      enquiryType: values.enquiryType,
      subject: sanitizeText(values.subject),
      message: sanitizeText(values.message),
    };

    setErrors({});
    setSubmittedPreview(sanitized);
  };

  const idPrefix = `${mode}-form`;

  const targetEmail =
    mode === 'business'
      ? SITE_INFO.contact.email
      : SITE_INFO.contact.recruitmentEmail;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        {/* Full Name */}
        <div>
          <label
            htmlFor={`${idPrefix}-name`}
            className="mb-1.5 block text-sm font-semibold text-midnight-navy"
          >
            Full Name <span className="text-orbit-cyan-dark">*</span>
          </label>
          <input
            id={`${idPrefix}-name`}
            name="fullName"
            type="text"
            autoComplete="name"
            maxLength={100}
            value={values.fullName}
            onChange={handleChange('fullName')}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? `${idPrefix}-name-error` : undefined}
            placeholder="Jane Doe"
            className="w-full rounded-lg border border-midnight-navy/15 bg-white px-4 py-2.5 text-sm text-midnight-navy placeholder:text-secondary-navy/45 focus:border-orbit-cyan"
          />
          {errors.fullName && (
            <p
              id={`${idPrefix}-name-error`}
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.fullName}</span>
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor={`${idPrefix}-email`}
            className="mb-1.5 block text-sm font-semibold text-midnight-navy"
          >
            Email <span className="text-orbit-cyan-dark">*</span>
          </label>
          <input
            id={`${idPrefix}-email`}
            name="email"
            type="email"
            autoComplete="email"
            maxLength={120}
            value={values.email}
            onChange={handleChange('email')}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${idPrefix}-email-error` : undefined}
            placeholder="name@company.com"
            className="w-full rounded-lg border border-midnight-navy/15 bg-white px-4 py-2.5 text-sm text-midnight-navy placeholder:text-secondary-navy/45 focus:border-orbit-cyan"
          />
          {errors.email && (
            <p
              id={`${idPrefix}-email-error`}
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {/* Enquiry Type */}
        <div>
          <label
            htmlFor={`${idPrefix}-type`}
            className="mb-1.5 block text-sm font-semibold text-midnight-navy"
          >
            Enquiry Type <span className="text-orbit-cyan-dark">*</span>
          </label>
          <select
            id={`${idPrefix}-type`}
            name="enquiryType"
            value={values.enquiryType}
            onChange={handleChange('enquiryType')}
            aria-invalid={Boolean(errors.enquiryType)}
            aria-describedby={errors.enquiryType ? `${idPrefix}-type-error` : undefined}
            className="w-full rounded-lg border border-midnight-navy/15 bg-white px-4 py-2.5 text-sm text-midnight-navy focus:border-orbit-cyan"
          >
            {enquiryOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.enquiryType && (
            <p
              id={`${idPrefix}-type-error`}
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.enquiryType}</span>
            </p>
          )}
        </div>

        {/* Subject */}
        <div>
          <label
            htmlFor={`${idPrefix}-subject`}
            className="mb-1.5 block text-sm font-semibold text-midnight-navy"
          >
            Subject <span className="text-orbit-cyan-dark">*</span>
          </label>
          <input
            id={`${idPrefix}-subject`}
            name="subject"
            type="text"
            maxLength={140}
            value={values.subject}
            onChange={handleChange('subject')}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? `${idPrefix}-subject-error` : undefined}
            placeholder={
              mode === 'business'
                ? 'e.g., Senior Cloud Engineer staffing request'
                : 'e.g., Question about opportunities'
            }
            className="w-full rounded-lg border border-midnight-navy/15 bg-white px-4 py-2.5 text-sm text-midnight-navy placeholder:text-secondary-navy/45 focus:border-orbit-cyan"
          />
          {errors.subject && (
            <p
              id={`${idPrefix}-subject-error`}
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.subject}</span>
            </p>
          )}
        </div>
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor={`${idPrefix}-message`}
          className="mb-1.5 block text-sm font-semibold text-midnight-navy"
        >
          Message <span className="text-orbit-cyan-dark">*</span>
        </label>
        <textarea
          id={`${idPrefix}-message`}
          name="message"
          rows={5}
          maxLength={2000}
          value={values.message}
          onChange={handleChange('message')}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${idPrefix}-message-error` : undefined}
          placeholder="Share relevant role details, timeline, or questions..."
          className="w-full rounded-lg border border-midnight-navy/15 bg-white px-4 py-3 text-sm text-midnight-navy placeholder:text-secondary-navy/45 focus:border-orbit-cyan"
        />
        {errors.message && (
          <p
            id={`${idPrefix}-message-error`}
            role="alert"
            className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{errors.message}</span>
          </p>
        )}
      </div>

      <p className="text-xs leading-relaxed text-secondary-navy/75">
        {FORM_DISCLAIMER}
      </p>

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" variant="primary" size="lg">
          {mode === 'business'
            ? 'Validate Business Enquiry'
            : 'Validate General Enquiry'}
        </Button>
      </div>

      {submittedPreview && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-xl border border-orbit-cyan/35 bg-surface-light p-5 text-sm text-midnight-navy"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-orbit-cyan-dark"
              aria-hidden="true"
            />
            <div className="space-y-2">
              <p className="font-display font-semibold">
                Form validated locally (not transmitted)
              </p>
              <p className="text-secondary-navy/85">
                Thank you, {submittedPreview.fullName}. Because this is a frontend-only
                website without a backend server, your enquiry has{' '}
                <strong>not been sent or stored</strong>.
              </p>
              <a
                href={`mailto:${targetEmail}?subject=${encodeURIComponent(
                  `[${submittedPreview.enquiryType}] ${submittedPreview.subject}`
                )}&body=${encodeURIComponent(
                  `Name: ${submittedPreview.fullName}\nEmail: ${submittedPreview.email}\n\n${submittedPreview.message}`
                )}`}
                className="inline-flex items-center gap-1.5 font-semibold text-orbit-cyan-dark hover:text-midnight-navy"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Open in your email client ({targetEmail})</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </form>
  );
}
