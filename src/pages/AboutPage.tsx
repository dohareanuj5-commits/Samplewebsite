import { Check } from 'lucide-react';
import { BookingBanner } from '../components/BookingBanner';
import { ClinicImage } from '../components/ClinicImage';
import { Reveal } from '../components/Reveal';
import { CLINIC_VALUES, HYGIENE_ROUTINE, IMAGES } from '../data/clinicData';

export function AboutPage() {
  return (
    <div className="pt-[76px]">
      <section className="py-14 md:py-24 px-5 sm:px-8 border-b border-[#0F2A2E]/10">
        <div className="max-w-[1200px] mx-auto">
          <p className="text-[13px] font-medium tracking-[0.04em] text-[#725A32] mb-3">
            About Auren Dental Studio
          </p>
          <h1 className="font-serif text-[40px] sm:text-[44px] lg:text-[62px] leading-[1.08] text-[#0F2A2E] max-w-3xl [text-wrap:balance]">
            Calm, considered dentistry built around clear conversation
          </h1>
          <p className="mt-5 text-[17px] leading-[1.65] text-[#1C2526]/85 max-w-2xl">
            Based in Jaipur, Rajasthan, Auren Dental Studio is designed as a quiet, unhurried clinical setting where every diagnosis, step and fee is explained plainly before care begins.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 px-5 sm:px-8">
        <div className="max-w-[1200px] mx-auto">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
              <div className="lg:col-span-6 rounded-[16px] overflow-hidden bg-[#E3ECE8]">
                <ClinicImage
                  src={IMAGES.reception.src}
                  alt={IMAGES.reception.alt}
                  width={IMAGES.reception.width}
                  height={IMAGES.reception.height}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-[13px] font-medium tracking-[0.04em] text-[#725A32] mb-2">
                  Our values
                </p>
                <h2 className="font-serif text-[34px] md:text-[42px] leading-[1.12] text-[#0F2A2E]">
                  Four principles that guide every visit
                </h2>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {CLINIC_VALUES.map((val) => (
                    <div
                      key={val.title}
                      className="bg-[#FFFFFF] rounded-[16px] p-6 border border-[#0F2A2E]/8"
                    >
                      <h3 className="font-serif text-[24px] text-[#0F2A2E]">
                        {val.title}
                      </h3>
                      <p className="mt-2 text-[15px] leading-[1.6] text-[#1C2526]/80">
                        {val.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-16 md:py-24 px-5 sm:px-8 bg-[#E3ECE8]">
        <div className="max-w-[1200px] mx-auto">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center order-2 lg:order-1">
                <p className="text-[13px] font-medium tracking-[0.04em] text-[#725A32] mb-2">
                  Clinical standards
                </p>
                <h2 className="font-serif text-[34px] md:text-[42px] leading-[1.12] text-[#0F2A2E]">
                  Our hygiene routine between every appointment
                </h2>
                <p className="mt-4 text-[16px] leading-[1.65] text-[#1C2526]/85">
                  Each treatment suite is prepared thoroughly before you are seated, following a consistent clinical checklist.
                </p>

                <ul className="mt-7 space-y-3">
                  {HYGIENE_ROUTINE.map((step) => (
                    <li
                      key={step}
                      className="flex items-center gap-3 bg-[#FFFFFF] rounded-[16px] px-5 py-4 border border-[#0F2A2E]/8"
                    >
                      <span className="w-7 h-7 rounded-full bg-[#E3ECE8] text-[#0F2A2E] inline-flex items-center justify-center shrink-0">
                        <Check className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <span className="text-[16px] font-medium text-[#0F2A2E]">
                        {step}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-6 rounded-[16px] overflow-hidden bg-[#FFFFFF] order-1 lg:order-2">
                <ClinicImage
                  src={IMAGES.treatmentRoom.src}
                  alt={IMAGES.treatmentRoom.alt}
                  width={IMAGES.treatmentRoom.width}
                  height={IMAGES.treatmentRoom.height}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <BookingBanner />
    </div>
  );
}
