import { Check, Minus, Plus } from 'lucide-react';
import {
  CATALOGUE_ITEMS,
  INTERNATIONAL_RATES,
  type CatalogueItem,
  type CurrencyCode,
  type FilterTab,
} from '../data/catalogue';
import {
  formatCurrency,
  formatItemPriceLabel,
  getItemUnitPrice,
  type SelectedEstimateItem,
} from '../utils/pricing';
import { PortfolioSection } from './PortfolioSection';
import {
  BrandingVisual,
  DigitalMarketingVisual,
  SeoVisibilityVisual,
  SocialMediaVisual,
  WebDesignVisual,
} from './ServiceVisuals';

interface ServicesCatalogueProps {
  currency: CurrencyCode;
  onCurrencyChange: (next: CurrencyCode) => void;
  activeTab: FilterTab;
  onTabChange: (tab: FilterTab) => void;
  selections: SelectedEstimateItem[];
  onToggleItem: (itemId: string) => void;
  onUpdateQuantity: (itemId: string, nextQty: number) => void;
  onOpenEstimate: () => void;
}

const FILTER_TABS: { id: FilterTab; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'websites', label: 'Websites' },
  { id: 'marketing', label: 'Digital Marketing' },
  { id: 'social', label: 'Social Media' },
  { id: 'branding', label: 'Branding' },
  { id: 'seo', label: 'SEO & Visibility' },
  { id: 'portfolio', label: 'Selected Projects' },
  { id: 'packages', label: 'Packages' },
  { id: 'addons', label: 'Add-Ons' },
  { id: 'monthly', label: 'Monthly Support' },
  { id: 'international', label: 'International' },
];

export function ServicesCatalogue({
  currency,
  onCurrencyChange,
  activeTab,
  onTabChange,
  selections,
  onToggleItem,
  onUpdateQuantity,
  onOpenEstimate,
}: ServicesCatalogueProps) {
  const getSelection = (id: string) => selections.find((s) => s.itemId === id);

  const websites = CATALOGUE_ITEMS.filter((i) => i.category === 'websites');
  const branding = CATALOGUE_ITEMS.filter((i) => i.category === 'branding');
  const packages = CATALOGUE_ITEMS.filter((i) => i.category === 'packages');
  const addons = CATALOGUE_ITEMS.filter((i) => i.category === 'addons');
  const monthly = CATALOGUE_ITEMS.filter((i) => i.category === 'monthly');

  const showSection = (section: Exclude<FilterTab, 'all'>) =>
    activeTab === 'all' || activeTab === section;

  const renderPrice = (item: CatalogueItem) => {
    const unit = getItemUnitPrice(item, currency);
    if (unit === null) {
      return (
        <div>
          <span className="font-serif text-xl font-semibold text-[#174D38]">
            Custom quote
          </span>
          <span className="mt-0.5 block text-xs tabular-nums text-[#4B5B53]">
            INR base {formatCurrency(item.priceINR, 'INR')}
            {item.billingCycle === 'monthly' ? '/month' : ''}
          </span>
        </div>
      );
    }

    return (
      <div className="flex items-baseline gap-1.5">
        {item.isStartingPrice && item.billingCycle === 'monthly' && (
          <span className="text-xs font-medium text-[#4B5B53]">From</span>
        )}
        <span className="font-serif text-3xl font-semibold tabular-nums text-[#174D38]">
          {formatCurrency(unit, currency)}
        </span>
        {item.billingCycle === 'monthly' && (
          <span className="text-xs font-medium text-[#4B5B53]">/month</span>
        )}
      </div>
    );
  };

  const renderActionButton = (item: CatalogueItem, fullWidth = true) => {
    const selected = getSelection(item.id);

    if (selected && item.allowQuantity) {
      return (
        <div
          className={`flex items-center justify-between rounded-sm border border-[#174D38] bg-[#ECE8DA] ${
            fullWidth ? 'w-full' : 'min-w-[148px]'
          }`}
        >
          <button
            type="button"
            onClick={() => onUpdateQuantity(item.id, selected.quantity - 1)}
            aria-label={`Decrease quantity for ${item.name}`}
            className="flex h-10 w-10 items-center justify-center text-[#174D38] transition-colors hover:bg-[#E7E0D0]"
          >
            <Minus className="h-4 w-4" aria-hidden="true" />
          </button>
          <span className="text-sm font-medium tabular-nums text-[#174D38]">
            {selected.quantity} added
          </span>
          <button
            type="button"
            onClick={() => onUpdateQuantity(item.id, selected.quantity + 1)}
            aria-label={`Increase quantity for ${item.name}`}
            className="flex h-10 w-10 items-center justify-center text-[#174D38] transition-colors hover:bg-[#E7E0D0]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      );
    }

    return (
      <button
        type="button"
        onClick={() => onToggleItem(item.id)}
        aria-pressed={Boolean(selected)}
        aria-label={
          selected
            ? `Remove ${item.name} from estimate`
            : `Add ${item.name} to estimate`
        }
        className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-sm px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174D38] ${
          fullWidth ? 'w-full' : ''
        } ${
          selected
            ? 'border border-[#174D38] bg-[#174D38] text-[#EFE6D1] hover:bg-[#103829]'
            : 'border border-[#174D38] bg-transparent text-[#174D38] hover:bg-[#174D38] hover:text-[#F5F3EA]'
        }`}
      >
        {selected ? (
          <>
            <Check className="h-4 w-4" aria-hidden="true" />
            In Estimate
          </>
        ) : (
          'Add to Estimate'
        )}
      </button>
    );
  };

  return (
    <section id="services" className="border-b border-[#DDD7C5] bg-[#F5F3EA] py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Catalogue Toolbar */}
        <div className="flex flex-col gap-6 border-b border-[#DDD7C5] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] text-[#766238]">
              Services &amp; Transparent Pricing
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#174D38] lg:text-4xl">
              Complete Studio Catalogue
            </h2>
          </div>

          {/* Currency Switcher */}
          <div className="flex flex-wrap items-center gap-4">
            <div
              role="group"
              aria-label="Catalogue pricing currency"
              className="inline-flex rounded-sm border border-[#D4CEBC] bg-[#ECE8DA] p-1"
            >
              <button
                type="button"
                onClick={() => onCurrencyChange('INR')}
                aria-pressed={currency === 'INR'}
                className={`min-h-9 rounded-sm px-4 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  currency === 'INR'
                    ? 'bg-[#174D38] text-[#F5F3EA]'
                    : 'text-[#3B463F] hover:text-[#174D38]'
                }`}
              >
                INR — India
              </button>
              <button
                type="button"
                onClick={() => onCurrencyChange('USD')}
                aria-pressed={currency === 'USD'}
                className={`min-h-9 rounded-sm px-4 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  currency === 'USD'
                    ? 'bg-[#174D38] text-[#F5F3EA]'
                    : 'text-[#3B463F] hover:text-[#174D38]'
                }`}
              >
                USD — International
              </button>
            </div>
          </div>
        </div>

        {/* Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter service catalogue"
          className="mt-6 flex items-center gap-2 overflow-x-auto pb-2"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => onTabChange(tab.id)}
                className={`min-h-10 rounded-sm px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-[#174D38] ${
                  isActive
                    ? 'bg-[#174D38] text-[#F5F3EA]'
                    : 'border border-[#DDD7C5] bg-[#FFFFFF] text-[#3B463F] hover:border-[#B9A477] hover:text-[#174D38]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="mt-12 space-y-20">
          {/* 01. Website Design & Development */}
          {showSection('websites') && (
            <div id="websites" className="scroll-mt-24">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-serif text-2xl font-semibold text-[#174D38] lg:text-3xl">
                  01. Website Design &amp; Development
                </h3>
                <p className="text-xs text-[#4B5B53]">
                  Responsive across mobile, tablet &amp; desktop · Written quotation
                </p>
              </div>
              <div className="gold-divider-left mt-3 mb-7" aria-hidden="true" />

              <WebDesignVisual />

              <div className="grid gap-6 md:grid-cols-3">
                {websites.map((item) => (
                  <article
                    key={item.id}
                    className={`flex h-full flex-col justify-between rounded-sm border p-7 transition-colors ${
                      item.featured
                        ? 'border-[#B9A477] bg-[#FFFFFF]'
                        : 'border-[#DDD7C5] bg-[#FFFFFF]'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <h4 className="font-serif text-2xl font-semibold leading-tight text-[#174D38]">
                          {item.name}
                        </h4>
                        {item.featured && (
                          <span className="shrink-0 text-xs font-medium text-[#766238]">
                            Popular
                          </span>
                        )}
                      </div>

                      <div className="mt-4 border-b border-[#E5DFCF] pb-5">
                        {renderPrice(item)}
                        {item.delivery && (
                          <p className="mt-1.5 text-xs text-[#4B5B53]">
                            Estimated delivery: {item.delivery}
                          </p>
                        )}
                      </div>

                      <p className="mt-5 text-sm leading-relaxed text-[#3B463F]">
                        {item.summary}
                      </p>

                      <ul className="mt-5 space-y-2.5 text-sm text-[#24332A]">
                        {item.features
                          .filter(
                            (feat) =>
                              !item.delivery ||
                              !feat.startsWith('Estimated delivery:')
                          )
                          .map((feat) => (
                            <li key={feat} className="flex items-start gap-2.5">
                              <Check
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#766238]"
                                aria-hidden="true"
                              />
                              <span>{feat}</span>
                            </li>
                          ))}
                      </ul>
                    </div>

                    <div className="mt-8 pt-2">{renderActionButton(item)}</div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* 02. Digital Marketing & Growth */}
          {showSection('marketing') && (
            <div id="digital-marketing" className="scroll-mt-24">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-serif text-2xl font-semibold text-[#174D38] lg:text-3xl">
                  02. Digital Marketing &amp; Growth
                </h3>
                <p className="text-xs text-[#4B5B53]">
                  Campaign planning · Analytics clarity · Lead generation flows
                </p>
              </div>
              <div className="gold-divider-left mt-3 mb-7" aria-hidden="true" />
              <DigitalMarketingVisual />
            </div>
          )}

          {/* 03. Social Media Management */}
          {showSection('social') && (
            <div id="social-media" className="scroll-mt-24">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-serif text-2xl font-semibold text-[#174D38] lg:text-3xl">
                  03. Social Media Management
                </h3>
                <p className="text-xs text-[#4B5B53]">
                  Cohesive visual feeds · Content calendars · Consistent voice
                </p>
              </div>
              <div className="gold-divider-left mt-3 mb-7" aria-hidden="true" />
              <SocialMediaVisual />
            </div>
          )}

          {/* 04. Branding & Creative Design */}
          {showSection('branding') && (
            <div id="branding" className="scroll-mt-24">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-serif text-2xl font-semibold text-[#174D38] lg:text-3xl">
                  04. Branding &amp; Creative Design
                </h3>
                <p className="text-xs text-[#4B5B53]">
                  Standalone identity services · Clear rate table
                </p>
              </div>
              <div className="gold-divider-left mt-3 mb-7" aria-hidden="true" />

              <BrandingVisual />

              <div className="overflow-x-auto rounded-sm border border-[#DDD7C5] bg-[#FFFFFF]">
                <table className="w-full min-w-[600px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-[#DDD7C5] bg-[#ECE8DA] text-xs font-medium text-[#4B5B53]">
                      <th scope="col" className="py-3.5 pl-6 pr-4">
                        Service
                      </th>
                      <th scope="col" className="px-4 py-3.5">
                        Scope Summary
                      </th>
                      <th scope="col" className="px-4 py-3.5 text-right">
                        Price
                      </th>
                      <th scope="col" className="py-3.5 pl-4 pr-6 text-right">
                        Estimate
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5DFCF]">
                    {branding.map((item) => (
                      <tr
                        key={item.id}
                        className="transition-colors hover:bg-[#F5F3EA]/70"
                      >
                        <td className="py-4 pl-6 pr-4 align-middle">
                          <span className="font-serif text-xl font-semibold text-[#174D38]">
                            {item.name}
                          </span>
                        </td>
                        <td className="px-4 py-4 align-middle text-sm text-[#3B463F]">
                          {item.summary}
                        </td>
                        <td className="px-4 py-4 align-middle text-right font-serif text-xl font-semibold tabular-nums text-[#174D38] whitespace-nowrap">
                          {getItemUnitPrice(item, currency) !== null ? (
                            formatItemPriceLabel(item, currency)
                          ) : (
                            <span className="font-sans text-xs font-medium text-[#4B5B53]">
                              {formatItemPriceLabel(item, currency)}
                            </span>
                          )}
                        </td>
                        <td className="py-4 pl-4 pr-6 align-middle text-right">
                          {renderActionButton(item, false)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 05. SEO & Business Visibility */}
          {showSection('seo') && (
            <div id="seo-visibility" className="scroll-mt-24">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-serif text-2xl font-semibold text-[#174D38] lg:text-3xl">
                  05. SEO &amp; Business Visibility
                </h3>
                <p className="text-xs text-[#4B5B53]">
                  On-page metadata · Semantic headings · Local listing readiness
                </p>
              </div>
              <div className="gold-divider-left mt-3 mb-7" aria-hidden="true" />
              <SeoVisibilityVisual />
            </div>
          )}

          {/* Selected Projects / Our Portfolio (dedicated section after the 5 services) */}
          {showSection('portfolio') && <PortfolioSection />}

          {/* 06. Website + Branding Packages */}
          {showSection('packages') && (
            <div id="packages" className="scroll-mt-24">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-serif text-2xl font-semibold text-[#174D38] lg:text-3xl">
                  06. Website + Branding Packages
                </h3>
                <p className="text-xs text-[#4B5B53]">
                  Bundled brand and website delivery for cohesive launches
                </p>
              </div>
              <div className="gold-divider-left mt-3 mb-8" aria-hidden="true" />

              <div className="grid gap-6 md:grid-cols-3">
                {packages.map((item) => (
                  <article
                    key={item.id}
                    className={`flex h-full flex-col justify-between rounded-sm border p-7 ${
                      item.featured
                        ? 'border-[#B9A477] bg-[#174D38] text-[#F5F3EA]'
                        : 'border-[#DDD7C5] bg-[#FFFFFF] text-[#191C19]'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <h4
                          className={`font-serif text-2xl font-semibold leading-tight ${
                            item.featured ? 'text-[#EFE6D1]' : 'text-[#174D38]'
                          }`}
                        >
                          {item.name}
                        </h4>
                        {item.featured && (
                          <span className="shrink-0 text-xs font-medium text-[#D6C39A]">
                            Recommended
                          </span>
                        )}
                      </div>

                      <div
                        className={`mt-4 border-b pb-5 ${
                          item.featured ? 'border-[#B9A477]/35' : 'border-[#E5DFCF]'
                        }`}
                      >
                        {getItemUnitPrice(item, currency) !== null ? (
                          <span
                            className={`font-serif text-3xl font-semibold tabular-nums ${
                              item.featured ? 'text-[#F5F3EA]' : 'text-[#174D38]'
                            }`}
                          >
                            {formatCurrency(getItemUnitPrice(item, currency)!, currency)}
                          </span>
                        ) : (
                          <div>
                            <span
                              className={`font-serif text-xl font-semibold ${
                                item.featured ? 'text-[#F5F3EA]' : 'text-[#174D38]'
                              }`}
                            >
                              Custom quote
                            </span>
                            <span
                              className={`mt-0.5 block text-xs tabular-nums ${
                                item.featured ? 'text-[#D4DFD7]' : 'text-[#4B5B53]'
                              }`}
                            >
                              INR base {formatCurrency(item.priceINR, 'INR')}
                            </span>
                          </div>
                        )}
                      </div>

                      <p
                        className={`mt-5 text-sm leading-relaxed ${
                          item.featured ? 'text-[#DDE6DF]' : 'text-[#3B463F]'
                        }`}
                      >
                        {item.summary}
                      </p>

                      <ul
                        className={`mt-5 space-y-2.5 text-sm ${
                          item.featured ? 'text-[#F5F3EA]' : 'text-[#24332A]'
                        }`}
                      >
                        {item.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5">
                            <Check
                              className={`mt-0.5 h-4 w-4 shrink-0 ${
                                item.featured ? 'text-[#D6C39A]' : 'text-[#766238]'
                              }`}
                              aria-hidden="true"
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 pt-2">
                      {item.featured ? (
                        <button
                          type="button"
                          onClick={() => onToggleItem(item.id)}
                          aria-pressed={Boolean(getSelection(item.id))}
                          aria-label={
                            getSelection(item.id)
                              ? `Remove ${item.name} from estimate`
                              : `Add ${item.name} to estimate`
                          }
                          className={`inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-sm px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6C39A] ${
                            getSelection(item.id)
                              ? 'bg-[#D6C39A] text-[#0E2F22] hover:bg-[#ECC464]'
                              : 'border border-[#D6C39A] bg-transparent text-[#EFE6D1] hover:bg-[#D6C39A] hover:text-[#0E2F22]'
                          }`}
                        >
                          {getSelection(item.id) ? (
                            <>
                              <Check className="h-4 w-4" aria-hidden="true" />
                              In Estimate
                            </>
                          ) : (
                            'Add to Estimate'
                          )}
                        </button>
                      ) : (
                        renderActionButton(item)
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* 07. Additional Services */}
          {showSection('addons') && (
            <div id="addons" className="scroll-mt-24">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-serif text-2xl font-semibold text-[#174D38] lg:text-3xl">
                  07. Additional Services
                </h3>
                <p className="text-xs text-[#4B5B53]">
                  Starting prices · Custom requirements receive individual quotations
                </p>
              </div>
              <div className="gold-divider-left mt-3 mb-8" aria-hidden="true" />

              <div className="overflow-x-auto rounded-sm border border-[#DDD7C5] bg-[#FFFFFF]">
                <table className="w-full min-w-[600px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-[#DDD7C5] bg-[#ECE8DA] text-xs font-medium text-[#4B5B53]">
                      <th scope="col" className="py-3.5 pl-6 pr-4">
                        Service
                      </th>
                      <th scope="col" className="px-4 py-3.5">
                        Description
                      </th>
                      <th scope="col" className="px-4 py-3.5 text-right">
                        Starting Price
                      </th>
                      <th scope="col" className="py-3.5 pl-4 pr-6 text-right">
                        Estimate
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5DFCF]">
                    {addons.map((item) => (
                      <tr
                        key={item.id}
                        className="transition-colors hover:bg-[#F5F3EA]/70"
                      >
                        <td className="py-4 pl-6 pr-4 align-middle">
                          <span className="font-serif text-xl font-semibold text-[#174D38]">
                            {item.name}
                          </span>
                        </td>
                        <td className="px-4 py-4 align-middle text-sm text-[#3B463F]">
                          {item.summary}
                        </td>
                        <td className="px-4 py-4 align-middle text-right font-serif text-xl font-semibold tabular-nums text-[#174D38] whitespace-nowrap">
                          {currency === 'INR' ? (
                            formatCurrency(item.priceINR, 'INR')
                          ) : (
                            <span className="font-sans text-xs font-medium text-[#4B5B53]">
                              INR base {formatCurrency(item.priceINR, 'INR')}
                            </span>
                          )}
                        </td>
                        <td className="py-4 pl-4 pr-6 align-middle text-right">
                          <div className="inline-flex justify-end">
                            {renderActionButton(item, false)}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 08. Monthly Support */}
          {showSection('monthly') && (
            <div id="monthly" className="scroll-mt-24">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-serif text-2xl font-semibold text-[#174D38] lg:text-3xl">
                  08. Monthly Support
                </h3>
                <p className="text-xs text-[#4B5B53]">
                  Ongoing care plans billed separately from one-time project work
                </p>
              </div>
              <div className="gold-divider-left mt-3 mb-8" aria-hidden="true" />

              <div className="grid gap-6 md:grid-cols-2">
                {monthly.map((item) => (
                  <article
                    key={item.id}
                    className={`flex h-full flex-col justify-between rounded-sm border p-7 ${
                      item.featured
                        ? 'border-[#B9A477] bg-[#ECE8DA]'
                        : 'border-[#DDD7C5] bg-[#FFFFFF]'
                    }`}
                  >
                    <div>
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <h4 className="font-serif text-2xl font-semibold text-[#174D38]">
                          {item.name}
                        </h4>
                        <div className="sm:text-right">{renderPrice(item)}</div>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-[#3B463F]">
                        {item.summary}
                      </p>

                      <ul className="mt-5 space-y-2.5 text-sm text-[#24332A]">
                        {item.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5">
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#766238]"
                              aria-hidden="true"
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 pt-2">{renderActionButton(item)}</div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* 09. International Clients */}
          {showSection('international') && (
            <div id="international" className="scroll-mt-24">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-serif text-2xl font-semibold text-[#174D38] lg:text-3xl">
                  09. International Clients (USD)
                </h3>
                <p className="text-xs text-[#4B5B53]">
                  Starting prices in United States Dollars
                </p>
              </div>
              <div className="gold-divider-left mt-3 mb-8" aria-hidden="true" />

              <div className="grid gap-8 lg:grid-cols-12">
                <div className="overflow-x-auto rounded-sm border border-[#DDD7C5] bg-[#FFFFFF] lg:col-span-8">
                  <table className="w-full min-w-[460px] border-collapse text-left">
                    <thead>
                      <tr className="border-b border-[#DDD7C5] bg-[#ECE8DA] text-xs font-medium text-[#4B5B53]">
                        <th scope="col" className="py-3.5 pl-6 pr-4">
                          Service
                        </th>
                        <th scope="col" className="px-4 py-3.5 text-right">
                          Starting Price (USD)
                        </th>
                        <th scope="col" className="py-3.5 pl-4 pr-6 text-right">
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5DFCF]">
                      {INTERNATIONAL_RATES.map((row) => {
                        const selected = row.linkedItemId
                          ? Boolean(getSelection(row.linkedItemId))
                          : false;
                        return (
                          <tr
                            key={row.service}
                            className="transition-colors hover:bg-[#F5F3EA]/70"
                          >
                            <td className="py-3.5 pl-6 pr-4 font-serif text-lg font-semibold text-[#174D38]">
                              {row.service}
                            </td>
                            <td className="px-4 py-3.5 text-right font-serif text-xl font-semibold tabular-nums text-[#174D38]">
                              {formatCurrency(row.priceUSD, 'USD')}
                            </td>
                            <td className="py-3.5 pl-4 pr-6 text-right">
                              {row.linkedItemId && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    if (currency !== 'USD') {
                                      onCurrencyChange('USD');
                                    }
                                    onToggleItem(row.linkedItemId!);
                                  }}
                                  aria-pressed={selected}
                                  className={`inline-flex min-h-9 items-center gap-1.5 rounded-sm px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                                    selected
                                      ? 'bg-[#174D38] text-[#EFE6D1]'
                                      : 'border border-[#174D38] text-[#174D38] hover:bg-[#174D38] hover:text-[#F5F3EA]'
                                  }`}
                                >
                                  {selected ? 'In Estimate' : 'Select in USD'}
                                </button>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                <div className="flex flex-col justify-between rounded-sm border border-[#DDD7C5] bg-[#ECE8DA] p-7 lg:col-span-4">
                  <div>
                    <h4 className="font-serif text-2xl font-semibold text-[#174D38]">
                      Written International Quotation
                    </h4>
                    <p className="mt-3 text-sm leading-relaxed text-[#3B463F]">
                      International projects receive a written quotation covering scope,
                      currency, payment fees, applicable taxes, and delivery arrangements
                      before work begins.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onCurrencyChange('USD');
                      onOpenEstimate();
                    }}
                    className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-sm bg-[#174D38] px-5 py-2.5 text-sm font-medium text-[#F5F3EA] transition-colors hover:bg-[#103829]"
                  >
                    Open USD Estimate Builder
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
