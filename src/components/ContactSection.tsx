import { useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  BRAND_ASSETS,
  BUSINESS_TYPES,
  STUDIO_INFO,
} from '../data/catalogue';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  validateEnquiryForm,
  type EnquiryFormValues,
  type ValidationErrors,
} from '../utils/pricing';
import { BrandImage } from './BrandImage';

const INITIAL_FORM: EnquiryFormValues = {
  name: '',
  email: '',
  phone: '',
  businessName: '',
  businessType: 'Small Business',
  message: '',
};

export function ContactSection() {
  const [values, setValues] = useState<EnquiryFormValues>(INITIAL_FORM);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateEnquiryForm(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const lines = [
      `Hello ${STUDIO_INFO.founder.name},`,
      `I would like to enquire about ${STUDIO_INFO.name} services.`,
      '',
      `Name: ${values.name.trim()}`,
      values.businessName.trim() ? `Business: ${values.businessName.trim()}` : null,
      `Business Type: ${values.businessType}`,
      `Email: ${values.email.trim()}`,
      values.phone.trim() ? `Phone / WhatsApp: ${values.phone.trim()}` : null,
      '',
      'Project Details:',
      values.message.trim(),
    ].filter(Boolean);

    setSubmittedMessage(lines.join('\n'));
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-16 border-b border-[#DDD7C5] bg-[#F5F3EA] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Founder & Studio Contact Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.14em] text-[#766238]">
              Founder &amp; Contact
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#174D38] lg:text-4xl">
              Speak directly with the founder
            </h2>

            <div className="mt-7 flex items-center gap-4">
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-[18%]">
                <BrandImage
                  src={BRAND_ASSETS.monogramIcon}
                  alt="Digital Growth Studio monogram icon"
                  fallbackVariant="dark"
                  className="h-full w-full scale-[1.05] object-cover"
                />
              </div>
              <div>
                <h3 className="font-serif text-2xl font-semibold leading-tight text-[#174D38]">
                  {STUDIO_INFO.founder.name}
                </h3>
                <p className="mt-0.5 text-sm text-[#4B5B53]">
                  {STUDIO_INFO.founder.role}
                </p>
              </div>
            </div>

            <p className="mt-5 text-[15px] leading-relaxed text-[#3B463F]">
              {STUDIO_INFO.founder.bio}
            </p>

            <div className="mt-8 space-y-4 border-t border-[#DDD7C5] pt-6 text-sm">
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#766238]"
                  aria-hidden="true"
                />
                <div>
                  <span className="block text-xs text-[#4B5B53]">Location</span>
                  <span className="font-medium text-[#174D38]">
                    {STUDIO_INFO.location}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#766238]"
                  aria-hidden="true"
                />
                <div>
                  <span className="block text-xs text-[#4B5B53]">Phone</span>
                  <a
                    href={STUDIO_INFO.phoneHref}
                    className="font-medium tabular-nums text-[#174D38] underline decoration-[#B9A477]/60 underline-offset-4 hover:decoration-[#174D38]"
                  >
                    {STUDIO_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MessageCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#766238]"
                  aria-hidden="true"
                />
                <div>
                  <span className="block text-xs text-[#4B5B53]">WhatsApp</span>
                  <a
                    href={STUDIO_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium tabular-nums text-[#174D38] underline decoration-[#B9A477]/60 underline-offset-4 hover:decoration-[#174D38]"
                  >
                    {STUDIO_INFO.whatsappDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#766238]"
                  aria-hidden="true"
                />
                <div>
                  <span className="block text-xs text-[#4B5B53]">Email</span>
                  <a
                    href={`mailto:${STUDIO_INFO.email}`}
                    className="font-medium text-[#174D38] underline decoration-[#B9A477]/60 underline-offset-4 hover:decoration-[#174D38]"
                  >
                    {STUDIO_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <ExternalLink
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#766238]"
                  aria-hidden="true"
                />
                <div>
                  <span className="block text-xs text-[#4B5B53]">LinkedIn</span>
                  <a
                    href={STUDIO_INFO.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#174D38] underline decoration-[#B9A477]/60 underline-offset-4 hover:decoration-[#174D38]"
                  >
                    linkedin.com/in/nisha-kahar-3910a12b0
                  </a>
                </div>
              </div>
            </div>

            {/* Direct Contact Action Buttons */}
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <a
                href={STUDIO_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm bg-[#174D38] px-4 py-2.5 text-sm font-medium text-[#F5F3EA] whitespace-nowrap transition-colors duration-200 hover:bg-[#103829] sm:col-span-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174D38]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                Message Nisha on WhatsApp
              </a>
              <a
                href={STUDIO_INFO.phoneHref}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border border-[#174D38] bg-[#FFFFFF] px-4 py-2.5 text-sm font-medium text-[#174D38] whitespace-nowrap transition-colors duration-200 hover:bg-[#ECE8DA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174D38]"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                Call Now
              </a>
              <a
                href={`mailto:${STUDIO_INFO.email}`}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border border-[#D4CEBC] bg-[#FFFFFF] px-4 py-2.5 text-sm font-medium text-[#174D38] whitespace-nowrap transition-colors duration-200 hover:border-[#174D38] hover:bg-[#ECE8DA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174D38]"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                Send Email
              </a>
              <a
                href={STUDIO_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border border-[#D4CEBC] bg-[#FFFFFF] px-4 py-2.5 text-sm font-medium text-[#174D38] whitespace-nowrap transition-colors duration-200 hover:border-[#B9A477] hover:bg-[#ECE8DA] sm:col-span-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174D38]"
              >
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                View LinkedIn Profile
              </a>
            </div>
          </div>

          {/* Direct Project Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-sm border border-[#DDD7C5] bg-[#FFFFFF] p-7 lg:p-10">
              {submittedMessage ? (
                <div role="status" className="space-y-5">
                  <div>
                    <p className="text-xs font-medium tracking-[0.12em] text-[#766238]">
                      Enquiry Prepared
                    </p>
                    <h3 className="mt-2 font-serif text-3xl font-semibold text-[#174D38]">
                      Ready to send to {STUDIO_INFO.founder.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#3B463F]">
                      Your project brief is formatted below. Send it directly on
                      WhatsApp, open it in your email app, or copy the message text.
                    </p>
                  </div>

                  <pre className="whitespace-pre-wrap rounded-sm border border-[#DDD7C5] bg-[#F5F3EA] p-4 font-sans text-sm leading-relaxed text-[#191C19]">
                    {submittedMessage}
                  </pre>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsAppUrl(submittedMessage)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-[#174D38] px-5 py-2.5 text-sm font-medium text-[#F5F3EA] transition-colors hover:bg-[#103829]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Send via WhatsApp
                    </a>
                    <a
                      href={buildMailtoUrl(
                        `Project Enquiry — ${values.businessName || values.name}`,
                        submittedMessage
                      )}
                      className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-[#174D38] px-5 py-2.5 text-sm font-medium text-[#174D38] transition-colors hover:bg-[#ECE8DA]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      Open Email App
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-[#D4CEBC] px-4 py-2.5 text-sm font-medium text-[#3B463F] transition-colors hover:border-[#174D38] hover:text-[#174D38]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-[#174D38]" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          Copy Brief
                        </>
                      )}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedMessage(null);
                      setValues(INITIAL_FORM);
                      setErrors({});
                    }}
                    className="border-b border-[#B9A477] text-xs font-medium text-[#174D38] hover:border-[#174D38]"
                  >
                    Start another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-[#174D38]">
                      Request a Written Quotation
                    </h3>
                    <p className="mt-1 text-sm text-[#4B5B53]">
                      Tell us about your business and goals. Every project receives a
                      written quotation covering scope, timeline, and fees.
                    </p>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="mb-1.5 block text-xs font-medium text-[#24332A]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="enquiry-name"
                        type="text"
                        required
                        value={values.name}
                        onChange={(e) =>
                          setValues((prev) => ({ ...prev, name: e.target.value }))
                        }
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
                        placeholder="Your name"
                        className="h-11 w-full rounded-sm border border-[#D4CEBC] bg-[#F5F3EA] px-3.5 text-sm text-[#191C19] placeholder:text-[#78857D] focus:border-[#174D38] focus:outline-none"
                      />
                      {errors.name && (
                        <p
                          id="enquiry-name-error"
                          role="alert"
                          className="mt-1 text-xs font-medium text-[#9B2226]"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-email"
                        className="mb-1.5 block text-xs font-medium text-[#24332A]"
                      >
                        Email Address *
                      </label>
                      <input
                        id="enquiry-email"
                        type="email"
                        required
                        value={values.email}
                        onChange={(e) =>
                          setValues((prev) => ({ ...prev, email: e.target.value }))
                        }
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'enquiry-email-error' : undefined}
                        placeholder="you@business.com"
                        className="h-11 w-full rounded-sm border border-[#D4CEBC] bg-[#F5F3EA] px-3.5 text-sm text-[#191C19] placeholder:text-[#78857D] focus:border-[#174D38] focus:outline-none"
                      />
                      {errors.email && (
                        <p
                          id="enquiry-email-error"
                          role="alert"
                          className="mt-1 text-xs font-medium text-[#9B2226]"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-phone"
                        className="mb-1.5 block text-xs font-medium text-[#24332A]"
                      >
                        Phone / WhatsApp (Optional)
                      </label>
                      <input
                        id="enquiry-phone"
                        type="tel"
                        value={values.phone}
                        onChange={(e) =>
                          setValues((prev) => ({ ...prev, phone: e.target.value }))
                        }
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'enquiry-phone-error' : undefined}
                        placeholder="+91 98765 43210"
                        className="h-11 w-full rounded-sm border border-[#D4CEBC] bg-[#F5F3EA] px-3.5 text-sm text-[#191C19] placeholder:text-[#78857D] focus:border-[#174D38] focus:outline-none"
                      />
                      {errors.phone && (
                        <p
                          id="enquiry-phone-error"
                          role="alert"
                          className="mt-1 text-xs font-medium text-[#9B2226]"
                        >
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-business-type"
                        className="mb-1.5 block text-xs font-medium text-[#24332A]"
                      >
                        Business Category
                      </label>
                      <select
                        id="enquiry-business-type"
                        value={values.businessType}
                        onChange={(e) =>
                          setValues((prev) => ({
                            ...prev,
                            businessType: e.target.value,
                          }))
                        }
                        className="h-11 w-full rounded-sm border border-[#D4CEBC] bg-[#F5F3EA] px-3.5 text-sm text-[#191C19] focus:border-[#174D38] focus:outline-none"
                      >
                        {BUSINESS_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-business-name"
                      className="mb-1.5 block text-xs font-medium text-[#24332A]"
                    >
                      Business Name (Optional)
                    </label>
                    <input
                      id="enquiry-business-name"
                      type="text"
                      value={values.businessName}
                      onChange={(e) =>
                        setValues((prev) => ({
                          ...prev,
                          businessName: e.target.value,
                        }))
                      }
                      placeholder="Your shop, brand, or practice name"
                      className="h-11 w-full rounded-sm border border-[#D4CEBC] bg-[#F5F3EA] px-3.5 text-sm text-[#191C19] placeholder:text-[#78857D] focus:border-[#174D38] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-message"
                      className="mb-1.5 block text-xs font-medium text-[#24332A]"
                    >
                      Project Details *
                    </label>
                    <textarea
                      id="enquiry-message"
                      rows={4}
                      required
                      value={values.message}
                      onChange={(e) =>
                        setValues((prev) => ({ ...prev, message: e.target.value }))
                      }
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? 'enquiry-message-error' : undefined
                      }
                      placeholder="Share which service you need (e.g., Business Website, Logo Design, or Brand & Website Essentials) and your ideal timeline."
                      className="w-full rounded-sm border border-[#D4CEBC] bg-[#F5F3EA] p-3.5 text-sm text-[#191C19] placeholder:text-[#78857D] focus:border-[#174D38] focus:outline-none"
                    />
                    {errors.message && (
                      <p
                        id="enquiry-message-error"
                        role="alert"
                        className="mt-1 text-xs font-medium text-[#9B2226]"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-11 w-full items-center justify-center rounded-sm bg-[#174D38] px-6 py-3 text-sm font-medium text-[#F5F3EA] transition-colors hover:bg-[#103829] sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174D38]"
                  >
                    Prepare Quotation Request
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
