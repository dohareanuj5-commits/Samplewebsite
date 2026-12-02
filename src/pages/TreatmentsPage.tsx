import { ArrowRight, Check } from 'lucide-react';
import { BookingBanner } from '../components/BookingBanner';
import {
  TREATMENT_GROUPS,
  TreatmentGroup,
  TREATMENTS,
} from '../data/clinicData';

interface TreatmentsPageProps {
  activeFilter: 'All' | TreatmentGroup;
  onFilterChange: (filter: 'All' | TreatmentGroup) => void;
  selectedTreatments: string[];
  onToggleTreatment: (name: string) => void;
  onBookSingle: (name: string) => void;
}

export function TreatmentsPage({
  activeFilter,
  onFilterChange,
  selectedTreatments,
  onToggleTreatment,
  onBookSingle,
}: TreatmentsPageProps) {
  const filtered =
    activeFilter === 'All'
      ? TREATMENTS
      : TREATMENTS.filter((t) => t.group === activeFilter);

  return (
    <div className="pt-[76px]">
      <section className="py-14 md:py-20 px-5 sm:px-8 border-b border-[#0F2A2E]/10">
        <div className="max-w-[1200px] mx-auto">
          <p className="text-[13px] font-medium tracking-[0.04em] text-[#725A32] mb-3">
            Treatment directory
          </p>
          <h1 className="font-serif text-[40px] sm:text-[44px] lg:text-[62px] leading-[1.08] text-[#0F2A2E]">
            Treatments
          </h1>
          <p className="mt-4 text-[17px] leading-[1.65] text-[#1C2526]/85 max-w-2xl">
            Browse by area of care, read what each visit involves, or tick treatments to add them to your appointment request.
          </p>

          <div
            role="tablist"
            aria-label="Filter treatments by category"
            className="mt-8 flex flex-wrap gap-2"
          >
            {TREATMENT_GROUPS.map((group) => {
              const isSelected = activeFilter === group;
              return (
                <button
                  key={group}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onFilterChange(group)}
                  className={`min-h-[44px] px-5 py-2 rounded-full text-[14px] font-medium whitespace-nowrap transition-colors ${
                    isSelected
                      ? 'bg-[#0F2A2E] text-[#F8F6F2]'
                      : 'bg-[#FFFFFF] text-[#0F2A2E] border border-[#0F2A2E]/15 hover:bg-[#E3ECE8]'
                  }`}
                >
                  {group}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {selectedTreatments.length > 0 && (
        <div className="sticky top-[76px] z-20 bg-[#E3ECE8] border-b border-[#0F2A2E]/12 px-5 sm:px-8 py-3">
          <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <p className="text-[14px] text-[#0F2A2E]">
              <span className="font-semibold tabular-nums">
                {selectedTreatments.length}
              </span>{' '}
              {selectedTreatments.length === 1 ? 'treatment' : 'treatments'} selected for your appointment:{' '}
              <span className="font-medium">{selectedTreatments.join(', ')}</span>
            </p>
            <a
              href="#/book"
              className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full bg-[#0F2A2E] text-[#F8F6F2] px-6 py-2 text-[14px] font-medium whitespace-nowrap shrink-0 hover:bg-[#183C42] transition-colors"
            >
              <span>Continue to Booking</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}

      <section className="py-12 md:py-20 px-5 sm:px-8">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => {
            const isChecked = selectedTreatments.includes(item.name);
            return (
              <article
                key={item.slug}
                className={`bg-[#FFFFFF] rounded-[16px] p-7 border transition-colors flex flex-col justify-between shadow-[0_8px_24px_-16px_rgba(15,42,46,0.12)] ${
                  isChecked ? 'border-[#0F2A2E]' : 'border-[#0F2A2E]/10'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 text-[13px]">
                    <span className="text-[#725A32] font-medium">{item.group}</span>
                    <span className="text-[#0F2A2E] font-medium tabular-nums">
                      {item.fee}
                    </span>
                  </div>

                  <h2 className="mt-2 font-serif text-[27px] leading-[1.2] text-[#0F2A2E]">
                    <a
                      href={`#/treatments/${item.slug}`}
                      className="hover:underline underline-offset-4"
                    >
                      {item.name}
                    </a>
                  </h2>

                  <p className="mt-3 text-[16px] leading-[1.6] text-[#1C2526]/85">
                    {item.overview}
                  </p>
                  <p className="mt-2 text-[14px] leading-[1.55] text-[#1C2526]/70">
                    May help if: {item.mayHelpIf}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#0F2A2E]/10 space-y-3">
                  <label className="min-h-[44px] flex items-center gap-3 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => onToggleTreatment(item.name)}
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={`w-5 h-5 rounded border flex items-center justify-center transition-colors shrink-0 ${
                        isChecked
                          ? 'bg-[#0F2A2E] border-[#0F2A2E] text-[#F8F6F2]'
                          : 'bg-white border-[#0F2A2E]/35'
                      }`}
                    >
                      {isChecked && <Check className="w-3.5 h-3.5" />}
                    </span>
                    <span className="text-[14px] font-medium text-[#0F2A2E]">
                      Add to appointment
                    </span>
                  </label>

                  <div className="flex items-center justify-between gap-3 pt-1">
                    <a
                      href={`#/treatments/${item.slug}`}
                      className="min-h-[44px] inline-flex items-center gap-1.5 text-[14px] font-medium text-[#0F2A2E] hover:text-[#725A32] transition-colors"
                    >
                      <span>View details</span>
                      <ArrowRight className="w-4 h-4 text-[#B89B6A]" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={() => onBookSingle(item.name)}
                      className="min-h-[44px] px-5 py-2 rounded-full border border-[#0F2A2E]/25 text-[14px] font-medium text-[#0F2A2E] hover:bg-[#E3ECE8] transition-colors whitespace-nowrap"
                    >
                      Book
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <BookingBanner />
    </div>
  );
}
