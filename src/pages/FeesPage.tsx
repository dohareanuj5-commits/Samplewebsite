import { Search, X } from 'lucide-react';
import { useState } from 'react';
import { BookingBanner } from '../components/BookingBanner';
import { TREATMENT_GROUPS, TreatmentGroup, TREATMENTS } from '../data/clinicData';

interface FeesPageProps {
  onBookSingle: (name: string) => void;
}

export function FeesPage({ onBookSingle }: FeesPageProps) {
  const [query, setQuery] = useState('');
  const [groupFilter, setGroupFilter] = useState<'All' | TreatmentGroup>('All');

  const trimmed = query.trim().toLowerCase();
  const filtered = TREATMENTS.filter((item) => {
    const matchesGroup = groupFilter === 'All' || item.group === groupFilter;
    const matchesQuery =
      !trimmed ||
      item.name.toLowerCase().includes(trimmed) ||
      item.group.toLowerCase().includes(trimmed) ||
      item.overview.toLowerCase().includes(trimmed) ||
      item.fee.toLowerCase().includes(trimmed);
    return matchesGroup && matchesQuery;
  });

  return (
    <div className="pt-[76px]">
      <section className="py-14 md:py-20 px-5 sm:px-8 border-b border-[#0F2A2E]/10">
        <div className="max-w-[1200px] mx-auto">
          <p className="text-[13px] font-medium tracking-[0.04em] text-[#725A32] mb-3">
            Transparent pricing
          </p>
          <h1 className="font-serif text-[40px] sm:text-[44px] lg:text-[62px] leading-[1.08] text-[#0F2A2E]">
            Indicative fees
          </h1>
          <p className="mt-4 text-[17px] leading-[1.65] text-[#1C2526]/85 max-w-2xl">
            Final fees depend on examination, materials and complexity. You will be told the fee before treatment begins.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-20 px-5 sm:px-8">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div className="relative w-full md:max-w-sm">
              <Search
                className="w-4 h-4 text-[#725A32] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <label htmlFor="fee-search" className="sr-only">
                Search treatments or fees
              </label>
              <input
                id="fee-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by treatment or area"
                className="w-full min-h-[46px] pl-11 pr-10 py-2.5 rounded-full bg-[#FFFFFF] border border-[#0F2A2E]/20 text-[15px] text-[#1C2526] placeholder:text-[#1C2526]/50"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 inline-flex items-center justify-center rounded-full text-[#1C2526]/70 hover:bg-[#E3ECE8]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              {TREATMENT_GROUPS.map((group) => (
                <button
                  key={group}
                  type="button"
                  onClick={() => setGroupFilter(group)}
                  className={`min-h-[44px] px-4 py-2 rounded-full text-[13px] font-medium whitespace-nowrap transition-colors ${
                    groupFilter === group
                      ? 'bg-[#0F2A2E] text-[#F8F6F2]'
                      : 'bg-[#FFFFFF] text-[#0F2A2E] border border-[#0F2A2E]/15 hover:bg-[#E3ECE8]'
                  }`}
                >
                  {group}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-[#FFFFFF] rounded-[16px] border border-[#0F2A2E]/10 shadow-[0_8px_24px_-16px_rgba(15,42,46,0.12)] overflow-hidden">
            {filtered.length === 0 ? (
              <div className="p-10 text-center">
                <p className="font-serif text-[24px] text-[#0F2A2E]">
                  No matching treatments found
                </p>
                <p className="mt-2 text-[15px] text-[#1C2526]/75">
                  Try clearing your search or selecting All categories.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setGroupFilter('All');
                  }}
                  className="mt-5 min-h-[44px] px-6 py-2 rounded-full border border-[#0F2A2E]/25 text-[14px] font-medium text-[#0F2A2E] hover:bg-[#E3ECE8]"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#0F2A2E]/12 bg-[#F8F6F2]/70 text-[13px] text-[#725A32]">
                      <th scope="col" className="py-4 px-6 font-medium">
                        Treatment
                      </th>
                      <th scope="col" className="py-4 px-4 font-medium hidden sm:table-cell">
                        Area
                      </th>
                      <th scope="col" className="py-4 px-4 font-medium hidden md:table-cell">
                        Overview
                      </th>
                      <th scope="col" className="py-4 px-6 font-medium text-right">
                        Indicative fee
                      </th>
                      <th scope="col" className="py-4 px-6 font-medium text-right">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#0F2A2E]/10">
                    {filtered.map((item) => (
                      <tr
                        key={item.slug}
                        className="hover:bg-[#F8F6F2]/70 transition-colors"
                      >
                        <td className="py-4 px-6">
                          <a
                            href={`#/treatments/${item.slug}`}
                            className="text-[16px] font-medium text-[#0F2A2E] hover:underline underline-offset-4"
                          >
                            {item.name}
                          </a>
                          <div className="sm:hidden text-[13px] text-[#725A32] mt-0.5">
                            {item.group}
                          </div>
                        </td>
                        <td className="py-4 px-4 text-[14px] text-[#725A32] hidden sm:table-cell whitespace-nowrap">
                          {item.group}
                        </td>
                        <td className="py-4 px-4 text-[15px] text-[#1C2526]/80 hidden md:table-cell">
                          {item.overview}
                        </td>
                        <td className="py-4 px-6 text-[16px] font-medium text-[#0F2A2E] text-right tabular-nums whitespace-nowrap">
                          {item.fee}
                        </td>
                        <td className="py-4 px-6 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => onBookSingle(item.name)}
                            className="min-h-[44px] px-4 py-2 rounded-full border border-[#0F2A2E]/25 text-[13px] font-medium text-[#0F2A2E] hover:bg-[#E3ECE8] transition-colors"
                          >
                            Book
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </section>

      <BookingBanner />
    </div>
  );
}
