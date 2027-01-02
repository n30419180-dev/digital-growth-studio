import { Check, Globe, MapPin, Search, Share2 } from 'lucide-react';
import { STUDIO_INFO, STUDIO_MEDIA } from '../data/catalogue';
import { useGsapReveal } from '../hooks/useGsapReveal';

/* --------------------------------------------------------------------------
 * 1. Website Design & Development — Actual Uploaded Showcase Reel MP4
 * -------------------------------------------------------------------------- */
export function WebDesignVisual() {
  const ref = useGsapReveal<HTMLDivElement>({ y: 22, duration: 0.72 });

  return (
    <div
      ref={ref}
      className="mb-9 overflow-hidden rounded-sm border border-[#DDD7C5] bg-[#ECE8DA] p-5 sm:p-7 lg:p-8"
    >
      <div className="grid items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="text-xs font-medium tracking-[0.12em] text-[#766238]">
            Website Showcase
          </p>
          <h4 className="mt-2 font-serif text-2xl font-semibold leading-snug text-[#191C19]">
            Desktop &amp; mobile websites engineered for clarity
          </h4>
          <p className="mt-3 text-sm leading-relaxed text-[#3B463F]">
            Custom responsive pages with refined typography, smooth layouts, and clear
            WhatsApp and enquiry paths tailored to your business.
          </p>
          <ul className="mt-5 space-y-2 text-sm text-[#174D38]">
            <li className="flex items-center gap-2">
              <Check className="h-4 w-4 shrink-0 text-[#766238]" aria-hidden="true" />
              <span>Responsive on mobile, tablet &amp; desktop</span>
            </li>
            <li className="flex items-center gap-2">
              <Check className="h-4 w-4 shrink-0 text-[#766238]" aria-hidden="true" />
              <span>Clean enquiry &amp; WhatsApp integration</span>
            </li>
            <li className="flex items-center gap-2">
              <Check className="h-4 w-4 shrink-0 text-[#766238]" aria-hidden="true" />
              <span>Fast-loading semantic page structure</span>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-sm border border-[#D4CEBC] bg-[#141815] shadow-[0_24px_48px_-22px_rgba(25,28,25,0.38)]">
            <div className="flex items-center justify-between gap-2 border-b border-[#2B332E] bg-[#121613] px-4 py-2">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-[#B9A477]" />
                <span className="h-2 w-2 rounded-full bg-[#525E57]" />
                <span className="h-2 w-2 rounded-full bg-[#2E7A59]" />
              </div>
              <span className="truncate text-[11px] font-medium text-[#E4ECE7]">
                Website Design Showcase Reel
              </span>
              <span className="w-8 shrink-0" aria-hidden="true" />
            </div>
            <div className="aspect-[16/9] w-full overflow-hidden bg-[#141815]">
              <video
                src={STUDIO_MEDIA.webShowcaseVideo}
                poster={STUDIO_MEDIA.webShowcasePoster}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label="Animated website design showcase reel"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
 * 2. Digital Marketing & Growth — Actual Uploaded Dashboard Reel MP4
 * -------------------------------------------------------------------------- */
export function DigitalMarketingVisual() {
  const ref = useGsapReveal<HTMLDivElement>({ y: 22, duration: 0.72 });

  const pillars = [
    {
      title: 'Campaign Planning',
      description:
        'Structured ad, email, and promotional campaign direction aligned with your audience.',
    },
    {
      title: 'Analytics Clarity',
      description:
        'Clean reporting layouts that keep traffic trends, inquiries, and reach easy to review.',
    },
    {
      title: 'Conversion Focus',
      description:
        'Thoughtful landing flows and follow-up touchpoints designed to turn visits into conversations.',
    },
  ];

  return (
    <div
      ref={ref}
      className="overflow-hidden rounded-sm border border-[#DDD7C5] bg-[#191C19] p-5 text-[#F5F3EA] sm:p-7 lg:p-8"
    >
      <div className="grid items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-sm border border-[#2E3832] bg-[#111512] shadow-[0_24px_48px_-22px_rgba(0,0,0,0.55)]">
            <div className="flex items-center justify-between gap-2 border-b border-[#262E29] bg-[#121613] px-4 py-2">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-[#B9A477]" />
                <span className="h-2 w-2 rounded-full bg-[#525E57]" />
                <span className="h-2 w-2 rounded-full bg-[#2E7A59]" />
              </div>
              <span className="truncate text-[11px] font-medium text-[#D6C39A]">
                Digital Marketing Dashboard Reel
              </span>
              <span className="w-8 shrink-0" aria-hidden="true" />
            </div>
            <div className="aspect-[16/9] w-full overflow-hidden bg-[#111512]">
              <video
                src={STUDIO_MEDIA.marketingDashboardVideo}
                poster={STUDIO_MEDIA.marketingDashboardPoster}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label="Animated digital marketing dashboard preview reel"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-[#C7D1CA]">
            Illustrative dashboard interface reel—not claimed client metrics.
          </p>
        </div>

        <div className="flex flex-col justify-between gap-6 lg:col-span-4">
          <div>
            <p className="text-xs font-medium tracking-[0.12em] text-[#D6C39A]">
              Growth Thinking
            </p>
            <h4 className="mt-2 font-serif text-2xl font-semibold leading-snug text-[#FFFFFF]">
              Practical digital marketing built for measurable clarity
            </h4>
            <p className="mt-3 text-sm leading-relaxed text-[#DDE6DF]">
              From search and ad strategy to enquiry funnels, every campaign is scoped
              clearly around your business goals and budget.
            </p>
          </div>

          <div className="space-y-4 border-t border-[#2E3832] pt-5">
            {pillars.map((pillar) => (
              <div key={pillar.title}>
                <h5 className="font-serif text-base font-semibold text-[#EFE6D1]">
                  {pillar.title}
                </h5>
                <p className="mt-1 text-xs leading-relaxed text-[#C7D1CA]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
 * 3. Social Media Management — Spacious Editorial Feed & Calendar Visual
 * -------------------------------------------------------------------------- */
export function SocialMediaVisual() {
  const ref = useGsapReveal<HTMLDivElement>({ y: 22, duration: 0.72 });

  const calendarDays = [
    { day: 'Monday', format: 'Carousel Guide', note: 'Educate audience' },
    { day: 'Tuesday', format: 'Short Video', note: 'Process & story' },
    { day: 'Wednesday', format: 'Story Poll', note: 'Audience check-in' },
    { day: 'Thursday', format: 'Brand Feature', note: 'Visual identity' },
    { day: 'Friday', format: 'Enquiry Post', note: 'Clear WhatsApp CTA' },
  ];

  return (
    <div
      ref={ref}
      className="overflow-hidden rounded-sm border border-[#DDD7C5] bg-[#FFFFFF] p-5 sm:p-7 lg:p-8"
    >
      <div className="grid items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-2 text-xs font-medium tracking-[0.12em] text-[#766238]">
            <Share2 className="h-3.5 w-3.5 text-[#174D38]" aria-hidden="true" />
            <span>Content &amp; Social Systems</span>
          </div>
          <h4 className="mt-2 font-serif text-2xl font-semibold leading-snug text-[#191C19]">
            Cohesive feeds, templates &amp; monthly content calendars
          </h4>
          <p className="mt-3 text-sm leading-relaxed text-[#3B463F]">
            Consistent visual posts, story sequences, and planned publishing schedules
            that keep your business recognizable and active across social channels.
          </p>

          <div className="mt-6 space-y-2 border-t border-[#ECE8DA] pt-5">
            {calendarDays.map((item) => (
              <div
                key={item.day}
                className="flex items-center justify-between gap-3 rounded-sm bg-[#F5F3EA] px-3.5 py-2.5 text-xs"
              >
                <span className="font-semibold text-[#174D38]">{item.day}</span>
                <span className="font-medium text-[#191C19]">{item.format}</span>
                <span className="hidden text-[#4B5B53] sm:inline">{item.note}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-sm border border-[#DDD7C5] bg-[#F5F3EA] p-5">
            <div className="mb-4 flex items-center justify-between gap-2 border-b border-[#DDD7C5] pb-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#174D38] font-serif text-xs font-semibold text-[#EFE6D1]">
                  DGS
                </span>
                <div>
                  <p className="text-xs font-semibold text-[#191C19]">
                    digitalgrowthstudio
                  </p>
                  <p className="text-[11px] text-[#4B5B53]">Sample 6-post visual rhythm</p>
                </div>
              </div>
              <span className="text-[11px] font-medium text-[#766238]">
                Illustrative preview
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="flex aspect-square flex-col justify-between rounded-sm bg-[#174D38] p-4 text-[#F5F3EA] transition-transform duration-300 hover:-translate-y-0.5">
                <span className="text-[11px] text-[#D6C39A]">01 · Intro</span>
                <p className="font-serif text-base font-semibold leading-tight">
                  Web Design Essentials
                </p>
              </div>
              <div className="flex aspect-square flex-col items-center justify-center rounded-sm border border-[#DDD7C5] bg-[#FFFFFF] p-4 text-center transition-transform duration-300 hover:-translate-y-0.5">
                <span className="font-serif text-2xl font-semibold text-[#174D38]">
                  DGS
                </span>
                <span className="mt-1 text-xs font-medium text-[#766238]">
                  Visual Identity
                </span>
              </div>
              <div className="flex aspect-square flex-col justify-between rounded-sm bg-[#B9A477] p-4 text-[#191C19] transition-transform duration-300 hover:-translate-y-0.5">
                <span className="text-[11px] font-medium">03 · Guide</span>
                <p className="font-serif text-base font-semibold leading-tight">
                  Mobile-First Structure
                </p>
              </div>
              <div className="flex aspect-square flex-col justify-between rounded-sm border border-[#DDD7C5] bg-[#ECE8DA] p-4 text-[#191C19] transition-transform duration-300 hover:-translate-y-0.5">
                <span className="text-[11px] text-[#766238]">04 · Brand</span>
                <p className="font-serif text-base font-semibold leading-tight">
                  Consistent Colour Voice
                </p>
              </div>
              <div className="flex aspect-square flex-col justify-between rounded-sm bg-[#191C19] p-4 text-[#F5F3EA] transition-transform duration-300 hover:-translate-y-0.5">
                <span className="text-[11px] text-[#D6C39A]">05 · Search</span>
                <p className="font-serif text-base font-semibold leading-tight">
                  Clear SEO Basics
                </p>
              </div>
              <div className="flex aspect-square flex-col justify-between rounded-sm border border-[#174D38]/35 bg-[#FFFFFF] p-4 text-[#174D38] transition-transform duration-300 hover:-translate-y-0.5">
                <span className="text-[11px] text-[#766238]">06 · Action</span>
                <p className="font-serif text-base font-semibold leading-tight">
                  Book a Quote
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
 * 4. Branding & Creative Design — Actual Animated DGS GIF + Identity Board
 * -------------------------------------------------------------------------- */
export function BrandingVisual() {
  const ref = useGsapReveal<HTMLDivElement>({ y: 22, duration: 0.72 });

  const swatches = [
    { name: 'Forest Green', hex: '#174D38' },
    { name: 'Soft Muted Gold', hex: '#B9A477' },
    { name: 'Warm Ivory', hex: '#F5F3EA' },
    { name: 'Soft Black', hex: '#191C19' },
  ];

  return (
    <div
      ref={ref}
      className="mb-9 overflow-hidden rounded-sm border border-[#DDD7C5] bg-[#ECE8DA] p-5 sm:p-7 lg:p-8"
    >
      <div className="grid items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="text-xs font-medium tracking-[0.12em] text-[#766238]">
            Identity System
          </p>
          <h4 className="mt-2 font-serif text-2xl font-semibold leading-snug text-[#191C19]">
            Logos, typography &amp; complete brand identity guidelines
          </h4>
          <p className="mt-3 text-sm leading-relaxed text-[#3B463F]">
            From animated logo marks and curated colour palettes to practical
            guidelines that keep every digital and print touchpoint consistent.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-12 lg:col-span-8">
          {/* Actual Uploaded Animated DGS Brand Mark GIF */}
          <div className="overflow-hidden rounded-sm border border-[#DDD7C5] bg-[#F7F4EC] p-3 shadow-[0_14px_30px_-18px_rgba(25,28,25,0.22)] sm:col-span-7">
            <div className="flex aspect-[16/9] items-center justify-center overflow-hidden rounded-sm bg-[#F7F4EC]">
              <img
                src={STUDIO_MEDIA.monogramGif}
                alt="Animated Digital Growth Studio DGS logo reveal"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="mt-3 flex items-baseline justify-between gap-4 border-t border-[#E5DFCF] px-1 pt-3">
              <div>
                <p className="font-serif text-lg font-semibold leading-none text-[#191C19]">
                  Playfair Display
                </p>
                <p className="mt-1 text-xs text-[#4B5B53]">Display headings</p>
              </div>
              <div className="text-right">
                <p className="font-sans text-base font-medium leading-none text-[#191C19]">
                  Montserrat
                </p>
                <p className="mt-1 text-xs text-[#4B5B53]">Body &amp; interface</p>
              </div>
            </div>
          </div>

          {/* Palette Swatches */}
          <div className="flex flex-col justify-between gap-2.5 sm:col-span-5">
            {swatches.map((swatch) => (
              <div
                key={swatch.hex}
                className="flex items-center gap-3 rounded-sm border border-[#DDD7C5] bg-[#FFFFFF] p-3 transition-transform duration-200 hover:-translate-x-0.5"
              >
                <span
                  className="h-10 w-10 shrink-0 rounded-sm border border-[#DDD7C5]"
                  style={{ backgroundColor: swatch.hex }}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold text-[#191C19]">{swatch.name}</p>
                  <p className="font-mono text-xs tabular-nums text-[#4B5B53]">
                    {swatch.hex}
                  </p>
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
 * 5. SEO & Business Visibility — Search Snippet & Local Listing Visual
 * -------------------------------------------------------------------------- */
export function SeoVisibilityVisual() {
  const ref = useGsapReveal<HTMLDivElement>({ y: 22, duration: 0.72 });

  const checks = [
    'Unique page titles & clear meta descriptions',
    'Semantic HTML heading hierarchy for readability',
    'Mobile-friendly responsive layouts & clean alt text',
    'Local business details structured for discoverability',
  ];

  return (
    <div
      ref={ref}
      className="overflow-hidden rounded-sm border border-[#DDD7C5] bg-[#ECE8DA] p-5 sm:p-7 lg:p-8"
    >
      <div className="grid items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-2 text-xs font-medium tracking-[0.12em] text-[#766238]">
            <Search className="h-3.5 w-3.5 text-[#174D38]" aria-hidden="true" />
            <span>Search Readiness</span>
          </div>
          <h4 className="mt-2 font-serif text-2xl font-semibold leading-snug text-[#191C19]">
            Clear search foundations &amp; local business visibility
          </h4>
          <p className="mt-3 text-sm leading-relaxed text-[#3B463F]">
            Every website is structured so search engines and local customers can read
            your services quickly—with accurate metadata, headings, and contact info.
          </p>

          <ul className="mt-5 space-y-2.5 text-sm text-[#191C19]">
            {checks.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#174D38]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4 lg:col-span-7">
          {/* Search Input Mockup */}
          <div className="flex items-center gap-3 rounded-full border border-[#D4CEBC] bg-[#FFFFFF] px-5 py-3 text-sm text-[#191C19] shadow-[0_6px_18px_-10px_rgba(25,28,25,0.18)]">
            <Search className="h-4 w-4 shrink-0 text-[#174D38]" aria-hidden="true" />
            <span className="truncate">web design studio Gadarwara</span>
          </div>

          {/* Search Snippet Preview */}
          <div className="rounded-sm border border-[#DDD7C5] bg-[#FFFFFF] p-5">
            <div className="flex items-center gap-2 text-xs text-[#4B5B53]">
              <Globe className="h-3.5 w-3.5 shrink-0 text-[#174D38]" aria-hidden="true" />
              <span>Digital Growth Studio · Illustrative search preview</span>
            </div>
            <h5 className="mt-2 font-serif text-xl font-semibold leading-snug text-[#174D38]">
              Digital Growth Studio — Website Design, Branding &amp; Marketing
            </h5>
            <p className="mt-1.5 text-sm leading-relaxed text-[#3B463F]">
              Founder-led studio helping businesses build a stronger online presence
              with transparent pricing in Gadarwara, Madhya Pradesh, India.
            </p>
          </div>

          {/* Real Location Readiness Card */}
          <div className="flex flex-col justify-between gap-3 rounded-sm border border-[#B9A477]/50 bg-[#174D38] p-5 text-[#F5F3EA] sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <MapPin
                className="mt-0.5 h-5 w-5 shrink-0 text-[#D6C39A]"
                aria-hidden="true"
              />
              <div>
                <p className="font-serif text-lg font-semibold text-[#EFE6D1]">
                  {STUDIO_INFO.name}
                </p>
                <p className="text-xs text-[#DCE5DF]">{STUDIO_INFO.location}</p>
              </div>
            </div>
            <span className="text-xs font-medium text-[#D6C39A]">
              Local listing ready
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
