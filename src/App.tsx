import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { EstimateDrawer } from './components/EstimateDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesCatalogue } from './components/ServicesCatalogue';
import { CapabilitiesShowcase } from './components/ServiceVisuals';
import { TermsSection } from './components/TermsSection';
import type { CurrencyCode, FilterTab } from './data/catalogue';
import {
  computeEstimate,
  toggleEstimateItem,
  updateEstimateQuantity,
  type SelectedEstimateItem,
} from './utils/pricing';

const STORAGE_KEYS = {
  selections: 'dgs_estimate_selections_v1',
  currency: 'dgs_estimate_currency_v1',
} as const;

function loadStoredSelections(): SelectedEstimateItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.selections);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (entry): entry is SelectedEstimateItem =>
        entry &&
        typeof entry.itemId === 'string' &&
        typeof entry.quantity === 'number' &&
        entry.quantity >= 1
    );
  } catch {
    return [];
  }
}

function loadStoredCurrency(): CurrencyCode {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.currency);
    return raw === 'USD' ? 'USD' : 'INR';
  } catch {
    return 'INR';
  }
}

export default function App() {
  const [currency, setCurrency] = useState<CurrencyCode>(loadStoredCurrency);
  const [activeTab, setActiveTab] = useState<FilterTab>('all');
  const [selections, setSelections] =
    useState<SelectedEstimateItem[]>(loadStoredSelections);
  const [estimateOpen, setEstimateOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.selections,
        JSON.stringify(selections)
      );
    } catch {
      // Ignore storage quota or private-mode restrictions.
    }
  }, [selections]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.currency, currency);
    } catch {
      // Ignore storage quota or private-mode restrictions.
    }
  }, [currency]);

  const summary = computeEstimate(selections, currency);

  const handleToggleItem = (itemId: string) => {
    setSelections((prev) => toggleEstimateItem(prev, itemId));
  };

  const handleUpdateQuantity = (itemId: string, nextQty: number) => {
    setSelections((prev) => updateEstimateQuantity(prev, itemId, nextQty));
  };

  const handleRemoveItem = (itemId: string) => {
    setSelections((prev) => prev.filter((item) => item.itemId !== itemId));
  };

  return (
    <div className="min-h-screen bg-[#F5F3EA] text-[#191C19]">
      <Header
        estimateCount={summary.totalItemCount}
        onOpenEstimate={() => setEstimateOpen(true)}
      />

      <main>
        <HeroSection onOpenEstimate={() => setEstimateOpen(true)} />
        <AboutSection />
        <ServicesCatalogue
          currency={currency}
          onCurrencyChange={setCurrency}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          selections={selections}
          onToggleItem={handleToggleItem}
          onUpdateQuantity={handleUpdateQuantity}
          onOpenEstimate={() => setEstimateOpen(true)}
        />
        <CapabilitiesShowcase />
        <TermsSection />
        <ContactSection />
      </main>

      <Footer />

      <EstimateDrawer
        isOpen={estimateOpen}
        onClose={() => setEstimateOpen(false)}
        currency={currency}
        onCurrencyChange={setCurrency}
        selections={selections}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearAll={() => setSelections([])}
      />
    </div>
  );
}
