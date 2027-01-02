import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { STUDIO_INFO } from '../data/catalogue';

interface HeaderProps {
  estimateCount: number;
  onOpenEstimate: () => void;
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Packages', href: '#packages' },
  { label: 'Terms', href: '#terms' },
  { label: 'Contact', href: '#contact' },
] as const;

export function Header({ estimateCount, onOpenEstimate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2D9C8] bg-[#FAF7F0]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          className="font-serif text-xl font-semibold tracking-[0.04em] text-[#032A18] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#032A18]"
        >
          {STUDIO_INFO.name}
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#3C4B42]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 border-b border-transparent py-1 transition-colors duration-200 hover:border-[#C89B2E] hover:text-[#032A18] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#032A18]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenEstimate}
            className="hidden sm:inline-flex min-h-10 items-center justify-center rounded-sm bg-[#032A18] px-5 py-2 text-sm font-medium text-[#FAF7F0] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#084027] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#032A18]"
          >
            {estimateCount > 0 ? `Request Quote (${estimateCount})` : 'Request Quote'}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm text-[#032A18] transition-colors hover:bg-[#F3EEE3] lg:hidden focus-visible:outline-2 focus-visible:outline-[#032A18]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-[#E2D9C8] bg-[#FAF7F0] px-6 py-4 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-11 items-center border-b border-[#EFE8DA] text-sm font-medium text-[#1A2820] hover:text-[#032A18]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenEstimate();
              }}
              className="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-sm bg-[#032A18] px-5 py-2.5 text-sm font-medium text-[#FAF7F0] hover:bg-[#084027]"
            >
              {estimateCount > 0 ? `Request Quote (${estimateCount})` : 'Request Quote'}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
