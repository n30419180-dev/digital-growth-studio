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
  { id: 'branding', label: 'Branding' },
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
          <span className="font-serif text-xl font-semibold text-[#032A18]">
            Custom quote
          </span>
          <span className="mt-0.5 block text-xs tabular-nums text-[#4A5B51]">
            INR base {formatCurrency(item.priceINR, 'INR')}
            {item.billingCycle === 'monthly' ? '/month' : ''}
          </span>
        </div>
      );
    }

    return (
      <div className="flex items-baseline gap-1.5">
        {item.isStartingPrice && item.billingCycle === 'monthly' && (
          <span className="text-xs font-medium text-[#4A5B51]">From</span>
        )}
        <span className="font-serif text-3xl font-semibold tabular-nums text-[#032A18]">
          {formatCurrency(unit, currency)}
        </span>
        {item.billingCycle === 'monthly' && (
          <span className="text-xs font-medium text-[#4A5B51]">/month</span>
        )}
      </div>
    );
  };

  const renderActionButton = (item: CatalogueItem, fullWidth = true) => {
    const selected = getSelection(item.id);

    if (selected && item.allowQuantity) {
      return (
        <div
          className={`flex items-center justify-between rounded-sm border border-[#032A18] bg-[#F3EEE3] ${
            fullWidth ? 'w-full' : 'min-w-[148px]'
          }`}
        >
          <button
            type="button"
            onClick={() => onUpdateQuantity(item.id, selected.quantity - 1)}
            aria-label={`Decrease quantity for ${item.name}`}
            className="flex h-10 w-10 items-center justify-center text-[#032A18] transition-colors hover:bg-[#E7E0D0]"
          >
            <Minus className="h-4 w-4" aria-hidden="true" />
          </button>
          <span className="text-sm font-medium tabular-nums text-[#032A18]">
            {selected.quantity} added
          </span>
          <button
            type="button"
            onClick={() => onUpdateQuantity(item.id, selected.quantity + 1)}
            aria-label={`Increase quantity for ${item.name}`}
            className="flex h-10 w-10 items-center justify-center text-[#032A18] transition-colors hover:bg-[#E7E0D0]"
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
        className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-sm px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#032A18] ${
          fullWidth ? 'w-full' : ''
        } ${
          selected
            ? 'border border-[#032A18] bg-[#032A18] text-[#F5E7C1] hover:bg-[#084027]'
            : 'border border-[#032A18] bg-transparent text-[#032A18] hover:bg-[#032A18] hover:text-[#FAF7F0]'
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
    <section id="services" className="border-b border-[#E2D9C8] bg-[#FAF7F0] py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Catalogue Toolbar */}
        <div className="flex flex-col gap-6 border-b border-[#E2D9C8] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] text-[#845A06]">
              Services &amp; Transparent Pricing
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#032A18] lg:text-4xl">
              Complete Studio Catalogue
            </h2>
          </div>

          {/* Currency Switcher */}
          <div className="flex flex-wrap items-center gap-4">
            <div
              role="group"
              aria-label="Catalogue pricing currency"
              className="inline-flex rounded-sm border border-[#D8CEBB] bg-[#F3EEE3] p-1"
            >
              <button
                type="button"
                onClick={() => onCurrencyChange('INR')}
                aria-pressed={currency === 'INR'}
                className={`min-h-9 rounded-sm px-4 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  currency === 'INR'
                    ? 'bg-[#032A18] text-[#FAF7F0]'
                    : 'text-[#38473F] hover:text-[#032A18]'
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
                    ? 'bg-[#032A18] text-[#FAF7F0]'
                    : 'text-[#38473F] hover:text-[#032A18]'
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
                className={`min-h-10 rounded-sm px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-[#032A18] ${
                  isActive
                    ? 'bg-[#032A18] text-[#FAF7F0]'
                    : 'border border-[#E2D9C8] bg-[#FFFFFF] text-[#38473F] hover:border-[#C89B2E] hover:text-[#032A18]'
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
                <h3 className="font-serif text-2xl font-semibold text-[#032A18] lg:text-3xl">
                  01. Website Design &amp; Development
                </h3>
                <p className="text-xs text-[#4A5B51]">
                  Responsive across mobile, tablet &amp; desktop · Written quotation
                </p>
              </div>
              <div className="gold-divider-left mt-3 mb-8" aria-hidden="true" />

              <div className="grid gap-6 md:grid-cols-3">
                {websites.map((item) => (
                  <article
                    key={item.id}
                    className={`flex h-full flex-col justify-between rounded-sm border p-7 transition-colors ${
                      item.featured
                        ? 'border-[#C89B2E] bg-[#FFFFFF]'
                        : 'border-[#E2D9C8] bg-[#FFFFFF]'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <h4 className="font-serif text-2xl font-semibold leading-tight text-[#032A18]">
                          {item.name}
                        </h4>
                        {item.featured && (
                          <span className="shrink-0 text-xs font-medium text-[#845A06]">
                            Popular
                          </span>
                        )}
                      </div>

                      <div className="mt-4 border-b border-[#EFE8DA] pb-5">
                        {renderPrice(item)}
                        {item.delivery && (
                          <p className="mt-1.5 text-xs text-[#4A5B51]">
                            Estimated delivery: {item.delivery}
                          </p>
                        )}
                      </div>

                      <p className="mt-5 text-sm leading-relaxed text-[#38473F]">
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
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#845A06]"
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

          {/* 02. Branding & Identity Design */}
          {showSection('branding') && (
            <div id="branding" className="scroll-mt-24">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-serif text-2xl font-semibold text-[#032A18] lg:text-3xl">
                  02. Branding &amp; Identity Design
                </h3>
                <p className="text-xs text-[#4A5B51]">
                  Standalone identity services · Clear rate table
                </p>
              </div>
              <div className="gold-divider-left mt-3 mb-8" aria-hidden="true" />

              <div className="overflow-x-auto rounded-sm border border-[#E2D9C8] bg-[#FFFFFF]">
                <table className="w-full min-w-[600px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-[#E2D9C8] bg-[#F3EEE3] text-xs font-medium text-[#4A5B51]">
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
                  <tbody className="divide-y divide-[#EFE8DA]">
                    {branding.map((item) => (
                      <tr
                        key={item.id}
                        className="transition-colors hover:bg-[#FAF7F0]/70"
                      >
                        <td className="py-4 pl-6 pr-4 align-middle">
                          <span className="font-serif text-xl font-semibold text-[#032A18]">
                            {item.name}
                          </span>
                        </td>
                        <td className="px-4 py-4 align-middle text-sm text-[#38473F]">
                          {item.summary}
                        </td>
                        <td className="px-4 py-4 align-middle text-right font-serif text-xl font-semibold tabular-nums text-[#032A18] whitespace-nowrap">
                          {getItemUnitPrice(item, currency) !== null ? (
                            formatItemPriceLabel(item, currency)
                          ) : (
                            <span className="font-sans text-xs font-medium text-[#4A5B51]">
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

          {/* Selected Projects / Our Portfolio (immediately after Services, before Pricing Packages) */}
          {showSection('portfolio') && <PortfolioSection />}

          {/* 03. Website + Branding Packages */}
          {showSection('packages') && (
            <div id="packages" className="scroll-mt-24">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-serif text-2xl font-semibold text-[#032A18] lg:text-3xl">
                  03. Website + Branding Packages
                </h3>
                <p className="text-xs text-[#4A5B51]">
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
                        ? 'border-[#C89B2E] bg-[#032A18] text-[#FAF7F0]'
                        : 'border-[#E2D9C8] bg-[#FFFFFF] text-[#1A2820]'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <h4
                          className={`font-serif text-2xl font-semibold leading-tight ${
                            item.featured ? 'text-[#F5E7C1]' : 'text-[#032A18]'
                          }`}
                        >
                          {item.name}
                        </h4>
                        {item.featured && (
                          <span className="shrink-0 text-xs font-medium text-[#E2B64D]">
                            Recommended
                          </span>
                        )}
                      </div>

                      <div
                        className={`mt-4 border-b pb-5 ${
                          item.featured ? 'border-[#C89B2E]/35' : 'border-[#EFE8DA]'
                        }`}
                      >
                        {getItemUnitPrice(item, currency) !== null ? (
                          <span
                            className={`font-serif text-3xl font-semibold tabular-nums ${
                              item.featured ? 'text-[#FAF7F0]' : 'text-[#032A18]'
                            }`}
                          >
                            {formatCurrency(getItemUnitPrice(item, currency)!, currency)}
                          </span>
                        ) : (
                          <div>
                            <span
                              className={`font-serif text-xl font-semibold ${
                                item.featured ? 'text-[#FAF7F0]' : 'text-[#032A18]'
                              }`}
                            >
                              Custom quote
                            </span>
                            <span
                              className={`mt-0.5 block text-xs tabular-nums ${
                                item.featured ? 'text-[#D4DFD7]' : 'text-[#4A5B51]'
                              }`}
                            >
                              INR base {formatCurrency(item.priceINR, 'INR')}
                            </span>
                          </div>
                        )}
                      </div>

                      <p
                        className={`mt-5 text-sm leading-relaxed ${
                          item.featured ? 'text-[#DDE6DF]' : 'text-[#38473F]'
                        }`}
                      >
                        {item.summary}
                      </p>

                      <ul
                        className={`mt-5 space-y-2.5 text-sm ${
                          item.featured ? 'text-[#FAF7F0]' : 'text-[#24332A]'
                        }`}
                      >
                        {item.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5">
                            <Check
                              className={`mt-0.5 h-4 w-4 shrink-0 ${
                                item.featured ? 'text-[#E2B64D]' : 'text-[#845A06]'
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
                          className={`inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-sm px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2B64D] ${
                            getSelection(item.id)
                              ? 'bg-[#E2B64D] text-[#021E11] hover:bg-[#ECC464]'
                              : 'border border-[#E2B64D] bg-transparent text-[#F5E7C1] hover:bg-[#E2B64D] hover:text-[#021E11]'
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

          {/* 04. Additional Services */}
          {showSection('addons') && (
            <div id="addons" className="scroll-mt-24">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-serif text-2xl font-semibold text-[#032A18] lg:text-3xl">
                  04. Additional Services
                </h3>
                <p className="text-xs text-[#4A5B51]">
                  Starting prices · Custom requirements receive individual quotations
                </p>
              </div>
              <div className="gold-divider-left mt-3 mb-8" aria-hidden="true" />

              <div className="overflow-x-auto rounded-sm border border-[#E2D9C8] bg-[#FFFFFF]">
                <table className="w-full min-w-[600px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-[#E2D9C8] bg-[#F3EEE3] text-xs font-medium text-[#4A5B51]">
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
                  <tbody className="divide-y divide-[#EFE8DA]">
                    {addons.map((item) => (
                      <tr
                        key={item.id}
                        className="transition-colors hover:bg-[#FAF7F0]/70"
                      >
                        <td className="py-4 pl-6 pr-4 align-middle">
                          <span className="font-serif text-xl font-semibold text-[#032A18]">
                            {item.name}
                          </span>
                        </td>
                        <td className="px-4 py-4 align-middle text-sm text-[#38473F]">
                          {item.summary}
                        </td>
                        <td className="px-4 py-4 align-middle text-right font-serif text-xl font-semibold tabular-nums text-[#032A18] whitespace-nowrap">
                          {currency === 'INR' ? (
                            formatCurrency(item.priceINR, 'INR')
                          ) : (
                            <span className="font-sans text-xs font-medium text-[#4A5B51]">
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

          {/* 05. Monthly Support */}
          {showSection('monthly') && (
            <div id="monthly" className="scroll-mt-24">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-serif text-2xl font-semibold text-[#032A18] lg:text-3xl">
                  05. Monthly Support
                </h3>
                <p className="text-xs text-[#4A5B51]">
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
                        ? 'border-[#C89B2E] bg-[#F3EEE3]'
                        : 'border-[#E2D9C8] bg-[#FFFFFF]'
                    }`}
                  >
                    <div>
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <h4 className="font-serif text-2xl font-semibold text-[#032A18]">
                          {item.name}
                        </h4>
                        <div className="sm:text-right">{renderPrice(item)}</div>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-[#38473F]">
                        {item.summary}
                      </p>

                      <ul className="mt-5 space-y-2.5 text-sm text-[#24332A]">
                        {item.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5">
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#845A06]"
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

          {/* 07. International Clients */}
          {showSection('international') && (
            <div id="international" className="scroll-mt-24">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-serif text-2xl font-semibold text-[#032A18] lg:text-3xl">
                  07. International Clients (USD)
                </h3>
                <p className="text-xs text-[#4A5B51]">
                  Starting prices in United States Dollars
                </p>
              </div>
              <div className="gold-divider-left mt-3 mb-8" aria-hidden="true" />

              <div className="grid gap-8 lg:grid-cols-12">
                <div className="overflow-x-auto rounded-sm border border-[#E2D9C8] bg-[#FFFFFF] lg:col-span-8">
                  <table className="w-full min-w-[460px] border-collapse text-left">
                    <thead>
                      <tr className="border-b border-[#E2D9C8] bg-[#F3EEE3] text-xs font-medium text-[#4A5B51]">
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
                    <tbody className="divide-y divide-[#EFE8DA]">
                      {INTERNATIONAL_RATES.map((row) => {
                        const selected = row.linkedItemId
                          ? Boolean(getSelection(row.linkedItemId))
                          : false;
                        return (
                          <tr
                            key={row.service}
                            className="transition-colors hover:bg-[#FAF7F0]/70"
                          >
                            <td className="py-3.5 pl-6 pr-4 font-serif text-lg font-semibold text-[#032A18]">
                              {row.service}
                            </td>
                            <td className="px-4 py-3.5 text-right font-serif text-xl font-semibold tabular-nums text-[#032A18]">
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
                                      ? 'bg-[#032A18] text-[#F5E7C1]'
                                      : 'border border-[#032A18] text-[#032A18] hover:bg-[#032A18] hover:text-[#FAF7F0]'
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

                <div className="flex flex-col justify-between rounded-sm border border-[#E2D9C8] bg-[#F3EEE3] p-7 lg:col-span-4">
                  <div>
                    <h4 className="font-serif text-2xl font-semibold text-[#032A18]">
                      Written International Quotation
                    </h4>
                    <p className="mt-3 text-sm leading-relaxed text-[#38473F]">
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
                    className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-sm bg-[#032A18] px-5 py-2.5 text-sm font-medium text-[#FAF7F0] transition-colors hover:bg-[#084027]"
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
