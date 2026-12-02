import { ArrowLeft, Calendar } from 'lucide-react';
import { BookingBanner } from '../components/BookingBanner';
import { Treatment, TREATMENTS } from '../data/clinicData';

interface TreatmentDetailPageProps {
  treatment: Treatment;
  onBookSingle: (name: string) => void;
}

export function TreatmentDetailPage({
  treatment,
  onBookSingle,
}: TreatmentDetailPageProps) {
  const related = TREATMENTS.filter(
    (item) => item.group === treatment.group && item.slug !== treatment.slug
  ).slice(0, 3);

  return (
    <div className="pt-[76px]">
      <section className="py-12 md:py-20 px-5 sm:px-8 border-b border-[#0F2A2E]/10">
        <div className="max-w-[1200px] mx-auto">
          <a
            href="#/treatments"
            className="min-h-[44px] inline-flex items-center gap-2 text-[14px] font-medium text-[#0F2A2E] hover:text-[#725A32] transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4 text-[#B89B6A]" aria-hidden="true" />
            <span>Back to all treatments</span>
          </a>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <p className="text-[14px] font-medium text-[#725A32] mb-2">
                {treatment.group}
                <span aria-hidden="true"> · </span>
                <span className="tabular-nums">{treatment.fee}</span>
              </p>
              <h1 className="font-serif text-[40px] sm:text-[44px] lg:text-[60px] leading-[1.08] text-[#0F2A2E] [text-wrap:balance]">
                {treatment.name}
              </h1>
            </div>

            <button
              type="button"
              onClick={() => onBookSingle(treatment.name)}
              className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-full bg-[#0F2A2E] text-[#F8F6F2] px-7 py-3 text-[15px] font-medium whitespace-nowrap hover:bg-[#183C42] transition-colors self-start lg:self-auto"
            >
              <Calendar className="w-4 h-4" aria-hidden="true" />
              <span>Book</span>
            </button>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20 px-5 sm:px-8">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-[#FFFFFF] rounded-[16px] p-7 md:p-9 border border-[#0F2A2E]/8 space-y-8">
              <div>
                <h2 className="font-serif text-[26px] text-[#0F2A2E] mb-2">
                  Overview
                </h2>
                <p className="text-[17px] leading-[1.65] text-[#1C2526]/90">
                  {treatment.overview}
                </p>
              </div>

              <div className="pt-6 border-t border-[#0F2A2E]/10">
                <h2 className="font-serif text-[26px] text-[#0F2A2E] mb-2">
                  May help if
                </h2>
                <p className="text-[17px] leading-[1.65] text-[#1C2526]/90">
                  {treatment.mayHelpIf}
                </p>
              </div>

              <div className="pt-6 border-t border-[#0F2A2E]/10">
                <h2 className="font-serif text-[26px] text-[#0F2A2E] mb-2">
                  Steps
                </h2>
                <p className="text-[17px] leading-[1.65] text-[#1C2526]/90">
                  {treatment.steps}
                </p>
              </div>

              <div className="pt-6 border-t border-[#0F2A2E]/10">
                <h2 className="font-serif text-[26px] text-[#0F2A2E] mb-2">
                  Aftercare
                </h2>
                <p className="text-[17px] leading-[1.65] text-[#1C2526]/90">
                  {treatment.aftercare}
                </p>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-[#E3ECE8] rounded-[16px] p-7 border border-[#0F2A2E]/8">
              <p className="text-[13px] font-medium text-[#725A32] mb-1">
                Indicative fee
              </p>
              <p className="font-serif text-[36px] text-[#0F2A2E] tabular-nums">
                {treatment.fee}
              </p>
              <p className="mt-4 text-[15px] leading-[1.6] text-[#1C2526]/85">
                Suitability, steps and fees are confirmed after examination.
              </p>
              <button
                type="button"
                onClick={() => onBookSingle(treatment.name)}
                className="mt-6 w-full min-h-[46px] inline-flex items-center justify-center rounded-full bg-[#0F2A2E] text-[#F8F6F2] px-6 py-3 text-[15px] font-medium hover:bg-[#183C42] transition-colors"
              >
                Book {treatment.name}
              </button>
            </div>

            {related.length > 0 && (
              <div className="bg-[#FFFFFF] rounded-[16px] p-6 border border-[#0F2A2E]/8">
                <h2 className="font-serif text-[22px] text-[#0F2A2E] mb-4">
                  More in {treatment.group}
                </h2>
                <ul className="divide-y divide-[#0F2A2E]/10">
                  {related.map((item) => (
                    <li key={item.slug} className="py-3 first:pt-0 last:pb-0">
                      <a
                        href={`#/treatments/${item.slug}`}
                        className="flex items-center justify-between gap-3 text-[15px] text-[#0F2A2E] hover:text-[#725A32] transition-colors"
                      >
                        <span className="font-medium">{item.name}</span>
                        <span className="text-[#725A32] tabular-nums shrink-0">
                          {item.fee}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </section>

      <BookingBanner />
    </div>
  );
}
