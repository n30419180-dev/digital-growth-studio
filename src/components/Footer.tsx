import { ExternalLink, Mail, MessageCircle, Phone, Printer } from 'lucide-react';
import { STUDIO_INFO } from '../data/catalogue';

export function Footer() {
  return (
    <footer className="bg-[#032A18] text-[#FAF7F0]">
      <div className="mx-auto max-w-6xl px-6 py-14 lg:px-8 lg:py-16">
        <div className="grid gap-10 border-b border-[#C89B2E]/30 pb-10 lg:grid-cols-12 lg:gap-12">
          {/* Brand & Founder Column */}
          <div className="lg:col-span-5">
            <p className="font-serif text-3xl font-semibold tracking-wide text-[#F5E7C1]">
              {STUDIO_INFO.name}
            </p>
            <p className="mt-2 font-serif text-lg italic text-[#E2B64D]">
              {STUDIO_INFO.tagline}
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#D4DFD7]">
              {STUDIO_INFO.promise}
            </p>
            <div className="mt-5 border-t border-[#C89B2E]/20 pt-4 text-xs leading-relaxed text-[#C7D6CC]">
              <p className="font-medium text-[#F5E7C1]">
                Founded by {STUDIO_INFO.founder.name}
              </p>
              <p className="mt-0.5">{STUDIO_INFO.founder.role}</p>
              <p className="mt-0.5">{STUDIO_INFO.location}</p>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3">
            <p className="text-xs font-medium tracking-[0.14em] text-[#E2B64D]">
              Explore
            </p>
            <nav
              aria-label="Footer navigation"
              className="mt-4 flex flex-col gap-2.5 text-sm text-[#DDE6DF]"
            >
              <a href="#about" className="w-fit hover:text-[#E2B64D]">
                About
              </a>
              <a href="#services" className="w-fit hover:text-[#E2B64D]">
                Services
              </a>
              <a href="#projects" className="w-fit hover:text-[#E2B64D]">
                Selected Projects
              </a>
              <a href="#packages" className="w-fit hover:text-[#E2B64D]">
                Packages
              </a>
              <a href="#terms" className="w-fit hover:text-[#E2B64D]">
                Terms &amp; Conditions
              </a>
              <a href="#contact" className="w-fit hover:text-[#E2B64D]">
                Contact
              </a>
            </nav>

            <button
              type="button"
              onClick={() => window.print()}
              className="no-print mt-6 inline-flex min-h-9 items-center gap-2 rounded-sm border border-[#C89B2E]/60 px-3.5 py-1.5 text-xs font-medium text-[#F5E7C1] transition-colors hover:bg-[#084027]"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              Print Catalogue
            </button>
          </div>

          {/* Contact & Social Column */}
          <div className="lg:col-span-4">
            <p className="text-xs font-medium tracking-[0.14em] text-[#E2B64D]">
              Contact &amp; Social
            </p>
            <ul className="mt-4 space-y-3 text-sm text-[#DDE6DF]">
              <li>
                <a
                  href={STUDIO_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 hover:text-[#E2B64D]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#E2B64D]" aria-hidden="true" />
                  <span className="tabular-nums">Call: {STUDIO_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={STUDIO_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-[#E2B64D]"
                >
                  <MessageCircle
                    className="h-4 w-4 shrink-0 text-[#E2B64D]"
                    aria-hidden="true"
                  />
                  <span className="tabular-nums">
                    WhatsApp: {STUDIO_INFO.whatsappDisplay}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${STUDIO_INFO.email}`}
                  className="inline-flex items-center gap-2.5 hover:text-[#E2B64D]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#E2B64D]" aria-hidden="true" />
                  <span className="break-all">{STUDIO_INFO.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={STUDIO_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-[#E2B64D]"
                >
                  <ExternalLink
                    className="h-4 w-4 shrink-0 text-[#E2B64D]"
                    aria-hidden="true"
                  />
                  <span>LinkedIn — Nisha Kahar</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-7 flex flex-col gap-2 text-xs text-[#C7D6CC] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {STUDIO_INFO.name} ({STUDIO_INFO.monogram}). All
            rights reserved.
          </p>
          <p>
            Founded by {STUDIO_INFO.founder.name} · {STUDIO_INFO.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
