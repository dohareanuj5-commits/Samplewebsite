import { buildWhatsAppUrl, CLINIC } from '../data/clinicData';

export function BookingBanner() {
  return (
    <section className="py-16 md:py-24 px-5 sm:px-8">
      <div className="max-w-[1200px] mx-auto rounded-2xl bg-[#0F2A2E] text-[#F8F6F2] px-6 py-12 md:px-14 md:py-16 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
        <div className="max-w-xl">
          <p className="text-[13px] tracking-[0.06em] uppercase text-[#B89B6A] mb-3">
            {CLINIC.tagline}
          </p>
          <h2 className="font-serif text-[32px] md:text-[42px] leading-[1.15] text-[#F8F6F2] [text-wrap:balance]">
            Ready to plan your visit in Jaipur?
          </h2>
          <p className="mt-4 text-[16px] md:text-[17px] leading-[1.6] text-[#E3ECE8]/90">
            Request an appointment online, message us on WhatsApp or call during clinic hours. Your preferred slot is confirmed once our desk replies.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href="#/book"
            className="min-h-[46px] inline-flex items-center justify-center rounded-full bg-[#F8F6F2] text-[#0F2A2E] px-7 py-3 text-[15px] font-medium whitespace-nowrap hover:bg-[#E3ECE8] transition-colors"
          >
            Book Appointment
          </a>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[46px] inline-flex items-center justify-center rounded-full border border-[#E3ECE8]/35 text-[#F8F6F2] px-7 py-3 text-[15px] font-medium whitespace-nowrap hover:bg-[#F8F6F2]/10 transition-colors"
          >
            WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  );
}
