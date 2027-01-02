import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';
import { STUDIO_INFO } from '../data/catalogue';
import { HeroShowcase } from './HeroShowcase';

interface HeroSectionProps {
  onOpenEstimate: () => void;
}

export function HeroSection({ onOpenEstimate }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          '[data-hero-stagger]',
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        );
        gsap.fromTo(
          '[data-hero-stage]',
          { opacity: 0, y: 24, scale: 0.98 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.85,
            delay: 0.14,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        );
      }, heroRef);
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative overflow-x-clip border-b border-[#DDD7C5] bg-[#F5F3EA] pt-10 pb-14 lg:pt-14 lg:pb-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p
                data-hero-stagger
                className="text-xs font-medium tracking-[0.14em] text-[#766238]"
              >
                Digital Growth Studio · Web, Brand &amp; Marketing
              </p>

              <h1
                data-hero-stagger
                className="mt-4 font-serif font-semibold leading-[1.09] tracking-[-0.015em] text-[#191C19]"
                style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.3rem)' }}
              >
                Turning Business Visions Into{' '}
                <span className="italic text-[#174D38]">Digital Experiences.</span>
              </h1>

              <p
                data-hero-stagger
                className="mt-5 max-w-lg text-[15px] leading-relaxed text-[#3B463F] sm:text-base"
              >
                We help businesses build a stronger digital presence through thoughtful
                website design, branding and digital marketing solutions.
              </p>

              <div
                data-hero-stagger
                className="mt-8 flex flex-wrap items-center gap-3"
              >
                <a
                  href="#services"
                  className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-[#174D38] px-5 py-3 text-sm font-medium text-[#FFFFFF] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#103829] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174D38]"
                >
                  Explore Our Services
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex min-h-11 items-center justify-center rounded-sm border border-[#174D38] bg-transparent px-5 py-3 text-sm font-medium text-[#174D38] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#ECE8DA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174D38]"
                >
                  Let&apos;s Work Together
                </a>
              </div>

              <div data-hero-stagger className="mt-5">
                <button
                  type="button"
                  onClick={onOpenEstimate}
                  className="border-b border-[#B9A477] pb-0.5 text-xs font-medium text-[#174D38] transition-colors hover:border-[#174D38]"
                >
                  Or build a transparent project estimate
                </button>
              </div>
            </div>

            {/* Quiet Regional & Founder Metadata Line */}
            <div
              data-hero-stagger
              className="mt-9 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-[#DDD7C5] pt-5 text-xs text-[#4B5B53]"
            >
              <span>Founded by {STUDIO_INFO.founder.name}</span>
              <span aria-hidden="true">·</span>
              <span>{STUDIO_INFO.location}</span>
            </div>
          </div>

          {/* Right Animated Service Showcase Stage */}
          <div data-hero-stage className="lg:col-span-7">
            <HeroShowcase />
          </div>
        </div>

        {/* Full-Width Key Catalogue Strip (preserves pricing clarity) */}
        <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-[#DDD7C5] pt-8 md:grid-cols-4">
          <div>
            <dt className="text-xs font-medium text-[#4B5B53]">Starting Website</dt>
            <dd className="mt-1 font-serif text-2xl font-semibold tabular-nums text-[#174D38]">
              ₹6,999 <span className="font-sans text-sm font-normal text-[#4B5B53]">/ $149</span>
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-[#4B5B53]">Logo Design</dt>
            <dd className="mt-1 font-serif text-2xl font-semibold tabular-nums text-[#174D38]">
              ₹2,499 <span className="font-sans text-sm font-normal text-[#4B5B53]">/ $79</span>
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-[#4B5B53]">Payment Structure</dt>
            <dd className="mt-1 font-serif text-2xl font-semibold tabular-nums text-[#174D38]">
              50 · 30 · 20
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-[#4B5B53]">Post-Launch Support</dt>
            <dd className="mt-1 font-serif text-2xl font-semibold tabular-nums text-[#174D38]">
              15 Days
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
