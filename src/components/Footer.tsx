import { Printer } from 'lucide-react';
import { STUDIO_INFO } from '../data/catalogue';

export function Footer() {
  return (
    <footer className="bg-[#032A18] text-[#FAF7F0]">
      <div className="mx-auto max-w-6xl px-6 py-14 lg:px-8 lg:py-16">
        <div className="flex flex-col gap-10 border-b border-[#C89B2E]/30 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-serif text-3xl font-semibold tracking-wide text-[#F5E7C1]">
              {STUDIO_INFO.name}
            </p>
            <p className="mt-2 font-serif text-lg italic text-[#E2B64D]">
              {STUDIO_INFO.tagline}
            </p>
            <p className="mt-3 max-w-md text-sm text-[#D4DFD7]">
              {STUDIO_INFO.promise}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-[#DDE6DF]">
            <a href="#about" className="hover:text-[#E2B64D]">
              About
            </a>
            <a href="#services" className="hover:text-[#E2B64D]">
              Services
            </a>
            <a href="#packages" className="hover:text-[#E2B64D]">
              Packages
            </a>
            <a href="#terms" className="hover:text-[#E2B64D]">
              Terms
            </a>
            <a href="#contact" className="hover:text-[#E2B64D]">
              Contact
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="no-print inline-flex min-h-9 items-center gap-2 rounded-sm border border-[#C89B2E]/60 px-3.5 py-1.5 text-xs font-medium text-[#F5E7C1] transition-colors hover:bg-[#084027]"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              Print Catalogue
            </button>
          </div>
        </div>

        <div className="mt-7 flex flex-col gap-2 text-xs text-[#C7D6CC] sm:flex-row sm:items-center sm:justify-between">
          <p>
            {STUDIO_INFO.location} · {STUDIO_INFO.email} ·{' '}
            <span className="tabular-nums">{STUDIO_INFO.whatsappDisplay}</span>
          </p>
          <p>
            © {new Date().getFullYear()} {STUDIO_INFO.name}. Founded by{' '}
            {STUDIO_INFO.founder.name}.
          </p>
        </div>
      </div>
    </footer>
  );
}
