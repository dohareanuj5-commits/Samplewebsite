export function PrivacyTermsPage() {
  return (
    <div className="pt-[76px]">
      <section className="py-14 md:py-20 px-5 sm:px-8 border-b border-[#0F2A2E]/10">
        <div className="max-w-[900px] mx-auto">
          <p className="text-[13px] font-medium tracking-[0.04em] text-[#725A32] mb-3">
            Clinic policies
          </p>
          <h1 className="font-serif text-[40px] sm:text-[44px] lg:text-[60px] leading-[1.08] text-[#0F2A2E]">
            Privacy and Terms
          </h1>
          <p className="mt-4 text-[17px] leading-[1.65] text-[#1C2526]/85">
            Plain-language information on how this website handles your details and how fees and appointments work.
          </p>
        </div>
      </section>

      <section className="py-14 md:py-20 px-5 sm:px-8">
        <div className="max-w-[900px] mx-auto bg-[#FFFFFF] rounded-[16px] p-7 sm:p-10 border border-[#0F2A2E]/10 space-y-8">
          <div>
            <h2 className="font-serif text-[28px] text-[#0F2A2E]">
              How form details are handled
            </h2>
            <p className="mt-2 text-[16px] leading-[1.65] text-[#1C2526]/85">
              Details you enter on the booking or contact pages are placed into a WhatsApp message that you choose to send. This website does not save, store or transmit your form entries to a database or server.
            </p>
          </div>

          <div className="pt-6 border-t border-[#0F2A2E]/10">
            <h2 className="font-serif text-[28px] text-[#0F2A2E]">
              WhatsApp and third-party services
            </h2>
            <p className="mt-2 text-[16px] leading-[1.65] text-[#1C2526]/85">
              When you choose to message the clinic on WhatsApp, WhatsApp&apos;s own privacy policy and terms apply to that communication. Display and body fonts on this website are loaded from an outside font provider (Google Fonts).
            </p>
          </div>

          <div className="pt-6 border-t border-[#0F2A2E]/10">
            <h2 className="font-serif text-[28px] text-[#0F2A2E]">
              No analytics, cookies or tracking
            </h2>
            <p className="mt-2 text-[16px] leading-[1.65] text-[#1C2526]/85">
              This website does not use advertising cookies, behavioural tracking or analytics tools.
            </p>
          </div>

          <div className="pt-6 border-t border-[#0F2A2E]/10">
            <h2 className="font-serif text-[28px] text-[#0F2A2E]">
              Indicative fees and appointments
            </h2>
            <p className="mt-2 text-[16px] leading-[1.65] text-[#1C2526]/85">
              All fees shown on this website are indicative. Final treatment fees depend on clinical examination, materials and case complexity, and are always discussed before treatment begins. Appointment requests sent through this site or WhatsApp are confirmed only after the clinic replies.
            </p>
          </div>

          <div className="pt-6 border-t border-[#0F2A2E]/10">
            <h2 className="font-serif text-[28px] text-[#0F2A2E]">
              Information is not medical advice
            </h2>
            <p className="mt-2 text-[16px] leading-[1.65] text-[#1C2526]/85">
              Descriptions of dental treatments and aftercare on this website are for general patient information only and are not medical advice or a diagnosis. Always seek an in-person examination from a qualified dentist for advice tailored to your teeth and health.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
