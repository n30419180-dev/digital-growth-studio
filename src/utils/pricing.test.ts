import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  calculateMilestones,
  computeEstimate,
  formatCurrency,
  formatEstimateBrief,
  formatItemPriceLabel,
  toggleEstimateItem,
  updateEstimateQuantity,
  validateEnquiryForm,
  validateEstimateClient,
} from './pricing';
import {
  CATALOGUE_ITEMS,
  SELECTED_PROJECTS,
  STUDIO_INFO,
  STUDIO_MEDIA,
} from '../data/catalogue';

test('formatCurrency formats INR and USD cleanly', () => {
  assert.equal(formatCurrency(6999, 'INR'), '₹6,999');
  assert.equal(formatCurrency(12999, 'INR'), '₹12,999');
  assert.equal(formatCurrency(32999, 'INR'), '₹32,999');
  assert.equal(formatCurrency(349, 'USD'), '$349');
  assert.equal(formatCurrency(1490, 'USD'), '$1,490');
});

test('calculateMilestones splits 50/30/20 and sums exactly to total', () => {
  const sampleTotals = [0, 6999, 12999, 18498, 22999, 32999, 149, 349, 499];
  for (const total of sampleTotals) {
    const m = calculateMilestones(total);
    assert.equal(m.advance50 + m.milestone30 + m.handover20, total);
    assert.equal(m.total, total);
  }
  const exact = calculateMilestones(18498);
  assert.equal(exact.advance50, 9249);
  assert.equal(exact.milestone30, 5549);
  assert.equal(exact.handover20, 3700);
});

test('computeEstimate separates one-time and monthly totals with quantities', () => {
  const summary = computeEstimate(
    [
      { itemId: 'web-business-website', quantity: 1 },
      { itemId: 'brand-logo-design', quantity: 1 },
      { itemId: 'addon-extra-page', quantity: 2 },
      { itemId: 'monthly-website-care', quantity: 1 },
    ],
    'INR'
  );
  assert.equal(summary.oneTimeTotal, 12999 + 2499 + 3000);
  assert.equal(summary.monthlyTotal, 999);
  assert.equal(summary.totalItemCount, 5);
  assert.equal(summary.hasCustomQuoteItems, false);
  assert.equal(summary.hasStartingPriceItems, true);
});

test('computeEstimate marks INR-only items as custom quote in USD mode', () => {
  const summary = computeEstimate(
    [
      { itemId: 'web-business-website', quantity: 1 },
      { itemId: 'brand-guidelines', quantity: 1 },
    ],
    'USD'
  );
  assert.equal(summary.oneTimeTotal, 349);
  assert.equal(summary.hasCustomQuoteItems, true);
  const guidelineLine = summary.oneTimeLines.find(
    (l) => l.item.id === 'brand-guidelines'
  );
  assert.equal(guidelineLine?.requiresCustomQuote, true);
  assert.equal(guidelineLine?.lineTotal, null);
});

test('formatItemPriceLabel matches INR and USD pricing labels', () => {
  const landing = CATALOGUE_ITEMS.find((i) => i.id === 'web-landing-page')!;
  const care = CATALOGUE_ITEMS.find((i) => i.id === 'monthly-website-care')!;
  const guidelines = CATALOGUE_ITEMS.find((i) => i.id === 'brand-guidelines')!;

  assert.equal(formatItemPriceLabel(landing, 'INR'), '₹6,999');
  assert.equal(formatItemPriceLabel(landing, 'USD'), '$149');
  assert.equal(formatItemPriceLabel(care, 'INR'), 'From ₹999/month');
  assert.equal(
    formatItemPriceLabel(guidelines, 'USD'),
    'Custom quote (INR base ₹2,499)'
  );
});

test('toggleEstimateItem and updateEstimateQuantity manage selections', () => {
  let sel = toggleEstimateItem([], 'web-landing-page');
  assert.deepEqual(sel, [{ itemId: 'web-landing-page', quantity: 1 }]);
  sel = toggleEstimateItem(sel, 'addon-extra-page');
  sel = updateEstimateQuantity(sel, 'addon-extra-page', 3);
  assert.equal(sel[1].quantity, 3);
  sel = updateEstimateQuantity(sel, 'addon-extra-page', 0);
  assert.equal(sel.length, 1);
  sel = toggleEstimateItem(sel, 'web-landing-page');
  assert.equal(sel.length, 0);
});

test('validateEnquiryForm catches missing or invalid fields', () => {
  const invalid = validateEnquiryForm({
    name: 'A',
    email: 'not-an-email',
    phone: '123',
    businessName: '',
    businessType: 'Small Business',
    message: 'Hi',
  });
  assert.ok(invalid.name);
  assert.ok(invalid.email);
  assert.ok(invalid.phone);
  assert.ok(invalid.message);

  const valid = validateEnquiryForm({
    name: 'Priya Sharma',
    email: 'priya@example.com',
    phone: '+91 98765 43210',
    businessName: 'Sharma Boutique',
    businessType: 'Boutique / Retail',
    message: 'Looking for a 5-page business website and logo design.',
  });
  assert.deepEqual(valid, {});
});

test('validateEstimateClient validates client name and email', () => {
  assert.ok(validateEstimateClient({ name: '', email: '' }).name);
  assert.ok(validateEstimateClient({ name: 'Rohan', email: 'bad' }).email);
  assert.deepEqual(
    validateEstimateClient({ name: 'Rohan', email: 'rohan@company.com' }),
    {}
  );
});

test('formatEstimateBrief and link builders encode studio contact details', () => {
  const summary = computeEstimate(
    [{ itemId: 'pkg-essentials', quantity: 1 }],
    'USD'
  );
  const brief = formatEstimateBrief(summary, {
    name: 'Alex Morgan',
    businessName: 'Northside Studio',
    email: 'alex@northside.example',
    notes: 'Launch target next month.',
  });
  assert.match(brief, /Brand & Website Essentials/);
  assert.match(brief, /\$499/);
  assert.match(brief, /Nisha Kahar/);

  const waUrl = buildWhatsAppUrl(brief);
  assert.ok(waUrl.startsWith(`https://wa.me/${STUDIO_INFO.whatsappDigits}?text=`));

  const mailUrl = buildMailtoUrl('Quotation Request', brief);
  assert.ok(mailUrl.startsWith(`mailto:${STUDIO_INFO.email}?subject=`));
});

test('SELECTED_PROJECTS includes all four verified workers.dev links, previews, and labels', () => {
  assert.equal(SELECTED_PROJECTS.length, 4);
  assert.deepEqual(
    SELECTED_PROJECTS.map((p) => p.url),
    [
      'https://aara-atelier.n30419180.workers.dev/',
      'https://courtyard-kitchen.n30419180.workers.dev/',
      'https://glow-grace-beauty-studio.n30419180.workers.dev/',
      'https://nisha-personal-portfolio.n30419180.workers.dev/',
    ]
  );
  assert.deepEqual(
    SELECTED_PROJECTS.map((p) => p.isConcept),
    [true, true, true, false]
  );
  assert.deepEqual(
    SELECTED_PROJECTS.map((p) => p.screenshotUrl),
    [
      '/assets/projects/aara-atelier.png',
      '/assets/projects/courtyard-kitchen.png',
      '/assets/projects/glow-grace.png',
      '/assets/projects/nisha-portfolio.png',
    ]
  );
});

test('STUDIO_INFO keeps verified separate Phone and WhatsApp contact details', () => {
  assert.equal(STUDIO_INFO.phoneHref, 'tel:+918435227285');
  assert.equal(STUDIO_INFO.whatsappDigits, '918109432207');
  assert.equal(STUDIO_INFO.whatsappUrl, 'https://wa.me/918109432207');
  assert.equal(STUDIO_INFO.email, 'nishakahar490@gmail.com');
  assert.equal(
    STUDIO_INFO.linkedinUrl,
    'https://www.linkedin.com/in/nisha-kahar-3910a12b0/'
  );
});

test('STUDIO_MEDIA points to verified uploaded video, GIF, portrait, and poster assets', () => {
  assert.equal(
    STUDIO_MEDIA.founderPortrait,
    '/assets/aistudio/file_00000000986481fa8ed9b736b4ae51c0_b8fd72a5.png'
  );
  assert.equal(STUDIO_MEDIA.monogramGif, '/assets/aistudio/1798887262095_d0692c39.gif');
  assert.equal(
    STUDIO_MEDIA.webShowcaseVideo,
    '/assets/aistudio/gemini_generated_video_fae12835_9cdd996e.mp4'
  );
  assert.equal(
    STUDIO_MEDIA.marketingDashboardVideo,
    '/assets/aistudio/gemini_generated_video_390eb1c5_62910a54.mp4'
  );
  assert.equal(STUDIO_MEDIA.webShowcasePoster, '/assets/posters/web-showcase-poster.jpg');
  assert.equal(
    STUDIO_MEDIA.marketingDashboardPoster,
    '/assets/posters/marketing-dashboard-poster.jpg'
  );
});
