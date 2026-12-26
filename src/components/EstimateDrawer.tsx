import { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Mail,
  MessageCircle,
  Minus,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import type { CurrencyCode } from '../data/catalogue';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  computeEstimate,
  formatCurrency,
  formatEstimateBrief,
  validateEstimateClient,
  type SelectedEstimateItem,
} from '../utils/pricing';

interface EstimateDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  currency: CurrencyCode;
  onCurrencyChange: (next: CurrencyCode) => void;
  selections: SelectedEstimateItem[];
  onUpdateQuantity: (itemId: string, nextQty: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearAll: () => void;
}

export function EstimateDrawer({
  isOpen,
  onClose,
  currency,
  onCurrencyChange,
  selections,
  onUpdateQuantity,
  onRemoveItem,
  onClearAll,
}: EstimateDrawerProps) {
  const [clientName, setClientName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [copied, setCopied] = useState(false);

  const summary = computeEstimate(selections, currency);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const briefText = formatEstimateBrief(summary, {
    name: clientName,
    businessName,
    email: clientEmail,
    notes,
  });

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(briefText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleValidateBeforeSend = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (selections.length === 0) {
      e.preventDefault();
      return;
    }
    const nextErrors = validateEstimateClient({
      name: clientName,
      email: clientEmail,
    });
    if (Object.keys(nextErrors).length > 0) {
      e.preventDefault();
      setErrors(nextErrors);
    } else {
      setErrors({});
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="estimate-drawer-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close project estimate"
        onClick={onClose}
        className="fixed inset-0 bg-[#021E11]/55 backdrop-blur-[2px]"
      />

      {/* Slide-over Panel */}
      <div className="relative z-10 flex h-full w-full max-w-lg flex-col border-l border-[#D8CEBB] bg-[#FAF7F0] shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E2D9C8] px-6 py-4">
          <div>
            <h2
              id="estimate-drawer-title"
              className="font-serif text-2xl font-semibold text-[#032A18]"
            >
              Project Estimate
            </h2>
            <p className="mt-0.5 text-xs text-[#4A5B51]">
              Instant summary &amp; 50/30/20 payment breakdown
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close estimate panel"
            className="flex h-10 w-10 items-center justify-center rounded-sm text-[#032A18] transition-colors hover:bg-[#F3EEE3]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {/* Currency Toggle */}
          <div className="flex items-center justify-between gap-3 border-b border-[#EFE8DA] pb-3">
            <span className="text-xs font-medium text-[#4A5B51]">Pricing Currency</span>
            <div className="inline-flex rounded-sm border border-[#D8CEBB] bg-[#F3EEE3] p-0.5">
              <button
                type="button"
                onClick={() => onCurrencyChange('INR')}
                aria-pressed={currency === 'INR'}
                className={`rounded-sm px-3 py-1 text-xs font-medium transition-colors ${
                  currency === 'INR'
                    ? 'bg-[#032A18] text-[#FAF7F0]'
                    : 'text-[#38473F] hover:text-[#032A18]'
                }`}
              >
                INR (₹)
              </button>
              <button
                type="button"
                onClick={() => onCurrencyChange('USD')}
                aria-pressed={currency === 'USD'}
                className={`rounded-sm px-3 py-1 text-xs font-medium transition-colors ${
                  currency === 'USD'
                    ? 'bg-[#032A18] text-[#FAF7F0]'
                    : 'text-[#38473F] hover:text-[#032A18]'
                }`}
              >
                USD ($)
              </button>
            </div>
          </div>

          {selections.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-serif text-2xl font-semibold text-[#032A18]">
                No services selected yet
              </p>
              <p className="mx-auto mt-2 max-w-xs text-sm text-[#4A5B51]">
                Choose any website package, branding service, add-on, or monthly care
                plan from the catalogue to build your written estimate.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 inline-flex min-h-10 items-center justify-center rounded-sm bg-[#032A18] px-5 py-2 text-sm font-medium text-[#FAF7F0] hover:bg-[#084027]"
              >
                Browse Services
              </button>
            </div>
          ) : (
            <div className="space-y-4 pt-4">
              {/* One-Time Services */}
              {summary.oneTimeLines.length > 0 && (
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <h3 className="text-xs font-medium tracking-[0.08em] text-[#845A06]">
                      One-Time Project Services
                    </h3>
                    <button
                      type="button"
                      onClick={onClearAll}
                      className="text-xs text-[#4A5B51] underline underline-offset-2 hover:text-[#032A18]"
                    >
                      Clear all
                    </button>
                  </div>
                  <ul className="divide-y divide-[#EFE8DA] rounded-sm border border-[#E2D9C8] bg-[#FFFFFF]">
                    {summary.oneTimeLines.map((line) => (
                      <li
                        key={line.item.id}
                        className="flex items-start justify-between gap-3 px-4 py-3"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-baseline gap-2">
                            <p className="font-serif text-lg font-semibold leading-snug text-[#032A18]">
                              {line.item.name}
                            </p>
                            {line.item.allowQuantity && (
                              <div className="inline-flex items-center rounded-sm border border-[#D8CEBB] bg-[#FAF7F0]">
                                <button
                                  type="button"
                                  onClick={() =>
                                    onUpdateQuantity(line.item.id, line.quantity - 1)
                                  }
                                  aria-label={`Decrease quantity for ${line.item.name}`}
                                  className="flex h-6 w-6 items-center justify-center text-[#032A18] hover:bg-[#EFE8DA]"
                                >
                                  <Minus className="h-3 w-3" aria-hidden="true" />
                                </button>
                                <span className="px-2 text-xs font-medium tabular-nums text-[#032A18]">
                                  {line.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    onUpdateQuantity(line.item.id, line.quantity + 1)
                                  }
                                  aria-label={`Increase quantity for ${line.item.name}`}
                                  className="flex h-6 w-6 items-center justify-center text-[#032A18] hover:bg-[#EFE8DA]"
                                >
                                  <Plus className="h-3 w-3" aria-hidden="true" />
                                </button>
                              </div>
                            )}
                          </div>
                          {line.requiresCustomQuote ? (
                            <p className="mt-0.5 text-xs text-[#845A06]">
                              Custom quote in USD (INR base{' '}
                              {formatCurrency(
                                line.item.priceINR * line.quantity,
                                'INR'
                              )}
                              )
                            </p>
                          ) : (
                            <p className="text-xs tabular-nums text-[#4A5B51]">
                              {formatCurrency(line.unitPrice!, currency)}
                              {line.quantity > 1 ? ` × ${line.quantity}` : ''}
                            </p>
                          )}
                        </div>

                        <div className="flex shrink-0 items-center gap-3">
                          <span className="font-serif text-lg font-semibold tabular-nums text-[#032A18]">
                            {line.lineTotal !== null
                              ? formatCurrency(line.lineTotal, currency)
                              : 'TBD'}
                          </span>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(line.item.id)}
                            aria-label={`Remove ${line.item.name}`}
                            className="text-[#4A5B51] transition-colors hover:text-[#9B2226]"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Monthly Support */}
              {summary.monthlyLines.length > 0 && (
                <div>
                  <h3 className="mb-2 text-xs font-medium tracking-[0.08em] text-[#845A06]">
                    Monthly Support (Recurring)
                  </h3>
                  <ul className="divide-y divide-[#EFE8DA] rounded-sm border border-[#E2D9C8] bg-[#FFFFFF]">
                    {summary.monthlyLines.map((line) => (
                      <li
                        key={line.item.id}
                        className="flex items-center justify-between gap-3 px-4 py-3"
                      >
                        <div>
                          <p className="font-serif text-lg font-semibold leading-snug text-[#032A18]">
                            {line.item.name}
                          </p>
                          <p className="text-xs text-[#4A5B51]">
                            {line.requiresCustomQuote
                              ? `Custom quote in USD (INR base from ${formatCurrency(
                                  line.item.priceINR,
                                  'INR'
                                )}/mo)`
                              : `Starting monthly retainer`}
                          </p>
                        </div>
                        <div className="flex shrink-0 items-center gap-3">
                          <span className="font-serif text-lg font-semibold tabular-nums text-[#032A18]">
                            {line.lineTotal !== null
                              ? `From ${formatCurrency(line.lineTotal, currency)}/mo`
                              : 'TBD'}
                          </span>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(line.item.id)}
                            aria-label={`Remove ${line.item.name}`}
                            className="text-[#4A5B51] transition-colors hover:text-[#9B2226]"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Totals & 50/30/20 Schedule */}
              <div className="rounded-sm bg-[#032A18] p-5 text-[#FAF7F0]">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-xs text-[#D4DFD7]">
                    Estimated One-Time Subtotal
                  </span>
                  <span
                    data-testid="estimate-onetime-total"
                    className="font-serif text-3xl font-semibold tabular-nums text-[#F5E7C1]"
                  >
                    {summary.oneTimeTotal > 0
                      ? formatCurrency(summary.oneTimeTotal, currency)
                      : summary.hasCustomQuoteItems
                        ? 'Custom Quote'
                        : formatCurrency(0, currency)}
                  </span>
                </div>

                {summary.monthlyTotal > 0 && (
                  <div className="mt-2 flex items-baseline justify-between gap-2 border-t border-[#C89B2E]/25 pt-2">
                    <span className="text-xs text-[#D4DFD7]">
                      Monthly Support (Separate)
                    </span>
                    <span
                      data-testid="estimate-monthly-total"
                      className="font-serif text-xl font-semibold tabular-nums text-[#E2B64D]"
                    >
                      From {formatCurrency(summary.monthlyTotal, currency)}/mo
                    </span>
                  </div>
                )}

                {summary.oneTimeTotal > 0 && (
                  <div className="mt-4 border-t border-[#C89B2E]/30 pt-4">
                    <p className="text-xs font-medium text-[#E2B64D]">
                      50 / 30 / 20 Milestone Schedule
                    </p>
                    <dl className="mt-2.5 grid grid-cols-3 gap-2 text-center">
                      <div className="rounded-sm bg-[#084027] p-2.5">
                        <dt className="text-[11px] text-[#D4DFD7]">50% Advance</dt>
                        <dd
                          data-testid="milestone-50"
                          className="mt-0.5 font-serif text-lg font-semibold tabular-nums text-[#FAF7F0]"
                        >
                          {formatCurrency(summary.milestones.advance50, currency)}
                        </dd>
                      </div>
                      <div className="rounded-sm bg-[#084027] p-2.5">
                        <dt className="text-[11px] text-[#D4DFD7]">30% Milestone</dt>
                        <dd
                          data-testid="milestone-30"
                          className="mt-0.5 font-serif text-lg font-semibold tabular-nums text-[#FAF7F0]"
                        >
                          {formatCurrency(summary.milestones.milestone30, currency)}
                        </dd>
                      </div>
                      <div className="rounded-sm bg-[#084027] p-2.5">
                        <dt className="text-[11px] text-[#D4DFD7]">20% Handover</dt>
                        <dd
                          data-testid="milestone-20"
                          className="mt-0.5 font-serif text-lg font-semibold tabular-nums text-[#FAF7F0]"
                        >
                          {formatCurrency(summary.milestones.handover20, currency)}
                        </dd>
                      </div>
                    </dl>
                  </div>
                )}

                {(summary.hasCustomQuoteItems || summary.hasStartingPriceItems) && (
                  <p className="mt-3 text-[11px] leading-relaxed text-[#D4DFD7]">
                    Applicable taxes are extra where required. Domain, hosting, paid
                    plugins, and third-party subscriptions are excluded unless stated in
                    the written quotation.
                  </p>
                )}
              </div>

              {/* Client Details for Written Quote */}
              <div className="space-y-3 border-t border-[#E2D9C8] pt-5">
                <h3 className="font-serif text-xl font-semibold text-[#032A18]">
                  Your Details for the Quote
                </h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="estimate-name"
                      className="mb-1 block text-xs font-medium text-[#24332A]"
                    >
                      Name *
                    </label>
                    <input
                      id="estimate-name"
                      type="text"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="Full name"
                      className="h-10 w-full rounded-sm border border-[#D8CEBB] bg-[#FFFFFF] px-3 text-sm text-[#1A2820] focus:border-[#032A18] focus:outline-none"
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1 text-xs text-[#9B2226]">
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="estimate-email"
                      className="mb-1 block text-xs font-medium text-[#24332A]"
                    >
                      Email *
                    </label>
                    <input
                      id="estimate-email"
                      type="email"
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                      placeholder="you@business.com"
                      className="h-10 w-full rounded-sm border border-[#D8CEBB] bg-[#FFFFFF] px-3 text-sm text-[#1A2820] focus:border-[#032A18] focus:outline-none"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1 text-xs text-[#9B2226]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="estimate-business"
                    className="mb-1 block text-xs font-medium text-[#24332A]"
                  >
                    Business Name (Optional)
                  </label>
                  <input
                    id="estimate-business"
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="Brand or shop name"
                    className="h-10 w-full rounded-sm border border-[#D8CEBB] bg-[#FFFFFF] px-3 text-sm text-[#1A2820] focus:border-[#032A18] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="estimate-notes"
                    className="mb-1 block text-xs font-medium text-[#24332A]"
                  >
                    Notes (Optional)
                  </label>
                  <textarea
                    id="estimate-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Preferred launch timeline or custom requirements"
                    className="w-full rounded-sm border border-[#D8CEBB] bg-[#FFFFFF] p-3 text-sm text-[#1A2820] focus:border-[#032A18] focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sticky Footer Actions */}
        {selections.length > 0 && (
          <div className="border-t border-[#E2D9C8] bg-[#F3EEE3] px-6 py-4">
            <div className="grid gap-2.5 sm:grid-cols-2">
              <a
                href={buildWhatsAppUrl(briefText)}
                target="_blank"
                rel="noreferrer"
                onClick={handleValidateBeforeSend}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm bg-[#032A18] px-4 py-2.5 text-sm font-medium text-[#FAF7F0] transition-colors hover:bg-[#084027]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Send via WhatsApp
              </a>
              <a
                href={buildMailtoUrl(
                  `Quotation Request — ${businessName || clientName || 'Digital Growth Studio'}`,
                  briefText
                )}
                onClick={handleValidateBeforeSend}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border border-[#032A18] bg-[#FFFFFF] px-4 py-2.5 text-sm font-medium text-[#032A18] transition-colors hover:bg-[#FAF7F0]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Email Quote Brief
              </a>
            </div>
            <button
              type="button"
              onClick={handleCopyBrief}
              className="mt-2.5 inline-flex min-h-9 w-full items-center justify-center gap-2 text-xs font-medium text-[#38473F] hover:text-[#032A18]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#032A18]" aria-hidden="true" />
                  Estimate copied to clipboard
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  Copy written summary
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
