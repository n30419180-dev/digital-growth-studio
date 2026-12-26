import {
  CATALOGUE_ITEMS,
  STUDIO_INFO,
  type CatalogueItem,
  type CurrencyCode,
} from '../data/catalogue';

export interface SelectedEstimateItem {
  itemId: string;
  quantity: number;
}

export interface EstimateLineDetail {
  item: CatalogueItem;
  quantity: number;
  unitPrice: number | null;
  lineTotal: number | null;
  requiresCustomQuote: boolean;
}

export interface MilestoneBreakdown {
  advance50: number;
  milestone30: number;
  handover20: number;
  total: number;
}

export interface EstimateSummary {
  currency: CurrencyCode;
  oneTimeLines: EstimateLineDetail[];
  monthlyLines: EstimateLineDetail[];
  oneTimeTotal: number;
  monthlyTotal: number;
  hasCustomQuoteItems: boolean;
  hasStartingPriceItems: boolean;
  totalItemCount: number;
  milestones: MilestoneBreakdown;
}

export interface EnquiryFormValues {
  name: string;
  email: string;
  phone: string;
  businessName: string;
  businessType: string;
  message: string;
}

export interface ValidationErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export function formatCurrency(amount: number, currency: CurrencyCode): string {
  const safe = Math.max(0, Math.round(amount));
  if (currency === 'USD') {
    return `$${safe.toLocaleString('en-US')}`;
  }
  return `₹${safe.toLocaleString('en-IN')}`;
}

export function getItemUnitPrice(
  item: CatalogueItem,
  currency: CurrencyCode
): number | null {
  if (currency === 'USD') {
    return typeof item.priceUSD === 'number' ? item.priceUSD : null;
  }
  return item.priceINR;
}

export function formatItemPriceLabel(
  item: CatalogueItem,
  currency: CurrencyCode
): string {
  const unit = getItemUnitPrice(item, currency);
  if (unit === null) {
    return `Custom quote (INR base ${formatCurrency(item.priceINR, 'INR')})`;
  }
  const formatted = formatCurrency(unit, currency);
  const prefix = item.isStartingPrice && item.billingCycle === 'monthly' ? 'From ' : '';
  const suffix = item.billingCycle === 'monthly' ? '/month' : '';
  return `${prefix}${formatted}${suffix}`;
}

export function calculateMilestones(oneTimeTotal: number): MilestoneBreakdown {
  const total = Math.max(0, Math.round(oneTimeTotal));
  if (total === 0) {
    return { advance50: 0, milestone30: 0, handover20: 0, total: 0 };
  }
  const advance50 = Math.round(total * 0.5);
  const milestone30 = Math.round(total * 0.3);
  // Assign remainder to final handover so the three tranches always sum exactly to total.
  const handover20 = total - advance50 - milestone30;
  return { advance50, milestone30, handover20, total };
}

export function computeEstimate(
  selections: SelectedEstimateItem[],
  currency: CurrencyCode,
  items: CatalogueItem[] = CATALOGUE_ITEMS
): EstimateSummary {
  const itemMap = new Map(items.map((item) => [item.id, item]));
  const oneTimeLines: EstimateLineDetail[] = [];
  const monthlyLines: EstimateLineDetail[] = [];
  let oneTimeTotal = 0;
  let monthlyTotal = 0;
  let hasCustomQuoteItems = false;
  let hasStartingPriceItems = false;
  let totalItemCount = 0;

  for (const sel of selections) {
    const item = itemMap.get(sel.itemId);
    if (!item) continue;
    const qty = item.allowQuantity ? Math.max(1, Math.floor(sel.quantity)) : 1;
    totalItemCount += qty;
    const unitPrice = getItemUnitPrice(item, currency);
    const requiresCustomQuote = unitPrice === null;
    if (requiresCustomQuote) hasCustomQuoteItems = true;
    if (item.isStartingPrice) hasStartingPriceItems = true;

    const lineTotal = unitPrice !== null ? unitPrice * qty : null;
    const detail: EstimateLineDetail = {
      item,
      quantity: qty,
      unitPrice,
      lineTotal,
      requiresCustomQuote,
    };

    if (item.billingCycle === 'monthly') {
      monthlyLines.push(detail);
      if (lineTotal !== null) monthlyTotal += lineTotal;
    } else {
      oneTimeLines.push(detail);
      if (lineTotal !== null) oneTimeTotal += lineTotal;
    }
  }

  return {
    currency,
    oneTimeLines,
    monthlyLines,
    oneTimeTotal,
    monthlyTotal,
    hasCustomQuoteItems,
    hasStartingPriceItems,
    totalItemCount,
    milestones: calculateMilestones(oneTimeTotal),
  };
}

export function toggleEstimateItem(
  selections: SelectedEstimateItem[],
  itemId: string
): SelectedEstimateItem[] {
  const exists = selections.some((s) => s.itemId === itemId);
  if (exists) {
    return selections.filter((s) => s.itemId !== itemId);
  }
  return [...selections, { itemId, quantity: 1 }];
}

export function updateEstimateQuantity(
  selections: SelectedEstimateItem[],
  itemId: string,
  nextQty: number
): SelectedEstimateItem[] {
  const qty = Math.floor(nextQty);
  if (qty <= 0) {
    return selections.filter((s) => s.itemId !== itemId);
  }
  return selections.map((s) =>
    s.itemId === itemId ? { ...s, quantity: qty } : s
  );
}

export function validateEnquiryForm(values: EnquiryFormValues): ValidationErrors {
  const errors: ValidationErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const phone = values.phone.trim();
  const message = values.message.trim();

  if (name.length < 2) {
    errors.name = 'Please enter your full name.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!emailRegex.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (phone && phone.replace(/[^\d+]/g, '').length < 7) {
    errors.phone = 'Please enter a valid phone or WhatsApp number.';
  }

  if (message.length < 10) {
    errors.message = 'Please share a brief note about your project (at least 10 characters).';
  }

  return errors;
}

export function validateEstimateClient(input: {
  name: string;
  email: string;
}): { name?: string; email?: string } {
  const errors: { name?: string; email?: string } = {};
  if (input.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }
  const email = input.email.trim();
  if (!email) {
    errors.email = 'Please enter your email.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  return errors;
}

export function formatEstimateBrief(
  summary: EstimateSummary,
  client: {
    name?: string;
    businessName?: string;
    email?: string;
    notes?: string;
  }
): string {
  const lines: string[] = [
    `Hello ${STUDIO_INFO.founder.name},`,
    `I would like a written quotation from ${STUDIO_INFO.name} (${summary.currency}).`,
    '',
  ];

  if (client.name || client.businessName || client.email) {
    if (client.name) lines.push(`Name: ${client.name.trim()}`);
    if (client.businessName) lines.push(`Business: ${client.businessName.trim()}`);
    if (client.email) lines.push(`Email: ${client.email.trim()}`);
    lines.push('');
  }

  if (summary.oneTimeLines.length > 0) {
    lines.push('Selected One-Time Services:');
    for (const line of summary.oneTimeLines) {
      const qtyPart = line.quantity > 1 ? ` × ${line.quantity}` : '';
      const pricePart =
        line.lineTotal !== null
          ? formatCurrency(line.lineTotal, summary.currency)
          : `Custom quote (INR base ${formatCurrency(line.item.priceINR * line.quantity, 'INR')})`;
      lines.push(`- ${line.item.name}${qtyPart}: ${pricePart}`);
    }
    if (summary.oneTimeTotal > 0) {
      lines.push(
        `Estimated One-Time Subtotal: ${formatCurrency(summary.oneTimeTotal, summary.currency)}`
      );
      lines.push(
        `Payment Schedule: 50% ${formatCurrency(summary.milestones.advance50, summary.currency)} / 30% ${formatCurrency(summary.milestones.milestone30, summary.currency)} / 20% ${formatCurrency(summary.milestones.handover20, summary.currency)}`
      );
    }
    lines.push('');
  }

  if (summary.monthlyLines.length > 0) {
    lines.push('Selected Monthly Support:');
    for (const line of summary.monthlyLines) {
      const pricePart =
        line.lineTotal !== null
          ? `From ${formatCurrency(line.lineTotal, summary.currency)}/month`
          : `Custom quote (INR base from ${formatCurrency(line.item.priceINR, 'INR')}/month)`;
      lines.push(`- ${line.item.name}: ${pricePart}`);
    }
    lines.push('');
  }

  if (summary.hasCustomQuoteItems) {
    lines.push(
      'Note: Some selected items require an individual quotation in the chosen currency.'
    );
    lines.push('');
  }

  if (client.notes && client.notes.trim()) {
    lines.push(`Additional Notes: ${client.notes.trim()}`);
    lines.push('');
  }

  lines.push('Please share a written quotation covering scope, timeline, and next steps.');
  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${STUDIO_INFO.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${STUDIO_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
