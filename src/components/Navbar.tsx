import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PROFILE_META } from '../data/portfolioData';

const NAV_ITEMS = [
  { label: 'Overview', href: '#overview' },
  { label: 'Experience', href: '#experience' },
  { label: 'Initiatives', href: '#initiatives' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Ecosystem', href: '#ecosystem' },
  { label: 'Growth', href: '#growth' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#34434D]/80 bg-[#101820]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-3.5 sm:px-6 lg:px-8 xl:gap-10">
        <a
          href="#top"
          className="group flex shrink-0 items-center gap-3 whitespace-nowrap"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#D6B779]/50 bg-[#17232C] font-mono-tech text-xs font-semibold text-[#D6B779] transition-colors group-hover:border-[#19C6B4]/70 group-hover:text-[#19C6B4]">
            AB
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-sm font-bold tracking-tight text-[#F4F0E8] transition-colors group-hover:text-[#19C6B4]">
              ADARSH BABU
            </span>
            <span className="mt-1 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#D6B779]">
              Professional Journey
            </span>
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-4 lg:flex xl:gap-6"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-xs font-medium uppercase tracking-[0.08em] text-[#B7C0C8] transition-colors duration-200 hover:text-[#19C6B4]"
            >
              {item.label}
            </a>
          ))}
          <a
            href={PROFILE_META.productPortfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded border border-[#34434D] bg-[#17232C] px-3 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[#D6B779] transition-colors duration-200 hover:border-[#D6B779]/70 hover:bg-[#1B2933]"
          >
            Product Portfolio
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded border border-[#34434D] bg-[#17232C] text-[#F4F0E8] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-[#34434D] bg-[#101820] px-4 py-4 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded px-3 py-2.5 text-sm font-medium text-[#B7C0C8] transition-colors hover:bg-[#17232C] hover:text-[#19C6B4]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={PROFILE_META.productPortfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-between rounded border border-[#D6B779]/40 bg-[#17232C] px-3 py-2.5 font-mono-tech text-xs uppercase tracking-[0.08em] text-[#D6B779]"
            >
              <span>Product Builder Portfolio</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
