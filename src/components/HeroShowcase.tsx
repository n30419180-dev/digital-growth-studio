import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  Check,
  Globe,
  MapPin,
  Pause,
  Play,
  Search,
  Share2,
} from 'lucide-react';
import { STUDIO_INFO, STUDIO_MEDIA } from '../data/catalogue';

type ServiceSlideId =
  | 'web'
  | 'marketing'
  | 'social'
  | 'branding'
  | 'seo';

interface ServiceSlide {
  id: ServiceSlideId;
  tabLabel: string;
  title: string;
  subtitle: string;
  caption: string;
  anchor: string;
}

const SERVICE_SLIDES: ServiceSlide[] = [
  {
    id: 'web',
    tabLabel: 'Website Design',
    title: 'Website Design & Development',
    subtitle: 'Responsive layouts crafted for clarity, speed, and customer enquiries.',
    caption: 'Showcase reel — Website design directions',
    anchor: '#websites',
  },
  {
    id: 'marketing',
    tabLabel: 'Digital Marketing',
    title: 'Digital Marketing & Growth',
    subtitle: 'Structured analytics, campaigns, and lead funnels built for business goals.',
    caption: 'Showcase reel — Illustrative marketing dashboard UI',
    anchor: '#digital-marketing',
  },
  {
    id: 'social',
    tabLabel: 'Social Media',
    title: 'Social Media Management',
    subtitle: 'Cohesive feed layouts, stories, and monthly publishing calendars.',
    caption: 'Illustrative social feed & content calendar preview',
    anchor: '#social-media',
  },
  {
    id: 'branding',
    tabLabel: 'Branding',
    title: 'Branding & Creative Design',
    subtitle: 'Logos, typography systems, colour palettes, and brand identity assets.',
    caption: 'Animated DGS identity mark & visual system',
    anchor: '#branding',
  },
  {
    id: 'seo',
    tabLabel: 'SEO & Visibility',
    title: 'SEO & Business Visibility',
    subtitle: 'Clean metadata, semantic headings, and local listing readiness.',
    caption: 'Illustrative search listing & on-page structure preview',
    anchor: '#seo-visibility',
  },
];

const AUTO_ADVANCE_MS = 7500;

function SocialShowcaseFrame() {
  const schedule = [
    { day: 'Mon', label: 'Carousel', tone: 'bg-[#174D38] text-[#F5F3EA]' },
    { day: 'Tue', label: 'Reel Cover', tone: 'bg-[#B9A477] text-[#191C19]' },
    { day: 'Wed', label: 'Story Set', tone: 'bg-[#FFFFFF] text-[#174D38] border border-[#DDD7C5]' },
    { day: 'Thu', label: 'Brand Post', tone: 'bg-[#191C19] text-[#F5F3EA]' },
    { day: 'Fri', label: 'Offer CTA', tone: 'bg-[#ECE8DA] text-[#191C19] border border-[#B9A477]/60' },
  ];

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#F5F3EA] p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3 border-b border-[#DDD7C5] pb-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#174D38] font-serif text-xs font-semibold text-[#EFE6D1]">
            DGS
          </span>
          <div>
            <p className="text-xs font-semibold text-[#191C19]">
              digitalgrowthstudio
            </p>
            <p className="text-[11px] text-[#4B5B53]">Feed Direction &amp; Planning</p>
          </div>
        </div>
        <Share2 className="h-4 w-4 shrink-0 text-[#174D38]" aria-hidden="true" />
      </div>

      <div className="my-4 grid flex-1 grid-cols-3 gap-2.5">
        <div className="flex flex-col justify-between rounded-sm bg-[#174D38] p-3 text-[#F5F3EA]">
          <span className="text-[11px] font-medium text-[#D6C39A]">01</span>
          <p className="font-serif text-sm font-semibold leading-tight sm:text-base">
            Modern Web Design
          </p>
        </div>
        <div className="flex flex-col items-center justify-center rounded-sm border border-[#DDD7C5] bg-[#FFFFFF] p-3 text-center">
          <span className="font-serif text-lg font-semibold text-[#174D38] sm:text-xl">
            DGS
          </span>
          <span className="mt-1 text-[11px] text-[#766238]">Brand Voice</span>
        </div>
        <div className="flex flex-col justify-between rounded-sm bg-[#B9A477] p-3 text-[#191C19]">
          <span className="text-[11px] font-medium">Tip</span>
          <p className="font-serif text-sm font-semibold leading-tight sm:text-base">
            Mobile First Clarity
          </p>
        </div>
      </div>

      <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
        {schedule.map((slot) => (
          <div
            key={slot.day}
            className={`rounded-sm px-2 py-2 text-center ${slot.tone}`}
          >
            <span className="block text-[11px] font-semibold">{slot.day}</span>
            <span className="mt-0.5 hidden truncate text-[10px] opacity-90 sm:block">
              {slot.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function BrandingShowcaseFrame() {
  const palette = [
    { name: 'Forest', hex: '#174D38' },
    { name: 'Gold', hex: '#B9A477' },
    { name: 'Ivory', hex: '#F5F3EA' },
    { name: 'Ink', hex: '#191C19' },
  ];

  return (
    <div className="grid h-full w-full grid-cols-1 bg-[#F5F1E7] sm:grid-cols-12">
      <div className="relative flex items-center justify-center overflow-hidden bg-[#F7F4EC] p-4 sm:col-span-7 sm:p-5">
        <img
          src={STUDIO_MEDIA.monogramGif}
          alt="Animated Digital Growth Studio monogram reveal"
          className="h-full max-h-[240px] w-full rounded-sm object-contain"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="flex flex-col justify-between border-t border-[#DDD7C5] bg-[#FFFFFF] p-4 sm:col-span-5 sm:border-t-0 sm:border-l sm:p-5">
        <div>
          <p className="text-[11px] font-medium tracking-[0.08em] text-[#766238]">
            Identity System
          </p>
          <p className="mt-2 font-serif text-2xl font-semibold leading-none text-[#191C19]">
            Playfair Display
          </p>
          <p className="mt-1.5 text-xs font-medium text-[#4B5B53]">
            Paired with Montserrat body typography
          </p>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2">
          {palette.map((item) => (
            <div
              key={item.hex}
              className="flex items-center gap-2 rounded-sm border border-[#E5DFCF] bg-[#F5F3EA] p-2"
            >
              <span
                className="h-6 w-6 shrink-0 rounded-[2px] border border-[#DDD7C5]"
                style={{ backgroundColor: item.hex }}
                aria-hidden="true"
              />
              <div className="min-w-0">
                <p className="truncate text-[11px] font-medium text-[#191C19]">
                  {item.name}
                </p>
                <p className="font-mono text-[10px] tabular-nums text-[#4B5B53]">
                  {item.hex}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SeoShowcaseFrame() {
  return (
    <div className="flex h-full w-full flex-col justify-between gap-3.5 bg-[#F5F3EA] p-5 sm:p-6">
      <div className="flex items-center gap-2.5 rounded-full border border-[#DDD7C5] bg-[#FFFFFF] px-4 py-2.5 shadow-[0_2px_8px_rgba(25,28,25,0.04)]">
        <Search className="h-4 w-4 shrink-0 text-[#174D38]" aria-hidden="true" />
        <span className="truncate text-xs font-medium text-[#191C19] sm:text-sm">
          web design studio Gadarwara
        </span>
      </div>

      <div className="rounded-sm border border-[#DDD7C5] bg-[#FFFFFF] p-4">
        <div className="flex items-center gap-2 text-xs text-[#4B5B53]">
          <Globe className="h-3.5 w-3.5 shrink-0 text-[#174D38]" aria-hidden="true" />
          <span className="truncate">Digital Growth Studio · Preview listing</span>
        </div>
        <p className="mt-1.5 font-serif text-base font-semibold leading-snug text-[#174D38] sm:text-lg">
          Digital Growth Studio — Web Design, Branding &amp; Marketing
        </p>
        <p className="mt-1 text-xs leading-relaxed text-[#3B463F]">
          Practical websites, cohesive branding, and structured search foundations
          with transparent pricing in Gadarwara, Madhya Pradesh.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-sm border border-[#DDD7C5] bg-[#174D38] px-4 py-3 text-[#F5F3EA]">
        <div className="flex items-center gap-2 text-xs">
          <MapPin className="h-4 w-4 shrink-0 text-[#D6C39A]" aria-hidden="true" />
          <span className="font-medium">{STUDIO_INFO.location}</span>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#DCE5DF]">
          <span className="inline-flex items-center gap-1">
            <Check className="h-3.5 w-3.5 text-[#D6C39A]" aria-hidden="true" />
            Meta structure
          </span>
          <span className="inline-flex items-center gap-1">
            <Check className="h-3.5 w-3.5 text-[#D6C39A]" aria-hidden="true" />
            Local readiness
          </span>
        </div>
      </div>
    </div>
  );
}

export function HeroShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReduced, setPrefersReduced] = useState(false);
  const stageContentRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const activeSlide = SERVICE_SLIDES[activeIndex];

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReduced(mq.matches);
    const handler = (event: MediaQueryListEvent) => setPrefersReduced(event.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (isPaused || prefersReduced) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SERVICE_SLIDES.length);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReduced]);

  useEffect(() => {
    const node = stageContentRef.current;
    if (!node || prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        node,
        { opacity: 0.25, scale: 0.985, y: 8 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.48,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [activeIndex, prefersReduced]);

  const handleSelect = (idx: number) => {
    setActiveIndex(idx);
  };

  return (
    <div
      ref={containerRef}
      className="relative flex flex-col"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Primary Animated Service Showcase Stage */}
      <div className="relative">
        {/* Subtle architectural offset accent framing strictly the stage card */}
        <div
          className="pointer-events-none absolute -right-2 -bottom-2 hidden h-full w-full rounded-sm border border-[#B9A477]/45 sm:block lg:-right-3 lg:-bottom-3"
          aria-hidden="true"
        />

        <div className="relative overflow-hidden rounded-sm border border-[#DDD7C5] bg-[#191C19] shadow-[0_28px_60px_-28px_rgba(25,28,25,0.45)]">
          {/* Clean Minimal Browser / Reel Top Strip */}
          <div className="flex items-center justify-between gap-3 border-b border-[#2B332E] bg-[#121613] px-4 py-2.5 text-[#F5F3EA]">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-[#B9A477]" />
              <span className="h-2 w-2 rounded-full bg-[#525E57]" />
              <span className="h-2 w-2 rounded-full bg-[#2E7A59]" />
            </div>

            <span className="truncate text-xs font-medium tracking-[0.04em] text-[#EFE6D1]">
              {activeSlide.title}
            </span>

            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={
                isPaused ? 'Resume automatic showcase rotation' : 'Pause automatic showcase rotation'
              }
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-sm text-[#D6C39A] transition-colors hover:bg-[#1E2621] hover:text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-[#B9A477]"
            >
              {isPaused ? (
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>

          {/* 16:9 Stage Content Area */}
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#131714]">
            <div ref={stageContentRef} className="h-full w-full">
              {activeSlide.id === 'web' && (
                <video
                  key="hero-web-video"
                  src={STUDIO_MEDIA.webShowcaseVideo}
                  poster={STUDIO_MEDIA.webShowcasePoster}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label="Website design and development animated showcase reel"
                  className="h-full w-full object-cover"
                />
              )}

              {activeSlide.id === 'marketing' && (
                <video
                  key="hero-marketing-video"
                  src={STUDIO_MEDIA.marketingDashboardVideo}
                  poster={STUDIO_MEDIA.marketingDashboardPoster}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label="Digital marketing dashboard animated showcase reel"
                  className="h-full w-full object-cover"
                />
              )}

              {activeSlide.id === 'social' && <SocialShowcaseFrame />}
              {activeSlide.id === 'branding' && <BrandingShowcaseFrame />}
              {activeSlide.id === 'seo' && <SeoShowcaseFrame />}
            </div>
          </div>

          {/* Clean Bottom Info Strip (never covers the media frames) */}
          <div className="flex flex-col justify-between gap-2 border-t border-[#2B332E] bg-[#174D38] px-4 py-3 text-[#F5F3EA] sm:flex-row sm:items-center sm:px-5">
            <div className="min-w-0">
              <p className="truncate text-xs font-medium text-[#D6C39A]">
                {activeSlide.caption}
              </p>
              <p className="mt-0.5 text-xs text-[#E4ECE7]">
                {activeSlide.subtitle}
              </p>
            </div>
            <a
              href={activeSlide.anchor}
              className="shrink-0 whitespace-nowrap border-b border-[#D6C39A] pb-0.5 text-xs font-medium text-[#EFE6D1] transition-colors hover:border-[#FFFFFF] hover:text-[#FFFFFF]"
            >
              View details
            </a>
          </div>
        </div>
      </div>

      {/* 5-Service Selector Strip */}
      <div
        role="tablist"
        aria-label="Preview studio services"
        className="mt-5 flex flex-wrap gap-1.5 sm:mt-6 lg:flex-nowrap"
      >
        {SERVICE_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={slide.id}
              role="tab"
              type="button"
              aria-selected={isActive}
              onClick={() => handleSelect(idx)}
              className={`relative min-h-10 flex-auto overflow-hidden rounded-sm px-2.5 py-2 text-center text-[11.5px] font-medium whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174D38] ${
                isActive
                  ? 'bg-[#174D38] text-[#FFFFFF]'
                  : 'border border-[#DDD7C5] bg-[#FFFFFF] text-[#3B463F] hover:border-[#B9A477] hover:text-[#174D38]'
              }`}
            >
              {slide.tabLabel}
              {isActive && !isPaused && !prefersReduced && (
                <span
                  aria-hidden="true"
                  className="dgs-tab-progress absolute bottom-0 left-0 h-[2px] w-full bg-[#B9A477]"
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
