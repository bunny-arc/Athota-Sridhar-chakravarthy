import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';
import { ScrollProgressBar } from './ScrollProgressBar';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState<string>('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.href.replace('#', ''));

    const updateActiveSection = () => {
      setScrolled(window.scrollY > 18);

      const viewportTop = window.scrollY;
      if (viewportTop < 260) {
        setActiveHash('');
        return;
      }

      const probeOffset = 140;
      let current = '';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeOffset) {
          current = `#${id}`;
        }
      }
      setActiveHash(current);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, []);

  return (
    <>
      <ScrollProgressBar />
      <header
        className={`sticky top-0 z-40 transition-colors duration-200 ${
          scrolled
            ? 'border-b border-white/10 bg-[#090D16]/94 shadow-[0_8px_32px_rgba(2,6,23,0.65)]'
            : 'border-b border-transparent bg-[#090D16]/80'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
          {/* Zone 1: Single-line Brand wordmark */}
          <a
            href="#top"
            className="font-mono text-xl font-bold tracking-tight text-white transition-colors hover:text-[#38BDF8] whitespace-nowrap shrink-0"
          >
            {PROFILE.brand}
          </a>

          {/* Zone 2: 5 clean single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 md:flex"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeHash === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#38BDF8] to-[#818CF8] transition-opacity duration-200 ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Primary CTA */}
          <div className="hidden shrink-0 items-center md:flex">
            <a
              href="#contact"
              className="inline-flex h-10 items-center justify-center rounded-xl bg-gradient-to-r from-[#38BDF8] to-[#818CF8] px-5 text-xs font-semibold text-[#090D16] shadow-[0_0_24px_rgba(56,189,248,0.28)] transition-all duration-200 hover:brightness-110 whitespace-nowrap shrink-0"
            >
              Get in Touch
            </a>
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-slate-200 transition-colors hover:border-[#38BDF8]/50 hover:text-white md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile navigation drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-b border-white/10 bg-[#0B1120] px-6 pb-5 pt-3 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center rounded-xl px-3 text-sm font-medium text-slate-200 transition-colors hover:bg-white/[0.06] hover:text-[#38BDF8]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 flex min-h-[44px] items-center justify-center rounded-xl bg-gradient-to-r from-[#38BDF8] to-[#818CF8] px-4 text-sm font-semibold text-[#090D16]"
              >
                Get in Touch
              </a>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
