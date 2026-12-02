import { ArrowRight } from 'lucide-react';
import { BookingBanner } from '../components/BookingBanner';
import { ClinicImage } from '../components/ClinicImage';
import { Reveal } from '../components/Reveal';
import { AREAS_OF_CARE, TREATMENTS } from '../data/clinicData';

export function DentistsPage() {
  const findSlug = (name: string) =>
    TREATMENTS.find((t) => t.name === name)?.slug;

  return (
    <div className="pt-[76px]">
      <section className="py-14 md:py-20 px-5 sm:px-8 border-b border-[#0F2A2E]/10">
        <div className="max-w-[1200px] mx-auto">
          <p className="text-[13px] font-medium tracking-[0.04em] text-[#725A32] mb-3">
            Clinical team
          </p>
          <h1 className="font-serif text-[40px] sm:text-[44px] lg:text-[62px] leading-[1.08] text-[#0F2A2E] max-w-3xl [text-wrap:balance]">
            Our areas of care
          </h1>
          <p className="mt-4 text-[17px] leading-[1.65] text-[#1C2526]/85 max-w-2xl">
            Care at Auren Dental Studio is organised around three focused clinical areas so every visit matches the attention your teeth need.
          </p>
        </div>
      </section>

      <section className="py-14 md:py-24 px-5 sm:px-8">
        <div className="max-w-[1200px] mx-auto space-y-12">
          {AREAS_OF_CARE.map((area, index) => (
            <Reveal key={area.id}>
              <article className="bg-[#FFFFFF] rounded-[16px] border border-[#0F2A2E]/10 overflow-hidden shadow-[0_8px_24px_-16px_rgba(15,42,46,0.12)] grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div
                  className={`lg:col-span-5 bg-[#E3ECE8] aspect-[4/5] lg:aspect-auto min-h-[320px] ${
                    index % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <ClinicImage
                    src={area.image}
                    alt={area.imageAlt}
                    width={896}
                    height={1152}
                    objectPosition="50% 18%"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div
                  className={`lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-between ${
                    index % 2 === 1 ? 'lg:order-1' : ''
                  }`}
                >
                  <div>
                    <p className="text-[13px] font-medium tracking-[0.04em] text-[#725A32] mb-2">
                      {area.subtitle}
                    </p>
                    <h2 className="font-serif text-[32px] md:text-[40px] leading-[1.14] text-[#0F2A2E]">
                      {area.title}
                    </h2>
                    <p className="mt-4 text-[16px] leading-[1.65] text-[#1C2526]/85">
                      {area.description}
                    </p>

                    <div className="mt-7 pt-6 border-t border-[#0F2A2E]/10">
                      <h3 className="font-serif text-[22px] text-[#0F2A2E] mb-3">
                        Treatments in this area
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                        {area.treatments.map((tName) => {
                          const slug = findSlug(tName);
                          return slug ? (
                            <a
                              key={tName}
                              href={`#/treatments/${slug}`}
                              className="py-1.5 text-[15px] text-[#0F2A2E] hover:text-[#725A32] transition-colors inline-flex items-center justify-between border-b border-[#0F2A2E]/8"
                            >
                              <span>{tName}</span>
                              <ArrowRight className="w-3.5 h-3.5 text-[#B89B6A]" aria-hidden="true" />
                            </a>
                          ) : (
                            <span key={tName} className="py-1.5 text-[15px] text-[#1C2526]">
                              {tName}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-4">
                    <a
                      href="#/book"
                      className="min-h-[46px] inline-flex items-center justify-center rounded-full bg-[#0F2A2E] text-[#F8F6F2] px-7 py-3 text-[15px] font-medium hover:bg-[#183C42] transition-colors"
                    >
                      Book Appointment
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <BookingBanner />
    </div>
  );
}
