import { useState, type CSSProperties, type MouseEvent } from 'react';
import { ArrowUpRight, Globe, Lock } from 'lucide-react';
import { SELECTED_PROJECTS } from '../data/catalogue';

const SHOWCASE_SLOTS = [
  {
    id: 'aara-atelier',
    tabLabel: 'Aara Atelier',
    displayDomain: 'aara-atelier.n30419180.workers.dev',
    caption: 'Boutique Concept',
    mobileTitle: 'Effortless Silhouettes',
    mobileSubtitle: 'Curated ethnic & contemporary fashion',
    mobileCta: 'Explore Collection',
    mobileAccent: '#174D38',
    mobileSurface: '#F5F3EA',
  },
  {
    id: 'the-courtyard-kitchen',
    tabLabel: 'Courtyard Kitchen',
    displayDomain: 'courtyard-kitchen.n30419180.workers.dev',
    caption: 'Restaurant Concept',
    mobileTitle: 'Good Food. Great Company.',
    mobileSubtitle: 'Contemporary Indian dining & enquiries',
    mobileCta: 'Explore Our Menu',
    mobileAccent: '#254231',
    mobileSurface: '#FAF6EE',
  },
  {
    id: 'glow-and-grace',
    tabLabel: 'Glow & Grace',
    displayDomain: 'glow-grace-beauty-studio.n30419180.workers.dev',
    caption: 'Salon Concept',
    mobileTitle: 'Feel Beautiful. Feel You.',
    mobileSubtitle: 'Haircare, skincare & bridal studio',
    mobileCta: 'Book Appointment',
    mobileAccent: '#7D545C',
    mobileSurface: '#FBF5F1',
  },
] as const;

export function HeroShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [tilt, setTilt] = useState({ x: 2, y: -4 });

  const activeSlot = SHOWCASE_SLOTS[activeIndex];
  const secondarySlot = SHOWCASE_SLOTS[(activeIndex + 1) % SHOWCASE_SLOTS.length];
  const mobileSlot = SHOWCASE_SLOTS[(activeIndex + 2) % SHOWCASE_SLOTS.length];

  const activeProject = SELECTED_PROJECTS.find((p) => p.id === activeSlot.id)!;
  const secondaryProject = SELECTED_PROJECTS.find((p) => p.id === secondarySlot.id)!;
  const mobileProject = SELECTED_PROJECTS.find((p) => p.id === mobileSlot.id)!;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (window.innerWidth < 1024) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      x: Number((relY * -6).toFixed(2)),
      y: Number((relX * 8 - 2).toFixed(2)),
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 2, y: -4 });
  };

  const tiltStyle = {
    '--tilt-x': `${tilt.x}deg`,
    '--tilt-y': `${tilt.y}deg`,
  } as CSSProperties;

  return (
    <div
      className="relative flex flex-col justify-center"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Subtle ambient background backdrop glow using DGS Forest Green & Muted Gold */}
      <div
        className="pointer-events-none absolute -inset-4 -z-10 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(23,77,56,0.10)_0%,rgba(185,164,119,0.12)_45%,rgba(245,243,234,0)_74%)]"
        aria-hidden="true"
      />

      {/* Interactive 3D Perspective Stage */}
      <div className="dgs-stage-perspective relative mx-auto w-full max-w-[660px] pt-6 pb-8 sm:pt-10 sm:pb-12">
        <div style={tiltStyle} className="dgs-stage-tilt relative">
          {/* 1. Floating Secondary Browser Window (Top-Right depth plane) */}
          <div className="dgs-enter-browser hidden sm:block absolute -top-8 -right-3 z-10 w-[44%] max-w-[260px]">
            <a
              href={secondaryProject.url}
              target="_blank"
              rel="noopener noreferrer"
              className="dgs-float-browser block overflow-hidden rounded-lg border border-[#DDD7C5] bg-[#FFFFFF] shadow-[0_22px_45px_-20px_rgba(25,28,25,0.28)] transition-transform duration-300 hover:scale-[1.03] hover:border-[#B9A477]"
              aria-label={`Open ${secondaryProject.name} concept preview`}
            >
              {/* Coded Browser Chrome */}
              <div className="flex items-center gap-1.5 border-b border-[#ECE8DA] bg-[#F5F3EA] px-2.5 py-1.5">
                <span className="h-2 w-2 rounded-full bg-[#D8C7A0]" aria-hidden="true" />
                <span className="h-2 w-2 rounded-full bg-[#DDD7C5]" aria-hidden="true" />
                <span className="h-2 w-2 rounded-full bg-[#174D38]/40" aria-hidden="true" />
                <div className="ml-1 flex min-w-0 flex-1 items-center gap-1 rounded-[3px] bg-[#FFFFFF] px-1.5 py-0.5 text-[8px] text-[#4B5B53]">
                  <Globe className="h-2 w-2 shrink-0 text-[#766238]" aria-hidden="true" />
                  <span className="truncate">{secondarySlot.tabLabel}</span>
                </div>
              </div>
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F5F3EA]">
                <img
                  src={secondaryProject.screenshotUrl}
                  alt={`${secondaryProject.name} browser preview`}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
                <div className="dgs-screen-glare pointer-events-none absolute inset-0" />
              </div>
            </a>
          </div>

          {/* 2. Main Realistic Laptop Mockup (Center anchor) */}
          <div className="dgs-enter-laptop relative z-20 mx-auto w-full sm:w-[92%]">
            <div className="dgs-float-laptop">
              {/* Laptop Lid / Aluminum Frame */}
              <div className="relative rounded-t-[14px] border border-[#2D332E] bg-[#191C19] p-2 pb-2.5 shadow-[0_32px_64px_-24px_rgba(25,28,25,0.42)] sm:p-2.5 sm:pb-3">
                {/* Webcam Notch */}
                <div
                  className="mx-auto mb-1.5 flex h-1.5 w-14 items-center justify-center rounded-full bg-[#0F120F]"
                  aria-hidden="true"
                >
                  <span className="h-1 w-1 rounded-full bg-[#2E3B33]" />
                </div>

                {/* Coded Browser Screen inside Laptop */}
                <div className="overflow-hidden rounded-[6px] border border-[#2A302B] bg-[#FFFFFF]">
                  {/* Browser Toolbar */}
                  <div className="flex items-center justify-between gap-2 border-b border-[#E5DFCF] bg-[#F5F3EA] px-3 py-1.5">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2 w-2 rounded-full bg-[#C9B387]" />
                      <span className="h-2 w-2 rounded-full bg-[#DCD6C4]" />
                      <span className="h-2 w-2 rounded-full bg-[#174D38]/55" />
                    </div>

                    <div className="flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-[4px] border border-[#E5DFCF] bg-[#FFFFFF] px-2.5 py-0.5 text-[10px] text-[#4B5B53]">
                      <Lock className="h-2.5 w-2.5 shrink-0 text-[#174D38]" aria-hidden="true" />
                      <span className="truncate font-medium">
                        {activeSlot.displayDomain}
                      </span>
                    </div>

                    <a
                      href={activeProject.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open live concept: ${activeProject.name}`}
                      className="inline-flex shrink-0 items-center text-[#174D38] transition-colors hover:text-[#766238]"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>

                  {/* Real Project Interface Viewport */}
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F5F3EA]">
                    <img
                      key={activeProject.id}
                      src={activeProject.screenshotUrl}
                      alt={`${activeProject.name} displayed on a laptop`}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top transition-opacity duration-300"
                    />
                    <div className="dgs-screen-glare pointer-events-none absolute inset-0" />
                  </div>
                </div>
              </div>

              {/* Laptop Machined Aluminum Base & Hinge */}
              <div className="relative mx-auto -mt-px h-3 w-[106%] -ml-[3%] rounded-b-[10px] border border-[#C8C3B6] bg-gradient-to-b from-[#E7E3D8] via-[#D8D3C6] to-[#BDB7A8] shadow-[0_18px_28px_-14px_rgba(25,28,25,0.45)] sm:h-3.5">
                <div
                  className="mx-auto h-1 w-16 rounded-b-sm bg-[#B5AFA0] sm:w-20"
                  aria-hidden="true"
                />
              </div>
              {/* Soft Desk Ground Shadow */}
              <div
                className="mx-auto mt-1 h-4 w-[88%] rounded-full bg-[#191C19]/16 blur-md"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* 3. Realistic Smartphone displaying coded Responsive Mobile UI (Bottom-Left foreground) */}
          <div className="dgs-enter-phone relative z-30 -mt-10 ml-1 w-[138px] sm:absolute sm:-bottom-8 sm:-left-6 sm:mt-0 sm:ml-0 sm:w-[138px] md:w-[146px]">
            <a
              href={mobileProject.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View responsive mobile concept: ${mobileProject.name}`}
              className="dgs-float-phone block rounded-[22px] border-[3px] border-[#262B27] bg-[#191C19] p-1 shadow-[0_24px_44px_-16px_rgba(25,28,25,0.45)] transition-transform duration-300 hover:scale-[1.03]"
            >
              {/* Speaker notch */}
              <div
                className="mx-auto mb-1 h-1.5 w-10 rounded-full bg-[#0C0E0C]"
                aria-hidden="true"
              />
              {/* Coded Mobile Website Interface */}
              <div
                className="overflow-hidden rounded-[14px] border border-[#DDD7C5]"
                style={{ backgroundColor: mobileSlot.mobileSurface }}
              >
                {/* Mini mobile header */}
                <div className="flex items-center justify-between border-b border-[#DDD7C5]/70 px-2.5 py-1.5">
                  <span className="truncate font-serif text-[8px] font-semibold tracking-wide text-[#191C19]">
                    {mobileSlot.tabLabel}
                  </span>
                  <div className="flex flex-col gap-[2px]" aria-hidden="true">
                    <span className="block h-[1px] w-2.5 bg-[#191C19]" />
                    <span className="block h-[1px] w-2.5 bg-[#191C19]" />
                  </div>
                </div>
                {/* Mini mobile hero */}
                <div className="px-2.5 pt-2.5 pb-2">
                  <p className="font-serif text-[11px] font-semibold leading-[1.15] text-[#191C19]">
                    {mobileSlot.mobileTitle}
                  </p>
                  <p className="mt-1 text-[7.5px] leading-snug text-[#4B5B53]">
                    {mobileSlot.mobileSubtitle}
                  </p>
                  <span
                    className="mt-2 inline-block rounded-[2px] px-2 py-0.5 text-[7px] font-medium text-[#FFFFFF]"
                    style={{ backgroundColor: mobileSlot.mobileAccent }}
                  >
                    {mobileSlot.mobileCta}
                  </span>
                </div>
                {/* Mini real screenshot strip */}
                <div className="relative h-14 w-full overflow-hidden border-t border-[#DDD7C5]/70">
                  <img
                    src={mobileProject.screenshotUrl}
                    alt={`${mobileProject.name} mobile layout preview`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-right-top"
                  />
                </div>
              </div>
              {/* Home indicator bar */}
              <div
                className="mx-auto mt-1.5 h-[2.5px] w-10 rounded-full bg-[#4A4F4B]"
                aria-hidden="true"
              />
            </a>
          </div>

          {/* 4. Floating Mini Coded Growth & Design Spec Card (Bottom-Right foreground) */}
          <div className="dgs-enter-card absolute right-0 -bottom-2 z-30 w-[184px] sm:right-0 sm:-bottom-5 sm:w-[214px]">
            <div className="dgs-float-card rounded-md border border-[#DDD7C5] bg-[#FFFFFF]/95 p-3 shadow-[0_20px_38px_-16px_rgba(25,28,25,0.3)] backdrop-blur-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[9px] font-medium tracking-[0.08em] text-[#766238]">
                  Responsive Design
                </span>
                <span className="text-[9px] font-medium tabular-nums text-[#174D38]">
                  Concept UI
                </span>
              </div>
              <p className="mt-1 font-serif text-xs font-semibold text-[#191C19] whitespace-nowrap">
                Desktop · Tablet · Mobile
              </p>
              {/* Coded rising bar micro-chart (structural motif, no fake client stats) */}
              <div className="mt-2.5 flex h-7 items-end gap-1.5" aria-hidden="true">
                {[38, 52, 46, 68, 62, 82, 95].map((height, idx) => (
                  <span
                    key={idx}
                    className="flex-1 rounded-t-[2px]"
                    style={{
                      height: `${height}%`,
                      backgroundColor: idx >= 5 ? '#174D38' : idx === 4 ? '#B9A477' : '#DDD7C5',
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Concept Switcher Controls */}
      <div className="mt-3 flex flex-wrap items-center justify-center gap-2 sm:mt-8">
        <span className="mr-1 text-[11px] font-medium text-[#4B5B53]">
          Preview concept:
        </span>
        {SHOWCASE_SLOTS.map((slot, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={slot.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-pressed={isActive}
              className={`min-h-8 rounded-sm px-3 py-1 text-[11px] font-medium whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174D38] ${
                isActive
                  ? 'bg-[#174D38] text-[#FFFFFF]'
                  : 'border border-[#DDD7C5] bg-[#FFFFFF] text-[#3B463F] hover:border-[#B9A477] hover:text-[#174D38]'
              }`}
            >
              {slot.tabLabel}
            </button>
          );
        })}
      </div>
    </div>
  );
}
