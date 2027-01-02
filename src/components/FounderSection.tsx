import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { STUDIO_INFO, STUDIO_MEDIA } from '../data/catalogue';
import { useGsapReveal } from '../hooks/useGsapReveal';

export function FounderSection() {
  const [portraitFailed, setPortraitFailed] = useState(false);
  const revealRef = useGsapReveal<HTMLElement>({
    y: 26,
    duration: 0.78,
    stagger: 0.1,
    selector: '[data-founder-reveal]',
    start: 'top 82%',
  });

  return (
    <section
      id="founder"
      ref={revealRef}
      aria-labelledby="founder-heading"
      className="relative scroll-mt-16 overflow-x-clip border-b border-[#B9A477]/30 bg-[#174D38] py-16 text-[#F5F3EA] lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Natural Editorial Founder Portrait */}
          <div data-founder-reveal className="mx-auto w-full max-w-[440px] lg:col-span-5 lg:max-w-none">
            <div className="relative">
              {/* Subtle muted-gold offset editorial hairline frame */}
              <div
                className="pointer-events-none absolute -right-3 -bottom-3 hidden h-full w-full rounded-sm border border-[#B9A477]/50 sm:block"
                aria-hidden="true"
              />
              <figure className="relative overflow-hidden rounded-sm border border-[#B9A477]/40 bg-[#103829] shadow-[0_28px_56px_-24px_rgba(0,0,0,0.45)]">
                <div className="aspect-square w-full overflow-hidden">
                  {portraitFailed ? (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-[#103829] p-8 text-center">
                      <span className="font-serif text-5xl font-semibold text-[#D6C39A]">
                        NK
                      </span>
                      <span className="mt-3 text-sm text-[#DCE5DF]">
                        {STUDIO_INFO.founder.name}
                      </span>
                    </div>
                  ) : (
                    <img
                      src={STUDIO_MEDIA.founderPortrait}
                      alt="Nisha Kahar, Founder, Web Designer and Digital Marketer at Digital Growth Studio"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() => setPortraitFailed(true)}
                      className="h-full w-full object-cover object-top"
                    />
                  )}
                </div>
                <figcaption className="flex items-center justify-between gap-3 border-t border-[#B9A477]/30 bg-[#103829] px-5 py-3.5 text-xs">
                  <span className="font-serif text-sm font-semibold text-[#EFE6D1]">
                    {STUDIO_INFO.founder.name}
                  </span>
                  <span className="text-[#D6C39A]">{STUDIO_INFO.location}</span>
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Editorial Founder Story Copy */}
          <div className="lg:col-span-7">
            <p
              data-founder-reveal
              className="text-xs font-medium tracking-[0.18em] text-[#D6C39A]"
            >
              MEET THE FOUNDER
            </p>

            <h2
              id="founder-heading"
              data-founder-reveal
              className="mt-3 font-serif font-semibold leading-[1.12] text-[#FFFFFF]"
              style={{ fontSize: 'clamp(2rem, 3.2vw, 2.85rem)' }}
            >
              Creative Vision. Digital Thinking.{' '}
              <span className="italic text-[#D6C39A]">Personal Commitment.</span>
            </h2>

            <div
              data-founder-reveal
              className="my-6 h-px max-w-[200px] bg-gradient-to-r from-[#B9A477] to-transparent"
              aria-hidden="true"
            />

            <div data-founder-reveal>
              <p className="font-serif text-2xl font-semibold text-[#EFE6D1]">
                {STUDIO_INFO.founder.name}
              </p>
              <p className="mt-1 text-sm font-medium text-[#D6C39A]">
                {STUDIO_INFO.founder.role}
              </p>
            </div>

            <div
              data-founder-reveal
              className="mt-6 space-y-4 text-[15px] leading-[1.75] text-[#E6ECE8]"
            >
              <p>
                Digital Growth Studio is a founder-led creative digital studio built
                around a simple idea: helping businesses create a stronger and more
                meaningful digital presence.
              </p>
              <p>
                As the founder, I bring together website design, branding and digital
                marketing thinking to develop practical digital solutions for
                businesses.
              </p>
              <p>
                My focus is on thoughtful design, clear communication and creating
                digital experiences that help businesses present themselves
                professionally.
              </p>
            </div>

            <div
              data-founder-reveal
              className="mt-8 flex flex-wrap items-center gap-5"
            >
              <a
                href={STUDIO_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-[#F5F3EA] px-6 py-3 text-sm font-medium text-[#174D38] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#EFE6D1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6C39A]"
              >
                Connect With Me
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="border-b border-[#B9A477] pb-0.5 text-sm font-medium text-[#EFE6D1] transition-colors hover:border-[#FFFFFF] hover:text-[#FFFFFF]"
              >
                Start a conversation
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
