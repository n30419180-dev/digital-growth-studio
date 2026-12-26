import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { PAYMENT_MILESTONES, TERMS_AND_CONDITIONS } from '../data/catalogue';

export function TermsSection() {
  const [openIds, setOpenIds] = useState<string[]>([
    'scope-quotations',
    'payments',
  ]);

  const toggleId = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allExpanded = openIds.length === TERMS_AND_CONDITIONS.length;

  const handleToggleAll = () => {
    if (allExpanded) {
      setOpenIds([]);
    } else {
      setOpenIds(TERMS_AND_CONDITIONS.map((t) => t.id));
    }
  };

  return (
    <section
      id="terms"
      className="border-b border-[#E2D9C8] bg-[#F3EEE3] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] text-[#845A06]">
              Working Together
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#032A18] lg:text-4xl">
              06. Project Terms &amp; Conditions
            </h2>
          </div>

          <button
            type="button"
            onClick={handleToggleAll}
            className="no-print inline-flex min-h-10 items-center self-start border-b border-[#C89B2E] px-1 text-xs font-medium text-[#032A18] whitespace-nowrap shrink-0 transition-colors hover:border-[#032A18] sm:self-auto"
          >
            {allExpanded ? 'Collapse all clauses' : 'Expand all clauses'}
          </button>
        </div>

        {/* 50 / 30 / 20 Milestone Bar */}
        <div className="mt-10 rounded-sm border border-[#D8CEBB] bg-[#FFFFFF] p-6 lg:p-8">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="font-serif text-xl font-semibold text-[#032A18]">
              Milestone Payment Schedule
            </h3>
            <p className="text-xs text-[#4A5B51]">
              Standard terms applied to written project quotations
            </p>
          </div>

          <div
            className="mt-5 flex h-3 w-full overflow-hidden rounded-sm bg-[#EFE8DA]"
            aria-hidden="true"
          >
            <div className="h-full bg-[#032A18]" style={{ width: '50%' }} />
            <div className="h-full bg-[#0F5234]" style={{ width: '30%' }} />
            <div className="h-full bg-[#C89B2E]" style={{ width: '20%' }} />
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-3">
            {PAYMENT_MILESTONES.map((milestone, idx) => (
              <div key={milestone.label} className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-[2px] ${
                    idx === 0
                      ? 'bg-[#032A18]'
                      : idx === 1
                        ? 'bg-[#0F5234]'
                        : 'bg-[#C89B2E]'
                  }`}
                />
                <div>
                  <p className="font-serif text-2xl font-semibold tabular-nums leading-none text-[#032A18]">
                    {milestone.percent}%{' '}
                    <span className="text-lg font-medium">{milestone.label}</span>
                  </p>
                  <p className="mt-1 text-xs text-[#4A5B51]">{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Accessible Accordion */}
        <div className="mt-8 divide-y divide-[#D8CEBB] border-y border-[#D8CEBB]">
          {TERMS_AND_CONDITIONS.map((term) => {
            const isOpen = openIds.includes(term.id);
            const panelId = `term-panel-${term.id}`;
            const buttonId = `term-button-${term.id}`;
            return (
              <div key={term.id}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleId(term.id)}
                    className="flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left transition-colors hover:text-[#084027] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#032A18]"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-serif text-lg font-semibold tabular-nums text-[#845A06]">
                        {term.index}.
                      </span>
                      <span className="font-serif text-xl font-semibold text-[#032A18] lg:text-2xl">
                        {term.title}
                      </span>
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#4A5B51] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#032A18]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="pb-6 pl-9 pr-4 sm:pl-11"
                >
                  <ul className="max-w-3xl space-y-2 text-[15px] leading-relaxed text-[#2D3B33]">
                    {term.points.map((point) => (
                      <li key={point} className="list-disc marker:text-[#C89B2E]">
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
