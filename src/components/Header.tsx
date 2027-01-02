import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_ASSETS, STUDIO_INFO } from '../data/catalogue';
import { BrandImage } from './BrandImage';

interface HeaderProps {
  estimateCount: number;
  onOpenEstimate: () => void;
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Founder', href: '#founder' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
] as const;

export function Header({ estimateCount, onOpenEstimate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#DDD7C5] bg-[#F5F3EA]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Compact brand emblem + single-line wordmark */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#174D38]"
        >
          <span className="h-8 w-8 shrink-0 overflow-hidden rounded-[22%] ring-1 ring-[#B9A477]/55">
            <BrandImage
              src={BRAND_ASSETS.monogramIcon}
              alt="DGS logo"
              fallbackVariant="dark"
              className="h-full w-full scale-[1.06] object-cover"
            />
          </span>
          <span className="font-serif text-[18px] font-semibold tracking-[0.02em] text-[#174D38] sm:text-xl">
            {STUDIO_INFO.name}
          </span>
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 text-sm font-medium text-[#3B463F] lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 border-b border-transparent py-1 transition-colors duration-200 hover:border-[#B9A477] hover:text-[#174D38] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#174D38]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenEstimate}
            className="hidden min-h-10 items-center justify-center rounded-sm bg-[#174D38] px-5 py-2 text-sm font-medium text-[#FFFFFF] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#103829] sm:inline-flex focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174D38]"
          >
            {estimateCount > 0 ? `Request Quote (${estimateCount})` : 'Request Quote'}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm text-[#174D38] transition-colors hover:bg-[#ECE8DA] lg:hidden focus-visible:outline-2 focus-visible:outline-[#174D38]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-[#DDD7C5] bg-[#F5F3EA] px-6 py-4 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-11 items-center border-b border-[#E5DFCF] text-sm font-medium text-[#191C19] hover:text-[#174D38]"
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
              className="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-sm bg-[#174D38] px-5 py-2.5 text-sm font-medium text-[#FFFFFF] hover:bg-[#103829]"
            >
              {estimateCount > 0 ? `Request Quote (${estimateCount})` : 'Request Quote'}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
