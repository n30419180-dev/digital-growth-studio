import { Check, Globe, Lock, MapPin, Search, Share2 } from 'lucide-react';
import { BRAND_ASSETS, STUDIO_INFO } from '../data/catalogue';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { BrandImage } from './BrandImage';

/* --------------------------------------------------------------------------
 * 1. Website Design & Development Visual (Desktop + Responsive Mobile)
 * -------------------------------------------------------------------------- */
export function WebDesignVisual() {
  const { ref, visible } = useScrollReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      data-visible={visible}
      className="dgs-reveal mb-9 overflow-hidden rounded-sm border border-[#DDD7C5] bg-[#ECE8DA] p-5 sm:p-7 lg:p-8"
    >
      <div className="grid items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="text-[11px] font-medium tracking-[0.14em] text-[#766238]">
            Responsive Craft
          </p>
          <h4 className="mt-2 font-serif text-2xl font-semibold leading-snug text-[#191C19]">
            Desktop &amp; mobile websites engineered together
          </h4>
          <p className="mt-2.5 text-sm leading-relaxed text-[#3B463F]">
            Every page adapts naturally across phones, tablets, and wide displays with
            clean typography, fast loading, and clear enquiry journeys.
          </p>
          <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-xs font-medium text-[#174D38]">
            <span>Mobile-first grids</span>
            <span aria-hidden="true">·</span>
            <span>Clear CTAs</span>
            <span aria-hidden="true">·</span>
            <span>Fast load</span>
          </div>
        </div>

        <div className="relative lg:col-span-8">
          <div className="relative mx-auto max-w-[600px] pb-4 sm:pb-0">
            {/* Desktop Browser Mockup */}
            <div className="dgs-float-laptop overflow-hidden rounded-md border border-[#D4CEBC] bg-[#FFFFFF] shadow-[0_24px_48px_-22px_rgba(25,28,25,0.28)] sm:w-[90%]">
              <div className="flex items-center gap-2 border-b border-[#ECE8DA] bg-[#F5F3EA] px-3 py-2">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2 w-2 rounded-full bg-[#B9A477]" />
                  <span className="h-2 w-2 rounded-full bg-[#DDD7C5]" />
                  <span className="h-2 w-2 rounded-full bg-[#174D38]/55" />
                </div>
                <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-[3px] border border-[#E5DFCF] bg-[#FFFFFF] px-2 py-0.5 text-[10px] text-[#4B5B53]">
                  <Lock className="h-2.5 w-2.5 shrink-0 text-[#174D38]" aria-hidden="true" />
                  <span className="truncate">courtyard-kitchen.n30419180.workers.dev</span>
                </div>
              </div>
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F5F3EA]">
                <img
                  src="/assets/projects/courtyard-kitchen.png"
                  alt="Desktop website design preview modeled on The Courtyard Kitchen concept"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
                <div className="dgs-screen-glare pointer-events-none absolute inset-0" />
              </div>
            </div>

            {/* Responsive Mobile Mockup */}
            <div className="dgs-float-phone relative z-10 -mt-14 ml-auto mr-2 w-[132px] rounded-[20px] border-[3px] border-[#262B27] bg-[#191C19] p-1 shadow-[0_22px_40px_-14px_rgba(25,28,25,0.45)] sm:absolute sm:right-0 sm:-bottom-5 sm:mt-0 sm:mr-0 sm:w-[144px]">
              <div
                className="mx-auto mb-1 h-1 w-8 rounded-full bg-[#0C0E0C]"
                aria-hidden="true"
              />
              <div className="overflow-hidden rounded-[12px] bg-[#FAF6EE]">
                <div className="border-b border-[#DDD7C5] px-2 py-1.5">
                  <span className="block font-serif text-[8px] font-semibold text-[#191C19]">
                    The Courtyard Kitchen
                  </span>
                </div>
                <div className="px-2 py-2">
                  <p className="font-serif text-[10px] font-semibold leading-tight text-[#174D38]">
                    Good Food. Great Company.
                  </p>
                  <p className="mt-1 text-[7px] leading-snug text-[#4B5B53]">
                    Menu, dining hours &amp; quick enquiry
                  </p>
                  <span className="mt-1.5 inline-block rounded-[2px] bg-[#174D38] px-1.5 py-0.5 text-[6.5px] font-medium text-[#FFFFFF]">
                    Explore Menu
                  </span>
                </div>
                <div className="h-12 overflow-hidden border-t border-[#DDD7C5]">
                  <img
                    src="/assets/projects/courtyard-kitchen.png"
                    alt="Mobile responsive layout preview"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-right"
                  />
                </div>
              </div>
              <div
                className="mx-auto mt-1 h-[2px] w-8 rounded-full bg-[#4A4F4B]"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
 * 2. Branding & Creative Design Visual (Identity Board, Type, Stationery)
 * -------------------------------------------------------------------------- */
export function BrandingVisual() {
  const { ref, visible } = useScrollReveal<HTMLDivElement>();

  const swatches = [
    { name: 'Forest Green', hex: '#174D38', light: true },
    { name: 'Muted Gold', hex: '#B9A477', light: false },
    { name: 'Warm Ivory', hex: '#F5F3EA', light: false },
    { name: 'Soft Black', hex: '#191C19', light: true },
  ];

  return (
    <div
      ref={ref}
      data-visible={visible}
      className="dgs-reveal mb-9 overflow-hidden rounded-sm border border-[#DDD7C5] bg-[#ECE8DA] p-5 sm:p-7 lg:p-8"
    >
      <div className="grid items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="text-[11px] font-medium tracking-[0.14em] text-[#766238]">
            Identity System
          </p>
          <h4 className="mt-2 font-serif text-2xl font-semibold leading-snug text-[#191C19]">
            Cohesive logos, typography &amp; brand stationery
          </h4>
          <p className="mt-2.5 text-sm leading-relaxed text-[#3B463F]">
            From primary marks and refined colour palettes to guidelines documents that
            keep your business consistent online and in print.
          </p>
        </div>

        {/* Identity Board Grid */}
        <div className="grid gap-4 sm:grid-cols-12 lg:col-span-8">
          {/* Logo & Stationery Mockup */}
          <div className="relative flex flex-col justify-between rounded-md border border-[#DDD7C5] bg-[#FFFFFF] p-5 shadow-[0_14px_30px_-18px_rgba(25,28,25,0.22)] sm:col-span-7">
            <div className="flex items-center justify-between text-[10px] font-medium tracking-[0.1em] text-[#766238]">
              <span>Logo &amp; Stationery</span>
              <span>Brand Board</span>
            </div>

            {/* Layered Business Cards */}
            <div className="relative my-5 flex items-center justify-center py-2">
              <div className="w-[78%] -rotate-3 rounded-sm bg-[#174D38] p-4 text-[#F5F3EA] shadow-[0_16px_30px_-12px_rgba(23,77,56,0.45)] transition-transform duration-500 hover:rotate-0">
                <div className="flex items-center gap-2.5">
                  <div className="h-9 w-9 shrink-0 overflow-hidden rounded-[20%] ring-1 ring-[#B9A477]/65">
                    <BrandImage
                      src={BRAND_ASSETS.monogramIcon}
                      alt="DGS brand mark on business card"
                      fallbackVariant="dark"
                      className="h-full w-full scale-[1.06] object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-serif text-sm font-semibold tracking-wide text-[#F5F3EA]">
                      Digital Growth Studio
                    </p>
                    <p className="text-[8.5px] tracking-[0.1em] text-[#D6C39A]">
                      Web · Branding · Digital
                    </p>
                  </div>
                </div>
                <div className="mt-4 border-t border-[#B9A477]/35 pt-2 text-[8.5px] text-[#DCE5DF]">
                  {STUDIO_INFO.founder.name} · {STUDIO_INFO.location}
                </div>
              </div>
            </div>

            {/* Typography Specimen */}
            <div className="flex items-baseline justify-between gap-4 border-t border-[#ECE8DA] pt-3">
              <div>
                <p className="font-serif text-xl font-semibold leading-none text-[#191C19]">
                  Aa Bb
                </p>
                <p className="mt-1 text-[10px] text-[#4B5B53]">Playfair Display</p>
              </div>
              <div className="text-right">
                <p className="font-sans text-lg font-medium leading-none text-[#191C19]">
                  Aa Bb
                </p>
                <p className="mt-1 text-[10px] text-[#4B5B53]">Montserrat</p>
              </div>
            </div>
          </div>

          {/* Color Palette Swatches */}
          <div className="flex flex-col gap-2.5 sm:col-span-5">
            {swatches.map((swatch) => (
              <div
                key={swatch.hex}
                className="flex items-center justify-between rounded-sm border border-[#DDD7C5] bg-[#FFFFFF] p-2.5 transition-transform duration-200 hover:-translate-x-0.5"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="h-9 w-9 shrink-0 rounded-sm border border-[#DDD7C5]"
                    style={{ backgroundColor: swatch.hex }}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium text-[#191C19]">{swatch.name}</p>
                    <p className="font-mono text-[10px] tabular-nums text-[#4B5B53]">
                      {swatch.hex}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
 * 3. Digital Marketing, Social Media & SEO Capabilities Showcase
 * -------------------------------------------------------------------------- */
export function CapabilitiesShowcase() {
  const { ref, visible } = useScrollReveal<HTMLElement>(0.1);

  const calendarDays = [
    { day: 'Mon', topic: 'Launch Reel', type: 'Video' },
    { day: 'Tue', topic: 'Service Guide', type: 'Carousel' },
    { day: 'Wed', topic: 'Studio Tip', type: 'Story' },
    { day: 'Thu', topic: 'Brand Story', type: 'Post' },
    { day: 'Fri', topic: 'Enquiry CTA', type: 'Static' },
  ];

  return (
    <section
      id="capabilities"
      ref={ref}
      data-visible={visible}
      aria-labelledby="capabilities-heading"
      className="dgs-reveal border-b border-[#DDD7C5] bg-[#ECE8DA] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#766238]">
              Digital Capabilities
            </p>
            <h2
              id="capabilities-heading"
              className="mt-2 font-serif text-3xl font-semibold text-[#174D38] lg:text-4xl"
            >
              Designed to Be Seen, Trusted &amp; Found
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#3B463F]">
              Beyond websites and branding, Digital Growth Studio builds practical
              campaign visuals, social media calendars, and clean search foundations.
            </p>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-[#4B5B53] md:text-right">
            The dashboards and search cards below are illustrative interface previews—not
            claimed client metrics.
          </p>
        </div>

        <div className="gold-divider-left mt-6 mb-10 max-w-md" aria-hidden="true" />

        <div className="grid gap-7 lg:grid-cols-3">
          {/* Card A: Digital Marketing Analytics Mockup */}
          <article className="flex h-full flex-col justify-between overflow-hidden rounded-sm border border-[#DDD7C5] bg-[#FFFFFF] p-6 transition-all duration-300 hover:border-[#B9A477] hover:shadow-[0_18px_36px_-22px_rgba(25,28,25,0.22)]">
            <div>
              <div className="flex items-center justify-between text-[11px] font-medium tracking-[0.08em] text-[#766238]">
                <span>Digital Marketing</span>
                <span className="text-[#4B5B53]">Preview UI</span>
              </div>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-[#191C19]">
                Analytics &amp; Campaigns
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#3B463F]">
                Clear reporting layouts, audience tracking, and structured campaign
                planning tailored to business goals.
              </p>

              {/* Coded Mini Analytics Dashboard */}
              <div className="mt-5 rounded-sm border border-[#E5DFCF] bg-[#F5F3EA] p-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-[11px] font-medium text-[#191C19]">
                    Engagement Trend
                  </span>
                  <span className="text-[10px] text-[#4B5B53]">Illustrative</span>
                </div>

                {/* Animated SVG Growth Curve */}
                <svg
                  viewBox="0 0 260 66"
                  className="mt-2.5 h-16 w-full overflow-visible"
                  role="img"
                  aria-label="Illustrative campaign engagement line chart"
                >
                  <line
                    x1="0"
                    y1="56"
                    x2="260"
                    y2="56"
                    stroke="#DDD7C5"
                    strokeWidth="1"
                  />
                  <line
                    x1="0"
                    y1="32"
                    x2="260"
                    y2="32"
                    stroke="#DDD7C5"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />
                  <path
                    d="M 4 50 C 42 48, 56 38, 92 40 C 128 42, 148 22, 186 24 C 216 26, 232 10, 256 8"
                    fill="none"
                    stroke="#174D38"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    className="dgs-chart-line"
                  />
                  <circle cx="256" cy="8" r="3.5" fill="#B9A477" />
                </svg>

                {/* Animated Bar Breakdown */}
                <div className="mt-3 flex h-12 items-end gap-2" aria-hidden="true">
                  {[35, 50, 44, 66, 60, 78, 92].map((h, i) => (
                    <div
                      key={i}
                      className="dgs-chart-bar flex-1 rounded-t-[2px]"
                      style={{
                        height: `${h}%`,
                        backgroundColor: i >= 5 ? '#174D38' : i === 4 ? '#B9A477' : '#D6D0BE',
                        animationDelay: `${i * 75}ms`,
                      }}
                    />
                  ))}
                </div>

                {/* Campaign Card Preview */}
                <div className="mt-3 flex items-center justify-between border-t border-[#E5DFCF] pt-2.5 text-[10px]">
                  <span className="font-medium text-[#191C19]">Local Reach Campaign</span>
                  <span className="text-[#174D38]">Planned Scope</span>
                </div>
              </div>
            </div>
          </article>

          {/* Card B: Social Media Management (Grid + Content Calendar) */}
          <article className="flex h-full flex-col justify-between overflow-hidden rounded-sm border border-[#DDD7C5] bg-[#FFFFFF] p-6 transition-all duration-300 hover:border-[#B9A477] hover:shadow-[0_18px_36px_-22px_rgba(25,28,25,0.22)]">
            <div>
              <div className="flex items-center justify-between text-[11px] font-medium tracking-[0.08em] text-[#766238]">
                <span>Social Media Management</span>
                <Share2 className="h-3.5 w-3.5 text-[#174D38]" aria-hidden="true" />
              </div>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-[#191C19]">
                Feed Grids &amp; Calendars
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#3B463F]">
                Consistent Instagram-style post layouts, story sets, and monthly content
                schedules aligned with your brand identity.
              </p>

              {/* Coded Mini Instagram Grid + Calendar */}
              <div className="mt-5 rounded-sm border border-[#E5DFCF] bg-[#F5F3EA] p-4">
                <div className="flex items-center justify-between pb-2.5">
                  <div className="flex items-center gap-2">
                    <span className="h-5 w-5 overflow-hidden rounded-full border border-[#B9A477]">
                      <BrandImage
                        src={BRAND_ASSETS.monogramIcon}
                        alt="Studio avatar"
                        fallbackVariant="dark"
                        className="h-full w-full scale-[1.06] object-cover"
                      />
                    </span>
                    <span className="text-[10px] font-semibold text-[#191C19]">
                      digitalgrowthstudio
                    </span>
                  </div>
                  <span className="text-[9px] text-[#4B5B53]">Grid Preview</span>
                </div>

                {/* 3x2 Creative Layout Tiles */}
                <div className="grid grid-cols-3 gap-1.5" aria-hidden="true">
                  <div className="flex aspect-square flex-col justify-between rounded-[3px] bg-[#174D38] p-1.5 text-[#F5F3EA]">
                    <span className="text-[7px] text-[#D6C39A]">01</span>
                    <span className="font-serif text-[8.5px] leading-tight">Web Design</span>
                  </div>
                  <div className="flex aspect-square flex-col items-center justify-center rounded-[3px] border border-[#DDD7C5] bg-[#FFFFFF] p-1.5 text-center">
                    <span className="font-serif text-xs font-semibold text-[#174D38]">
                      DGS
                    </span>
                    <span className="text-[6.5px] text-[#766238]">Identity</span>
                  </div>
                  <div className="flex aspect-square flex-col justify-between rounded-[3px] bg-[#B9A477] p-1.5 text-[#191C19]">
                    <span className="text-[7px] font-medium">Tip</span>
                    <span className="font-serif text-[8.5px] leading-tight">Mobile First</span>
                  </div>
                  <div className="flex aspect-square flex-col justify-between rounded-[3px] border border-[#DDD7C5] bg-[#ECE8DA] p-1.5 text-[#191C19]">
                    <span className="text-[7px] text-[#766238]">Brand</span>
                    <span className="font-serif text-[8.5px] leading-tight">Visual Voice</span>
                  </div>
                  <div className="flex aspect-square flex-col justify-between rounded-[3px] bg-[#191C19] p-1.5 text-[#F5F3EA]">
                    <span className="text-[7px] text-[#D6C39A]">Guide</span>
                    <span className="font-serif text-[8.5px] leading-tight">SEO Basics</span>
                  </div>
                  <div className="flex aspect-square flex-col justify-between rounded-[3px] border border-[#174D38]/30 bg-[#FFFFFF] p-1.5 text-[#174D38]">
                    <span className="text-[7px] text-[#766238]">CTA</span>
                    <span className="font-serif text-[8.5px] leading-tight">Get a Quote</span>
                  </div>
                </div>

                {/* Compact Content Calendar Strip */}
                <div className="mt-3 grid grid-cols-5 gap-1 border-t border-[#E5DFCF] pt-2.5">
                  {calendarDays.map((item) => (
                    <div
                      key={item.day}
                      className="rounded-[2px] bg-[#FFFFFF] px-1 py-1 text-center"
                    >
                      <span className="block text-[7.5px] font-semibold text-[#174D38]">
                        {item.day}
                      </span>
                      <span className="block truncate text-[6.5px] text-[#4B5B53]">
                        {item.type}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>

          {/* Card C: SEO & Business Visibility */}
          <article className="flex h-full flex-col justify-between overflow-hidden rounded-sm border border-[#DDD7C5] bg-[#FFFFFF] p-6 transition-all duration-300 hover:border-[#B9A477] hover:shadow-[0_18px_36px_-22px_rgba(25,28,25,0.22)]">
            <div>
              <div className="flex items-center justify-between text-[11px] font-medium tracking-[0.08em] text-[#766238]">
                <span>SEO &amp; Business Visibility</span>
                <Search className="h-3.5 w-3.5 text-[#174D38]" aria-hidden="true" />
              </div>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-[#191C19]">
                Search &amp; Local Listings
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#3B463F]">
                Clean on-page structure, readable metadata, and local listing readiness
                so customers can discover your business online.
              </p>

              {/* Coded Search Result & Local Listing Preview */}
              <div className="mt-5 space-y-3 rounded-sm border border-[#E5DFCF] bg-[#F5F3EA] p-4">
                {/* Search Bar */}
                <div className="flex items-center gap-2 rounded-full border border-[#DDD7C5] bg-[#FFFFFF] px-3 py-1.5 text-[10px] text-[#4B5B53]">
                  <Search className="h-3 w-3 shrink-0 text-[#174D38]" aria-hidden="true" />
                  <span className="truncate">web design studio Gadarwara</span>
                </div>

                {/* Search Snippet */}
                <div className="rounded-sm border border-[#E5DFCF] bg-[#FFFFFF] p-3">
                  <div className="flex items-center gap-1.5 text-[9px] text-[#4B5B53]">
                    <Globe className="h-2.5 w-2.5 text-[#174D38]" aria-hidden="true" />
                    <span className="truncate">Digital Growth Studio · Preview listing</span>
                  </div>
                  <p className="mt-1 font-serif text-[13px] font-semibold leading-snug text-[#174D38]">
                    Digital Growth Studio — Web Design &amp; Branding
                  </p>
                  <p className="mt-1 text-[9.5px] leading-snug text-[#4B5B53]">
                    Website design, branding and practical digital solutions with
                    transparent pricing in Gadarwara, MP.
                  </p>
                </div>

                {/* Local Business Listing + On-Page Checklist */}
                <div className="rounded-sm border border-[#E5DFCF] bg-[#FFFFFF] p-3">
                  <div className="flex items-start gap-2">
                    <MapPin
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#766238]"
                      aria-hidden="true"
                    />
                    <div className="text-[10px]">
                      <p className="font-semibold text-[#191C19]">
                        {STUDIO_INFO.name}
                      </p>
                      <p className="text-[#4B5B53]">{STUDIO_INFO.location}</p>
                    </div>
                  </div>
                  <div className="mt-2.5 space-y-1 border-t border-[#ECE8DA] pt-2 text-[9.5px] text-[#3B463F]">
                    <p className="flex items-center gap-1.5">
                      <Check className="h-3 w-3 text-[#174D38]" aria-hidden="true" />
                      Page titles &amp; meta descriptions
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Check className="h-3 w-3 text-[#174D38]" aria-hidden="true" />
                      Semantic heading hierarchy
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
