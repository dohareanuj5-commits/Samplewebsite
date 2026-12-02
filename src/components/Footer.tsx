import { buildWhatsAppUrl, CLINIC, HOME_INDICATIVE_FEES } from '../data/clinicData';
import { AurenLogo } from './AurenLogo';

export function Footer() {
  return (
    <footer className="bg-[#0F2A2E] text-[#F8F6F2] border-t border-[#F8F6F2]/10">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#F8F6F2]/15">
          <div>
            <a href="#/" aria-label="Auren Dental Studio home" className="inline-block">
              <AurenLogo tone="light" />
            </a>
            <p className="mt-4 text-[15px] text-[#E3ECE8] leading-[1.6]">
              {CLINIC.tagline}
            </p>
            <p className="mt-2 text-[14px] text-[#E3ECE8]/75">
              {CLINIC.location}
            </p>
          </div>

          <div>
            <h3 className="font-serif text-[20px] font-semibold text-[#F8F6F2] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-[15px] text-[#E3ECE8]/85">
              <li>
                <a href="#/" className="hover:text-[#F8F6F2] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#/about" className="hover:text-[#F8F6F2] transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#/dentists" className="hover:text-[#F8F6F2] transition-colors">
                  Dentists
                </a>
              </li>
              <li>
                <a href="#/fees" className="hover:text-[#F8F6F2] transition-colors">
                  Fees
                </a>
              </li>
              <li>
                <a href="#/gallery" className="hover:text-[#F8F6F2] transition-colors">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#/patient-info" className="hover:text-[#F8F6F2] transition-colors">
                  Patient Info
                </a>
              </li>
              <li>
                <a href="#/contact" className="hover:text-[#F8F6F2] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-[20px] font-semibold text-[#F8F6F2] mb-4">
              Treatments
            </h3>
            <ul className="space-y-2.5 text-[15px] text-[#E3ECE8]/85">
              {HOME_INDICATIVE_FEES.slice(0, 6).map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="hover:text-[#F8F6F2] transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#/treatments"
                  className="text-[#B89B6A] hover:text-[#F8F6F2] transition-colors"
                >
                  View all 13 treatments
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-[20px] font-semibold text-[#F8F6F2] mb-4">
              Hours &amp; Contact
            </h3>
            <p className="text-[15px] text-[#E3ECE8]/85 leading-[1.6]">
              {CLINIC.hoursFull}
            </p>
            <div className="mt-4 space-y-2 text-[15px]">
              <div>
                <a
                  href={CLINIC.phoneHref}
                  className="text-[#F8F6F2] hover:text-[#B89B6A] transition-colors tabular-nums"
                >
                  {CLINIC.phoneDisplay}
                </a>
              </div>
              <div>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#E3ECE8] hover:text-[#B89B6A] transition-colors underline underline-offset-4"
                >
                  WhatsApp the clinic
                </a>
              </div>
              <div>
                <a
                  href="#/book"
                  className="text-[#E3ECE8] hover:text-[#B89B6A] transition-colors underline underline-offset-4"
                >
                  Book Appointment
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-[13px] text-[#E3ECE8]/80">
          <p className="font-medium text-[#E3ECE8]">{CLINIC.conceptNote}</p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="#/privacy"
              className="hover:text-[#F8F6F2] transition-colors underline underline-offset-4"
            >
              Privacy and Terms
            </a>
            <a
              href="#/patient-info"
              className="hover:text-[#F8F6F2] transition-colors underline underline-offset-4"
            >
              First Visit &amp; FAQ
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
