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
      className="border-b border-[#E2D9C8] bg-[#FAF7F0] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Founder & Studio Contact Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.14em] text-[#845A06]">
              Founder &amp; Contact
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#032A18] lg:text-4xl">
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
                <h3 className="font-serif text-2xl font-semibold leading-tight text-[#032A18]">
                  {STUDIO_INFO.founder.name}
                </h3>
                <p className="mt-0.5 text-sm text-[#4A5B51]">
                  {STUDIO_INFO.founder.role}
                </p>
              </div>
            </div>

            <p className="mt-5 text-[15px] leading-relaxed text-[#38473F]">
              {STUDIO_INFO.founder.bio}
            </p>

            <div className="mt-8 space-y-4 border-t border-[#E2D9C8] pt-6 text-sm">
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#845A06]"
                  aria-hidden="true"
                />
                <div>
                  <span className="block text-xs text-[#4A5B51]">Location</span>
                  <span className="font-medium text-[#032A18]">
                    {STUDIO_INFO.location}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#845A06]"
                  aria-hidden="true"
                />
                <div>
                  <span className="block text-xs text-[#4A5B51]">Phone</span>
                  <a
                    href={STUDIO_INFO.phoneHref}
                    className="font-medium tabular-nums text-[#032A18] underline decoration-[#C89B2E]/60 underline-offset-4 hover:decoration-[#032A18]"
                  >
                    {STUDIO_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MessageCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#845A06]"
                  aria-hidden="true"
                />
                <div>
                  <span className="block text-xs text-[#4A5B51]">WhatsApp</span>
                  <a
                    href={STUDIO_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium tabular-nums text-[#032A18] underline decoration-[#C89B2E]/60 underline-offset-4 hover:decoration-[#032A18]"
                  >
                    {STUDIO_INFO.whatsappDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#845A06]"
                  aria-hidden="true"
                />
                <div>
                  <span className="block text-xs text-[#4A5B51]">Email</span>
                  <a
                    href={`mailto:${STUDIO_INFO.email}`}
                    className="font-medium text-[#032A18] underline decoration-[#C89B2E]/60 underline-offset-4 hover:decoration-[#032A18]"
                  >
                    {STUDIO_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <ExternalLink
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#845A06]"
                  aria-hidden="true"
                />
                <div>
                  <span className="block text-xs text-[#4A5B51]">LinkedIn</span>
                  <a
                    href={STUDIO_INFO.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#032A18] underline decoration-[#C89B2E]/60 underline-offset-4 hover:decoration-[#032A18]"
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
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm bg-[#032A18] px-4 py-2.5 text-sm font-medium text-[#FAF7F0] whitespace-nowrap transition-colors duration-200 hover:bg-[#084027] sm:col-span-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#032A18]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                Message Nisha on WhatsApp
              </a>
              <a
                href={STUDIO_INFO.phoneHref}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border border-[#032A18] bg-[#FFFFFF] px-4 py-2.5 text-sm font-medium text-[#032A18] whitespace-nowrap transition-colors duration-200 hover:bg-[#F3EEE3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#032A18]"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                Call Now
              </a>
              <a
                href={`mailto:${STUDIO_INFO.email}`}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border border-[#D8CEBB] bg-[#FFFFFF] px-4 py-2.5 text-sm font-medium text-[#032A18] whitespace-nowrap transition-colors duration-200 hover:border-[#032A18] hover:bg-[#F3EEE3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#032A18]"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                Send Email
              </a>
              <a
                href={STUDIO_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border border-[#D8CEBB] bg-[#FFFFFF] px-4 py-2.5 text-sm font-medium text-[#032A18] whitespace-nowrap transition-colors duration-200 hover:border-[#C89B2E] hover:bg-[#F3EEE3] sm:col-span-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#032A18]"
              >
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                View LinkedIn Profile
              </a>
            </div>
          </div>

          {/* Direct Project Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-sm border border-[#E2D9C8] bg-[#FFFFFF] p-7 lg:p-10">
              {submittedMessage ? (
                <div role="status" className="space-y-5">
                  <div>
                    <p className="text-xs font-medium tracking-[0.12em] text-[#845A06]">
                      Enquiry Prepared
                    </p>
                    <h3 className="mt-2 font-serif text-3xl font-semibold text-[#032A18]">
                      Ready to send to {STUDIO_INFO.founder.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#38473F]">
                      Your project brief is formatted below. Send it directly on
                      WhatsApp, open it in your email app, or copy the message text.
                    </p>
                  </div>

                  <pre className="whitespace-pre-wrap rounded-sm border border-[#E2D9C8] bg-[#FAF7F0] p-4 font-sans text-sm leading-relaxed text-[#1A2820]">
                    {submittedMessage}
                  </pre>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsAppUrl(submittedMessage)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-[#032A18] px-5 py-2.5 text-sm font-medium text-[#FAF7F0] transition-colors hover:bg-[#084027]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Send via WhatsApp
                    </a>
                    <a
                      href={buildMailtoUrl(
                        `Project Enquiry — ${values.businessName || values.name}`,
                        submittedMessage
                      )}
                      className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-[#032A18] px-5 py-2.5 text-sm font-medium text-[#032A18] transition-colors hover:bg-[#F3EEE3]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      Open Email App
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-[#D8CEBB] px-4 py-2.5 text-sm font-medium text-[#38473F] transition-colors hover:border-[#032A18] hover:text-[#032A18]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-[#032A18]" aria-hidden="true" />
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
                    className="border-b border-[#C89B2E] text-xs font-medium text-[#032A18] hover:border-[#032A18]"
                  >
                    Start another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-[#032A18]">
                      Request a Written Quotation
                    </h3>
                    <p className="mt-1 text-sm text-[#4A5B51]">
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
                        className="h-11 w-full rounded-sm border border-[#D8CEBB] bg-[#FAF7F0] px-3.5 text-sm text-[#1A2820] placeholder:text-[#78857D] focus:border-[#032A18] focus:outline-none"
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
                        className="h-11 w-full rounded-sm border border-[#D8CEBB] bg-[#FAF7F0] px-3.5 text-sm text-[#1A2820] placeholder:text-[#78857D] focus:border-[#032A18] focus:outline-none"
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
                        className="h-11 w-full rounded-sm border border-[#D8CEBB] bg-[#FAF7F0] px-3.5 text-sm text-[#1A2820] placeholder:text-[#78857D] focus:border-[#032A18] focus:outline-none"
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
                        className="h-11 w-full rounded-sm border border-[#D8CEBB] bg-[#FAF7F0] px-3.5 text-sm text-[#1A2820] focus:border-[#032A18] focus:outline-none"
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
                      className="h-11 w-full rounded-sm border border-[#D8CEBB] bg-[#FAF7F0] px-3.5 text-sm text-[#1A2820] placeholder:text-[#78857D] focus:border-[#032A18] focus:outline-none"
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
                      className="w-full rounded-sm border border-[#D8CEBB] bg-[#FAF7F0] p-3.5 text-sm text-[#1A2820] placeholder:text-[#78857D] focus:border-[#032A18] focus:outline-none"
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
                    className="inline-flex min-h-11 w-full items-center justify-center rounded-sm bg-[#032A18] px-6 py-3 text-sm font-medium text-[#FAF7F0] transition-colors hover:bg-[#084027] sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#032A18]"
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
