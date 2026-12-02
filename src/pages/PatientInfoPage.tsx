import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { BookingBanner } from '../components/BookingBanner';
import { CLINIC, FAQS } from '../data/clinicData';

export function PatientInfoPage() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0]?.id ?? null);

  return (
    <div className="pt-[76px]">
      <section className="py-14 md:py-20 px-5 sm:px-8 border-b border-[#0F2A2E]/10">
        <div className="max-w-[1200px] mx-auto">
          <p className="text-[13px] font-medium tracking-[0.04em] text-[#725A32] mb-3">
            Preparing for your visit
          </p>
          <h1 className="font-serif text-[40px] sm:text-[44px] lg:text-[62px] leading-[1.08] text-[#0F2A2E]">
            Patient Information
          </h1>
          <p className="mt-4 text-[17px] leading-[1.65] text-[#1C2526]/85 max-w-2xl">
            Everything helpful to know before your appointment, during recovery and if an unexpected dental issue comes up.
          </p>
        </div>
      </section>

      <section className="py-14 md:py-20 px-5 sm:px-8">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <article className="bg-[#FFFFFF] rounded-[16px] p-7 border border-[#0F2A2E]/10">
            <h2 className="font-serif text-[28px] text-[#0F2A2E]">
              Your first visit
            </h2>
            <p className="mt-3 text-[16px] leading-[1.65] text-[#1C2526]/85">
              We start by listening to your goals or any concern, then carry out a calm examination. You receive a clear explanation of findings, treatment choices and indicative costs before deciding next steps.
            </p>
          </article>

          <article className="bg-[#FFFFFF] rounded-[16px] p-7 border border-[#0F2A2E]/10">
            <h2 className="font-serif text-[28px] text-[#0F2A2E]">
              What to bring
            </h2>
            <ul className="mt-3 space-y-2 text-[16px] leading-[1.6] text-[#1C2526]/85">
              <li>A valid photo ID</li>
              <li>A list of current medicines you take</li>
              <li>Any past dental records or X-rays if you have them</li>
            </ul>
          </article>

          <article className="bg-[#FFFFFF] rounded-[16px] p-7 border border-[#0F2A2E]/10">
            <h2 className="font-serif text-[28px] text-[#0F2A2E]">
              Health conditions and allergies
            </h2>
            <p className="mt-3 text-[16px] leading-[1.65] text-[#1C2526]/85">
              Please mention allergies, pregnancy, heart conditions, diabetes, blood thinners or any recent medical procedures so your clinician can plan safely around your health.
            </p>
          </article>

          <article className="bg-[#FFFFFF] rounded-[16px] p-7 border border-[#0F2A2E]/10">
            <h2 className="font-serif text-[28px] text-[#0F2A2E]">
              Aftercare
            </h2>
            <p className="mt-3 text-[16px] leading-[1.65] text-[#1C2526]/85">
              After any procedure, we provide specific recovery instructions—such as waiting for numbness to wear off before chewing, or care steps following an extraction. Reach out if discomfort or bleeding persists.
            </p>
          </article>

          <article className="bg-[#FFFFFF] rounded-[16px] p-7 border border-[#0F2A2E]/10">
            <h2 className="font-serif text-[28px] text-[#0F2A2E]">
              Cancellations
            </h2>
            <p className="mt-3 text-[16px] leading-[1.65] text-[#1C2526]/85">
              If your plans change, please inform the clinic as early as possible by phone or WhatsApp so the time can be offered to another patient.
            </p>
          </article>

          <article className="bg-[#E3ECE8] rounded-[16px] p-7 border border-[#0F2A2E]/12">
            <h2 className="font-serif text-[28px] text-[#0F2A2E]">
              Dental emergencies
            </h2>
            <p className="mt-3 text-[16px] leading-[1.65] text-[#1C2526]/90">
              Call the clinic on{' '}
              <a
                href={CLINIC.phoneHref}
                className="font-medium text-[#0F2A2E] underline underline-offset-4 tabular-nums"
              >
                {CLINIC.phoneDisplay}
              </a>
              . For breathing or swallowing difficulty, spreading swelling, heavy bleeding that will not stop, or serious facial injury, go to a hospital emergency department immediately.
            </p>
          </article>
        </div>
      </section>

      {/* Full FAQ Accordion */}
      <section className="py-14 md:py-20 px-5 sm:px-8 bg-[#E3ECE8]/60 border-t border-[#0F2A2E]/10">
        <div className="max-w-[920px] mx-auto">
          <p className="text-[13px] font-medium tracking-[0.04em] text-[#725A32] mb-2">
            Frequently asked questions
          </p>
          <h2 className="font-serif text-[34px] md:text-[44px] leading-[1.12] text-[#0F2A2E] mb-8">
            Questions and answers
          </h2>

          <div className="space-y-3">
            {FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-[#FFFFFF] rounded-[16px] border border-[#0F2A2E]/10"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    className="w-full min-h-[58px] px-6 py-4 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="font-serif text-[22px] text-[#0F2A2E]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#725A32] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-2 text-[16px] leading-[1.65] text-[#1C2526]/85 border-t border-[#0F2A2E]/8">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <BookingBanner />
    </div>
  );
}
