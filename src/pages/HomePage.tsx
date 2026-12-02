import { ArrowRight, Calendar, ChevronDown, Phone } from 'lucide-react';
import { useState } from 'react';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { BookingBanner } from '../components/BookingBanner';
import { ClinicImage } from '../components/ClinicImage';
import { Reveal } from '../components/Reveal';
import {
  AREAS_OF_CARE,
  buildWhatsAppUrl,
  CLINIC,
  FAQS,
  HOME_FEATURED_CARDS,
  HOME_INDICATIVE_FEES,
  IMAGES,
} from '../data/clinicData';

export function HomePage() {
  const homeFaqs = FAQS.filter((item) => item.featuredOnHome);
  const [openFaqId, setOpenFaqId] = useState<string | null>(homeFaqs[0]?.id ?? null);

  return (
    <div>
      {/* Hero Section */}
      <section className="pt-[76px] bg-[#F8F6F2]">
        {/* Mobile Hero (< 768px): two stacked blocks — sharp image block, then porcelain text block */}
        <div className="md:hidden bg-[#F8F6F2]">
          <div className="w-full h-[55vh] min-h-[340px] overflow-hidden bg-[#E3ECE8]">
            <ClinicImage
              src={IMAGES.heroMobile.src}
              alt={IMAGES.heroMobile.alt}
              width={IMAGES.heroMobile.width}
              height={IMAGES.heroMobile.height}
              eager
              objectPosition="60% 30%"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="w-full bg-[#F8F6F2] p-6">
            <p className="text-[13px] font-medium tracking-[0.04em] text-[#725A32] mb-1.5">
              Dental care in Jaipur
            </p>
            <h1 className="font-serif text-[34px] min-[390px]:text-[38px] leading-[1.06] text-[#0F2A2E] [text-wrap:balance]">
              Thoughtful dentistry for confident smiles
            </h1>
            <p className="mt-2.5 text-[15px] leading-[1.5] text-[#1C2526]/90">
              Clear advice and carefully planned treatment.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href="#/book"
                className="flex-1 min-[440px]:flex-initial min-w-[196px] h-[52px] inline-flex items-center justify-center gap-2 rounded-full bg-[#0F2A2E] text-white px-6 text-[16px] font-semibold whitespace-nowrap hover:bg-[#183C42] active:scale-[0.98] transition-all duration-150"
              >
                <Calendar className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
                <span>Book Appointment</span>
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-[440px]:flex-initial min-w-[168px] h-[52px] inline-flex items-center justify-center gap-2 rounded-full bg-white border border-[#B89B6A] text-[#0F2A2E] px-6 text-[16px] font-semibold whitespace-nowrap hover:bg-[#F8F6F2] hover:border-[#9E8050] active:scale-[0.98] transition-all duration-150"
              >
                <WhatsAppIcon className="w-[18px] h-[18px] shrink-0" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>

          {/* Quick clinic actions placed inside the page flow (not sticky or fixed) */}
          <div className="px-6 pb-6 bg-[#F8F6F2]">
            <div className="bg-white rounded-[16px] p-2 border border-[#0F2A2E]/10 shadow-[0_8px_24px_-16px_rgba(15,42,46,0.12)] grid grid-cols-3 gap-2">
              <a
                href={CLINIC.phoneHref}
                className="min-h-[48px] h-[52px] min-w-0 w-full flex flex-col items-center justify-center gap-1 rounded-[12px] border border-[#0F2A2E]/18 bg-white text-[#0F2A2E] text-[13px] font-medium whitespace-nowrap active:scale-[0.98] transition-transform"
              >
                <Phone className="w-[18px] h-[18px] text-[#0F2A2E] shrink-0" aria-hidden="true" />
                <span>Call</span>
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] h-[52px] min-w-0 w-full flex flex-col items-center justify-center gap-1 rounded-[12px] border border-[#0F2A2E]/18 bg-white text-[#0F2A2E] text-[13px] font-medium whitespace-nowrap active:scale-[0.98] transition-transform"
              >
                <WhatsAppIcon className="w-[18px] h-[18px] text-[#0F2A2E] shrink-0" />
                <span>WhatsApp</span>
              </a>
              <a
                href="#/book"
                className="min-h-[48px] h-[52px] min-w-0 w-full flex flex-col items-center justify-center gap-1 rounded-[12px] bg-[#0F2A2E] text-white text-[13px] font-medium whitespace-nowrap active:scale-[0.98] transition-transform"
              >
                <Calendar className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
                <span>Book</span>
              </a>
            </div>
          </div>
        </div>

        {/* Desktop Hero (>= 768px): text & buttons on the left, dentist on the right */}
        <div className="hidden md:flex relative md:min-h-[440px] lg:min-h-[580px] xl:min-h-[640px] items-center overflow-hidden bg-[#F8F6F2]">
          <div className="relative z-10 w-full max-w-[1200px] mx-auto px-5 sm:px-8 py-12 lg:py-20">
            <div className="w-[46%] lg:w-[44%] max-w-[520px] pr-4">
              <p className="text-[14px] font-medium tracking-[0.04em] text-[#725A32] mb-3">
                Dental care in Jaipur
              </p>
              <h1 className="font-serif text-[40px] lg:text-[58px] xl:text-[64px] leading-[1.06] text-[#0F2A2E] [text-wrap:balance]">
                Thoughtful dentistry for confident smiles
              </h1>
              <p className="mt-5 text-[16px] lg:text-[18px] leading-[1.6] text-[#1C2526]/90 max-w-[460px]">
                Clear explanations, carefully planned treatment and a calm setting for you and your family.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#/book"
                  className="flex-1 lg:flex-initial min-w-[205px] h-[52px] inline-flex items-center justify-center gap-2 rounded-full bg-[#0F2A2E] text-white px-6 text-[16px] font-semibold whitespace-nowrap hover:bg-[#183C42] active:scale-[0.98] transition-all duration-150"
                >
                  <Calendar className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
                  <span>Book Appointment</span>
                </a>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 lg:flex-initial min-w-[172px] h-[52px] inline-flex items-center justify-center gap-2 rounded-full bg-white border border-[#B89B6A] text-[#0F2A2E] px-6 text-[16px] font-semibold whitespace-nowrap hover:bg-[#F8F6F2] hover:border-[#9E8050] active:scale-[0.98] transition-all duration-150"
                >
                  <WhatsAppIcon className="w-[18px] h-[18px] shrink-0" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>
          </div>

          <div className="absolute inset-y-0 right-0 w-[52%] lg:w-[55%] overflow-hidden bg-[#E3ECE8]">
            <ClinicImage
              src={IMAGES.hero.src}
              alt={IMAGES.hero.alt}
              width={IMAGES.hero.width}
              height={IMAGES.hero.height}
              eager
              objectPosition="52% 20%"
              className="w-full h-full object-cover hero-zoom"
            />
            <div
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-24 lg:w-32 bg-gradient-to-r from-[#F8F6F2] via-[#F8F6F2]/65 to-transparent"
            />
          </div>
        </div>

        {/* Strip below hero: Opening hours | Call the clinic | Request a visit */}
        <div className="border-y border-[#0F2A2E]/10 bg-[#FFFFFF]">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-4 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#0F2A2E]/10 text-[15px]">
            <div className="py-2 md:py-1 md:pr-6 flex items-center justify-between md:justify-start gap-2">
              <span className="text-[#725A32] font-medium">Opening hours</span>
              <span className="text-[#1C2526] tabular-nums">{CLINIC.hoursShort}</span>
            </div>
            <div className="py-2 md:py-1 md:px-6 flex items-center justify-between md:justify-start gap-2">
              <span className="text-[#725A32] font-medium">Call the clinic</span>
              <a
                href={CLINIC.phoneHref}
                className="text-[#0F2A2E] font-medium hover:underline underline-offset-4 tabular-nums"
              >
                {CLINIC.phoneDisplay}
              </a>
            </div>
            <div className="py-2 md:py-1 md:pl-6 flex items-center justify-between md:justify-start gap-2">
              <span className="text-[#725A32] font-medium">Request a visit</span>
              <a
                href="#/book"
                className="text-[#0F2A2E] font-medium inline-flex items-center gap-1.5 hover:underline underline-offset-4"
              >
                <span>Choose date and time</span>
                <ArrowRight className="w-4 h-4 text-[#B89B6A]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 1. Six treatment cards */}
      <section className="py-16 md:py-28 px-5 sm:px-8">
        <div className="max-w-[1200px] mx-auto">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10 md:mb-12">
              <div>
                <p className="text-[13px] font-medium tracking-[0.04em] text-[#725A32] mb-2">
                  Treatments
                </p>
                <h2 className="font-serif text-[34px] md:text-[44px] leading-[1.12] text-[#0F2A2E]">
                  Care tailored to your needs
                </h2>
              </div>
              <a
                href="#/treatments"
                className="inline-flex items-center gap-2 text-[15px] font-medium text-[#0F2A2E] hover:text-[#725A32] transition-colors self-start md:self-auto py-2"
              >
                <span>Explore all 13 treatments</span>
                <ArrowRight className="w-4 h-4 text-[#B89B6A]" aria-hidden="true" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {HOME_FEATURED_CARDS.map((card) => (
                <a
                  key={card.title}
                  href={card.href}
                  className="group bg-[#FFFFFF] rounded-[16px] p-7 border border-[#0F2A2E]/8 shadow-[0_8px_24px_-16px_rgba(15,42,46,0.12)] hover:border-[#B89B6A]/60 transition-colors duration-200 flex flex-col justify-between"
                >
                  <div>
                    <p className="text-[14px] text-[#725A32] font-medium tabular-nums mb-2">
                      {card.fee}
                    </p>
                    <h3 className="font-serif text-[26px] leading-[1.2] text-[#0F2A2E] group-hover:text-[#183C42]">
                      {card.title}
                    </h3>
                    <p className="mt-3 text-[16px] leading-[1.6] text-[#1C2526]/80">
                      {card.summary}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#0F2A2E]/8 flex items-center justify-between text-[14px] font-medium text-[#0F2A2E]">
                    <span>Learn more</span>
                    <ArrowRight
                      className="w-4 h-4 text-[#B89B6A] transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Care designed around you */}
      <section className="py-16 md:py-28 px-5 sm:px-8 bg-[#E3ECE8]">
        <div className="max-w-[1200px] mx-auto">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
              <div className="lg:col-span-6 rounded-[16px] overflow-hidden bg-[#FFFFFF] min-h-[280px]">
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
                  Our approach
                </p>
                <h2 className="font-serif text-[34px] md:text-[44px] leading-[1.12] text-[#0F2A2E] [text-wrap:balance]">
                  Care designed around you
                </h2>
                <p className="mt-4 text-[16px] md:text-[17px] leading-[1.65] text-[#1C2526]/85">
                  Every appointment begins with a conversation so you understand what is happening and why.
                </p>

                <ul className="mt-8 divide-y divide-[#0F2A2E]/12 border-y border-[#0F2A2E]/12">
                  {[
                    {
                      title: 'Clear explanations',
                      detail: 'We talk through what we observe in plain language before recommending any step.',
                    },
                    {
                      title: 'Written treatment plan',
                      detail: 'Take home a clear outline of options, sequence and expected visits.',
                    },
                    {
                      title: 'Comfort-focused care',
                      detail: 'Tell us if you feel anxious; we pace the visit and pause whenever you need.',
                    },
                    {
                      title: 'Fees discussed before treatment',
                      detail: 'You always know the planned fee before any procedure goes ahead.',
                    },
                  ].map((item) => (
                    <li key={item.title} className="py-4">
                      <h3 className="font-serif text-[22px] text-[#0F2A2E]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[15px] leading-[1.6] text-[#1C2526]/80">
                        {item.detail}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Your visit in four steps */}
      <section className="py-16 md:py-28 px-5 sm:px-8">
        <div className="max-w-[1200px] mx-auto">
          <Reveal>
            <div className="max-w-xl mb-10 md:mb-14">
              <p className="text-[13px] font-medium tracking-[0.04em] text-[#725A32] mb-2">
                How it works
              </p>
              <h2 className="font-serif text-[34px] md:text-[44px] leading-[1.12] text-[#0F2A2E]">
                Your visit in four steps
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  step: '01',
                  title: 'Request',
                  body: 'Pick a preferred day and time on our booking page, or message us on WhatsApp.',
                },
                {
                  step: '02',
                  title: 'Consult',
                  body: 'Meet the clinician, share your concerns and have a careful examination.',
                },
                {
                  step: '03',
                  title: 'Plan',
                  body: 'Review suitable options, aftercare expectations and the exact fee together.',
                },
                {
                  step: '04',
                  title: 'Treat and follow up',
                  body: 'Proceed at a comfortable pace with written guidance for recovery at home.',
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="bg-[#FFFFFF] rounded-[16px] p-7 border border-[#0F2A2E]/8 shadow-[0_8px_24px_-16px_rgba(15,42,46,0.12)]"
                >
                  <p className="text-[13px] font-medium text-[#725A32] tabular-nums mb-3">
                    {item.step}
                  </p>
                  <h3 className="font-serif text-[25px] text-[#0F2A2E]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.6] text-[#1C2526]/80">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Our areas of care */}
      <section className="py-16 md:py-28 px-5 sm:px-8 bg-[#FFFFFF] border-y border-[#0F2A2E]/8">
        <div className="max-w-[1200px] mx-auto">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10 md:mb-12">
              <div>
                <p className="text-[13px] font-medium tracking-[0.04em] text-[#725A32] mb-2">
                  Clinical focus
                </p>
                <h2 className="font-serif text-[34px] md:text-[44px] leading-[1.12] text-[#0F2A2E]">
                  Our areas of care
                </h2>
              </div>
              <a
                href="#/dentists"
                className="inline-flex items-center gap-2 text-[15px] font-medium text-[#0F2A2E] hover:text-[#725A32] transition-colors self-start md:self-auto py-2"
              >
                <span>See care areas and treatments</span>
                <ArrowRight className="w-4 h-4 text-[#B89B6A]" aria-hidden="true" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {AREAS_OF_CARE.map((area) => (
                <a
                  key={area.id}
                  href="#/dentists"
                  className="group block"
                >
                  <div className="aspect-[4/5] rounded-[16px] overflow-hidden bg-[#E3ECE8]">
                    <ClinicImage
                      src={area.image}
                      alt={area.imageAlt}
                      width={896}
                      height={1152}
                      objectPosition="50% 18%"
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <h3 className="mt-5 font-serif text-[26px] leading-[1.2] text-[#0F2A2E]">
                    {area.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.6] text-[#1C2526]/80">
                    {area.subtitle}
                  </p>
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Our patient promise */}
      <section className="py-16 md:py-24 px-5 sm:px-8 bg-[#0F2A2E] text-[#F8F6F2]">
        <div className="max-w-[1200px] mx-auto">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-4">
                <p className="text-[13px] tracking-[0.06em] uppercase text-[#B89B6A] mb-3">
                  Standards of care
                </p>
                <h2 className="font-serif text-[34px] md:text-[44px] leading-[1.12] text-[#F8F6F2]">
                  Our patient promise
                </h2>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  {
                    title: 'Listen first',
                    body: 'We hear what brought you in, your comfort priorities and any past dental experiences.',
                  },
                  {
                    title: 'Explain your options',
                    body: 'We outline practical choices clearly, including what happens if you prefer to wait.',
                  },
                  {
                    title: 'Agree the plan and fee',
                    body: 'No treatment starts until you have reviewed the steps and confirmed the cost.',
                  },
                  {
                    title: 'Support your recovery',
                    body: 'Clear aftercare instructions and clinic contact details if you have questions later.',
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-[16px] border border-[#F8F6F2]/15 bg-[#F8F6F2]/5 p-6"
                  >
                    <h3 className="font-serif text-[24px] text-[#F8F6F2]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-[1.6] text-[#E3ECE8]/85">
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. Indicative fees */}
      <section className="py-16 md:py-28 px-5 sm:px-8">
        <div className="max-w-[1200px] mx-auto">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
              <div className="lg:col-span-5">
                <p className="text-[13px] font-medium tracking-[0.04em] text-[#725A32] mb-2">
                  Fee guide
                </p>
                <h2 className="font-serif text-[34px] md:text-[44px] leading-[1.12] text-[#0F2A2E]">
                  Indicative fees
                </h2>
                <p className="mt-4 text-[16px] leading-[1.65] text-[#1C2526]/80">
                  Final fees depend on examination, materials and complexity. You will be told the fee before treatment begins.
                </p>
                <a
                  href="#/fees"
                  className="mt-6 min-h-[44px] inline-flex items-center gap-2 rounded-full border border-[#0F2A2E]/25 px-6 py-2.5 text-[15px] font-medium text-[#0F2A2E] hover:bg-[#E3ECE8] transition-colors"
                >
                  <span>View full fee table</span>
                  <ArrowRight className="w-4 h-4 text-[#B89B6A]" aria-hidden="true" />
                </a>
              </div>

              <div className="lg:col-span-7 bg-[#FFFFFF] rounded-[16px] border border-[#0F2A2E]/8 shadow-[0_8px_24px_-16px_rgba(15,42,46,0.12)] divide-y divide-[#0F2A2E]/10">
                {HOME_INDICATIVE_FEES.map((row) => (
                  <a
                    key={row.label}
                    href={row.href}
                    className="flex items-center justify-between gap-4 px-6 py-4 hover:bg-[#F8F6F2] transition-colors first:rounded-t-[16px] last:rounded-b-[16px]"
                  >
                    <span className="text-[16px] font-medium text-[#0F2A2E]">
                      {row.label}
                    </span>
                    <span className="text-[16px] text-[#725A32] font-medium tabular-nums shrink-0">
                      {row.fee}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. Common questions */}
      <section className="py-16 md:py-28 px-5 sm:px-8 bg-[#E3ECE8]/65">
        <div className="max-w-[1200px] mx-auto">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
              <div className="lg:col-span-5">
                <p className="text-[13px] font-medium tracking-[0.04em] text-[#725A32] mb-2">
                  Patient guidance
                </p>
                <h2 className="font-serif text-[34px] md:text-[44px] leading-[1.12] text-[#0F2A2E]">
                  Common questions
                </h2>
                <p className="mt-4 text-[16px] leading-[1.65] text-[#1C2526]/80">
                  Answers to what patients most often ask before their first visit.
                </p>
                <a
                  href="#/patient-info"
                  className="mt-5 inline-flex items-center gap-2 text-[15px] font-medium text-[#0F2A2E] hover:text-[#725A32] transition-colors py-2"
                >
                  <span>Read all patient info and FAQs</span>
                  <ArrowRight className="w-4 h-4 text-[#B89B6A]" aria-hidden="true" />
                </a>
              </div>

              <div className="lg:col-span-7 space-y-3">
                {homeFaqs.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div
                      key={faq.id}
                      className="bg-[#FFFFFF] rounded-[16px] border border-[#0F2A2E]/8"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                        aria-expanded={isOpen}
                        className="w-full min-h-[56px] px-6 py-4 flex items-center justify-between gap-4 text-left"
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
                        <div className="px-6 pb-5 pt-1 text-[16px] leading-[1.65] text-[#1C2526]/85 border-t border-[#0F2A2E]/8">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. Booking banner */}
      <BookingBanner />
    </div>
  );
}
