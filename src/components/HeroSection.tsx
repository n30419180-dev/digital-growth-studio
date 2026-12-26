import { ArrowRight } from 'lucide-react';
import { BRAND_ASSETS, STUDIO_INFO } from '../data/catalogue';
import { BrandImage } from './BrandImage';

interface HeroSectionProps {
  onOpenEstimate: () => void;
}

export function HeroSection({ onOpenEstimate }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative border-b border-[#E2D9C8] bg-[#FAF7F0] pt-10 pb-16 lg:pt-16 lg:pb-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#845A06]">
                Professional Services &amp; Pricing Catalogue
              </p>

              {/* Official Horizontal DGS Lockup blended seamlessly on cotton ivory */}
              <div className="mt-4 max-w-md lg:max-w-lg">
                <BrandImage
                  src={BRAND_ASSETS.horizontalLockup}
                  alt="Digital Growth Studio — Your Vision. Our Digital Expertise."
                  fallbackVariant="light"
                  className="h-auto w-full object-contain brightness-[1.04] contrast-[1.06] mix-blend-multiply"
                />
              </div>

              <div className="gold-divider-left my-7 max-w-md" aria-hidden="true" />

              <h1
                className="font-serif font-semibold leading-[1.08] tracking-[-0.015em] text-[#032A18]"
                style={{ fontSize: 'clamp(2.35rem, 4.2vw, 3.6rem)' }}
              >
                Professional Digital Solutions. Transparent Pricing.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#38473F] lg:text-[17px]">
                Thoughtful website design, branding, and practical digital solutions for
                small businesses, startups, boutiques, restaurants, salons, and
                independent professionals—delivered with clear scope and written quotes.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <a
                  href="#services"
                  className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-[#032A18] px-7 py-3 text-sm font-medium text-[#FAF7F0] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#084027] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#032A18]"
                >
                  Explore Services
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={onOpenEstimate}
                  className="inline-flex min-h-11 items-center border-b border-[#C89B2E] px-1 py-2 text-sm font-medium text-[#032A18] whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-[#032A18] hover:text-[#084027] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#032A18]"
                >
                  Build a Project Estimate
                </button>
              </div>
            </div>

            {/* Quiet Regional & Founder Metadata Line */}
            <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#E2D9C8] pt-5 text-xs text-[#4A5B51]">
              <span>Founded by {STUDIO_INFO.founder.name}</span>
              <span aria-hidden="true">·</span>
              <span>{STUDIO_INFO.founder.role}</span>
              <span aria-hidden="true">·</span>
              <span>{STUDIO_INFO.location}</span>
            </div>
          </div>

          {/* Right Emerald Monogram Feature Frame */}
          <div className="flex flex-col justify-center lg:col-span-5">
            <div className="relative flex h-full flex-col items-center justify-center rounded-sm bg-[#032A18] p-8 lg:p-10">
              {/* Clipped container trims outer black corner margin outside the gold rim */}
              <div className="w-full max-w-[288px] overflow-hidden rounded-[20%] ring-1 ring-[#C89B2E]/45">
                <BrandImage
                  src={BRAND_ASSETS.monogramIcon}
                  alt="Digital Growth Studio emerald and gold monogram"
                  fallbackVariant="dark"
                  className="aspect-square w-full scale-[1.06] object-cover"
                />
              </div>

              <div className="mt-7 w-full border-t border-[#C89B2E]/35 pt-5 text-center">
                <p className="font-serif text-xl italic text-[#F5E7C1]">
                  {STUDIO_INFO.tagline}
                </p>
                <p className="mt-1.5 text-xs tracking-wide text-[#D4DFD7]">
                  India (INR) &amp; International (USD) written quotations
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Key Catalogue Strip */}
        <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-[#E2D9C8] pt-8 md:grid-cols-4">
          <div>
            <dt className="text-xs font-medium text-[#4A5B51]">Starting Website</dt>
            <dd className="mt-1 font-serif text-2xl font-semibold tabular-nums text-[#032A18]">
              ₹6,999 <span className="text-sm font-sans font-normal text-[#4A5B51]">/ $149</span>
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-[#4A5B51]">Logo Design</dt>
            <dd className="mt-1 font-serif text-2xl font-semibold tabular-nums text-[#032A18]">
              ₹2,499 <span className="text-sm font-sans font-normal text-[#4A5B51]">/ $79</span>
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-[#4A5B51]">Payment Structure</dt>
            <dd className="mt-1 font-serif text-2xl font-semibold tabular-nums text-[#032A18]">
              50 · 30 · 20
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-[#4A5B51]">Post-Launch Support</dt>
            <dd className="mt-1 font-serif text-2xl font-semibold tabular-nums text-[#032A18]">
              15 Days
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
