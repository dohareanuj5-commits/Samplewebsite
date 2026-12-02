import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BookingBanner } from '../components/BookingBanner';
import { ClinicImage } from '../components/ClinicImage';
import { GALLERY_ITEMS } from '../data/clinicData';

export function GalleryPage() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex]);

  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <div className="pt-[76px]">
      <section className="py-14 md:py-20 px-5 sm:px-8 border-b border-[#0F2A2E]/10">
        <div className="max-w-[1200px] mx-auto">
          <p className="text-[13px] font-medium tracking-[0.04em] text-[#725A32] mb-3">
            Clinic spaces &amp; care moments
          </p>
          <h1 className="font-serif text-[40px] sm:text-[44px] lg:text-[62px] leading-[1.08] text-[#0F2A2E]">
            Gallery
          </h1>
          <p className="mt-4 text-[17px] leading-[1.65] text-[#1C2526]/85 max-w-2xl">
            Take a quiet look inside our reception, treatment suite and everyday approach to patient conversations. Select any photograph to view it larger.
          </p>
        </div>
      </section>

      <section className="py-14 md:py-20 px-5 sm:px-8">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="group text-left bg-[#FFFFFF] rounded-[16px] border border-[#0F2A2E]/10 overflow-hidden shadow-[0_8px_24px_-16px_rgba(15,42,46,0.12)] hover:border-[#B89B6A]/70 transition-colors focus-visible:outline-2 focus-visible:outline-[#0F2A2E]"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#E3ECE8]">
                <ClinicImage
                  src={item.image}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  objectPosition={item.objectPosition ?? 'center center'}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-6">
                <p className="text-[13px] font-medium text-[#725A32]">
                  {item.category}
                </p>
                <h2 className="mt-1 font-serif text-[24px] text-[#0F2A2E]">
                  {item.title}
                </h2>
                <p className="mt-2 text-[15px] leading-[1.55] text-[#1C2526]/80">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Lightbox */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-50 bg-[#0F2A2E]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-[#F8F6F2] rounded-[16px] overflow-hidden border border-[#F8F6F2]/15"
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#0F2A2E]/10">
              <div className="text-[14px] text-[#725A32] font-medium">
                {activeItem.category}
                <span aria-hidden="true"> · </span>
                <span className="text-[#0F2A2E]">{activeItem.title}</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close photograph"
                className="w-11 h-11 inline-flex items-center justify-center rounded-full text-[#0F2A2E] hover:bg-[#E3ECE8]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-[#1C2526] max-h-[68vh] flex items-center justify-center overflow-hidden">
              <ClinicImage
                src={activeItem.image}
                alt={activeItem.alt}
                width={activeItem.width}
                height={activeItem.height}
                objectPosition={activeItem.objectPosition ?? 'center center'}
                className="max-h-[68vh] w-auto object-contain"
              />
            </div>

            <div className="px-5 py-4 flex items-center justify-between gap-4">
              <p className="text-[15px] text-[#1C2526]/85">
                {activeItem.caption}
              </p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + GALLERY_ITEMS.length) %
                        GALLERY_ITEMS.length
                    )
                  }
                  aria-label="Previous photograph"
                  className="w-11 h-11 inline-flex items-center justify-center rounded-full border border-[#0F2A2E]/20 text-[#0F2A2E] hover:bg-[#E3ECE8]"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((activeIndex + 1) % GALLERY_ITEMS.length)
                  }
                  aria-label="Next photograph"
                  className="w-11 h-11 inline-flex items-center justify-center rounded-full border border-[#0F2A2E]/20 text-[#0F2A2E] hover:bg-[#E3ECE8]"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <BookingBanner />
    </div>
  );
}
