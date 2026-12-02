export function NotFoundPage() {
  return (
    <div className="pt-[76px]">
      <section className="py-20 md:py-28 px-5 sm:px-8">
        <div className="max-w-[680px] mx-auto text-center">
          <p className="text-[13px] font-medium tracking-[0.04em] text-[#725A32] mb-3">
            404
          </p>
          <h1 className="font-serif text-[40px] sm:text-[52px] leading-[1.1] text-[#0F2A2E]">
            Page not found
          </h1>
          <p className="mt-4 text-[17px] leading-[1.65] text-[#1C2526]/80">
            The page you followed could not be found. Use the links below to return to the clinic website.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#/"
              className="min-h-[46px] inline-flex items-center justify-center rounded-full bg-[#0F2A2E] text-[#F8F6F2] px-7 py-3 text-[15px] font-medium hover:bg-[#183C42] transition-colors"
            >
              Return Home
            </a>
            <a
              href="#/treatments"
              className="min-h-[46px] inline-flex items-center justify-center rounded-full border border-[#0F2A2E]/25 text-[#0F2A2E] px-7 py-3 text-[15px] font-medium hover:bg-[#E3ECE8] transition-colors"
            >
              View Treatments
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
