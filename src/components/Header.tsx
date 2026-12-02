import { Menu, Phone, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { buildWhatsAppUrl, CLINIC } from '../data/clinicData';
import { AurenLogo } from './AurenLogo';
import { WhatsAppIcon } from './WhatsAppIcon';

interface HeaderProps {
  currentPath: string;
  selectedCount: number;
}

const NAV_ITEMS = [
  { label: 'Home', href: '#/' },
  { label: 'About', href: '#/about' },
  { label: 'Treatments', href: '#/treatments' },
  { label: 'Dentists', href: '#/dentists' },
  { label: 'Fees', href: '#/fees' },
  { label: 'Gallery', href: '#/gallery' },
  { label: 'Patient Info', href: '#/patient-info' },
  { label: 'Contact', href: '#/contact' },
];

export function Header({ currentPath, selectedCount }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isHome = currentPath === '/' || currentPath === '';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [currentPath]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const headerSurface =
    isHome && !scrolled && !menuOpen
      ? 'bg-[#F8F6F2]/80 min-[1100px]:bg-transparent border-b border-transparent'
      : 'bg-[#F8F6F2]/95 backdrop-blur-md border-b border-[#0F2A2E]/10';

  const isActive = (href: string) => {
    const target = href.replace('#', '');
    if (target === '/') return currentPath === '/' || currentPath === '';
    return currentPath === target || currentPath.startsWith(`${target}/`);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${headerSurface}`}
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-[76px] flex items-center justify-between gap-6">
          <a
            href="#/"
            className="py-2 focus-visible:outline-2 focus-visible:outline-[#0F2A2E] rounded-sm shrink-0"
            aria-label="Auren Dental Studio home"
          >
            <AurenLogo tone="dark" />
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden min-[1100px]:flex items-center gap-5 xl:gap-6"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`text-[14px] whitespace-nowrap shrink-0 py-2 border-b transition-colors duration-150 ${
                    active
                      ? 'text-[#0F2A2E] font-medium border-[#B89B6A]'
                      : 'text-[#1C2526]/85 border-transparent hover:text-[#0F2A2E] hover:border-[#0F2A2E]/30'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#/book"
              className="hidden min-[1100px]:inline-flex items-center justify-center rounded-full bg-[#0F2A2E] text-[#F8F6F2] px-5 py-2.5 text-[14px] font-medium whitespace-nowrap shrink-0 hover:bg-[#183C42] transition-colors duration-150 min-h-[44px]"
            >
              Book Appointment{selectedCount > 0 ? ` (${selectedCount})` : ''}
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="min-[1100px]:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#0F2A2E]/20 bg-[#F8F6F2]/90 text-[#0F2A2E] hover:bg-[#E3ECE8] transition-colors"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen mobile menu (<1100px) */}
      {menuOpen && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-50 bg-[#F8F6F2] flex flex-col min-[1100px]:hidden overflow-y-auto"
        >
          <div className="px-5 sm:px-8 h-[76px] flex items-center justify-between border-b border-[#0F2A2E]/10 shrink-0">
            <a
              href="#/"
              onClick={() => setMenuOpen(false)}
              aria-label="Auren Dental Studio home"
            >
              <AurenLogo tone="dark" />
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#0F2A2E]/20 text-[#0F2A2E] hover:bg-[#E3ECE8]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="flex-1 px-6 py-8 flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`min-h-[48px] flex items-center justify-between px-3 rounded-xl text-[20px] font-serif font-semibold transition-colors ${
                    active
                      ? 'bg-[#E3ECE8] text-[#0F2A2E]'
                      : 'text-[#1C2526] hover:bg-[#E3ECE8]/60'
                  }`}
                >
                  <span>{item.label}</span>
                </a>
              );
            })}

            <div className="mt-6 pt-6 border-t border-[#0F2A2E]/10 space-y-3">
              <a
                href="#/book"
                onClick={() => setMenuOpen(false)}
                className="w-full min-h-[48px] inline-flex items-center justify-center rounded-full bg-[#0F2A2E] text-[#F8F6F2] px-6 py-3 text-[16px] font-medium"
              >
                Book Appointment{selectedCount > 0 ? ` (${selectedCount})` : ''}
              </a>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={CLINIC.phoneHref}
                  onClick={() => setMenuOpen(false)}
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full border border-[#0F2A2E]/25 text-[#0F2A2E] px-4 py-3 text-[15px] font-medium"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call</span>
                </a>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full border border-[#0F2A2E]/25 text-[#0F2A2E] px-4 py-3 text-[15px] font-medium"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
              <p className="text-[13px] text-[#1C2526]/70 pt-2">
                {CLINIC.hoursFull}
              </p>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
