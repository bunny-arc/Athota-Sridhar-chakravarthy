import { NAV_LINKS, PROFILE } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#070B13] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center lg:px-8">
        <div>
          <a
            href="#top"
            className="font-mono text-lg font-bold tracking-tight text-white hover:text-[#38BDF8]"
          >
            {PROFILE.brand}
          </a>
          <p className="mt-1 text-xs text-slate-400">
            © {new Date().getFullYear()} {PROFILE.fullName} · {PROFILE.location}
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-400"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-[#38BDF8] whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
