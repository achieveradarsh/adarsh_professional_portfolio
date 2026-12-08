import { ArrowDownRight, ArrowUpRight, Download } from 'lucide-react';
import { HERO_CONTENT, PROFILE_META } from '../data/portfolioData';
import { ArchitectureTopology } from './ArchitectureTopology';

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#34434D]/80 bg-[#101820] bg-arch-grid"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded border border-[#D6B779]/35 bg-[#17232C] px-3 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D6B779]" aria-hidden="true" />
              <span className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.14em] text-[#D6B779]">
                {HERO_CONTENT.label}
              </span>
            </div>

            <h1 className="mt-6 font-display text-3xl font-bold leading-[1.12] tracking-tight text-[#F4F0E8] sm:text-5xl lg:text-[3.25rem]">
              {HERO_CONTENT.headlineLine1}
              <span className="mt-1 block text-[#D6B779]">{HERO_CONTENT.headlineLine2}</span>
            </h1>

            <p className="mt-5 font-mono-tech text-xs uppercase tracking-[0.12em] text-[#19C6B4] sm:text-sm">
              {PROFILE_META.roleTitle} · {PROFILE_META.subRoles}
            </p>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#B7C0C8] sm:text-lg">
              {HERO_CONTENT.supportingStatement}
            </p>

            <blockquote className="mt-6 border-l-2 border-[#D6B779] pl-4 text-sm font-medium italic text-[#F4F0E8] sm:text-base">
              “{HERO_CONTENT.philosophy}”
            </blockquote>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#initiatives"
                className="inline-flex items-center gap-2 rounded-md bg-[#D6B779] px-5 py-2.5 text-sm font-semibold text-[#101820] transition-colors duration-200 hover:bg-[#e3c891]"
              >
                Explore Six Case Studies
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE_META.resumeUrl}
                download={PROFILE_META.resumeFileName}
                className="inline-flex items-center gap-2 rounded-md border border-[#19C6B4]/65 bg-[#17232C] px-5 py-2.5 text-sm font-semibold text-[#19C6B4] transition-colors duration-200 hover:border-[#19C6B4] hover:bg-[#19C6B4]/10"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </a>

              <a
                href="#experience"
                className="inline-flex items-center gap-2 rounded-md border border-[#34434D] bg-[#17232C] px-5 py-2.5 text-sm font-medium text-[#F4F0E8] transition-colors duration-200 hover:border-[#D6B779]/70 hover:text-[#D6B779]"
              >
                Experience &amp; Operations
              </a>

              <a
                href={PROFILE_META.productPortfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2 py-2 font-mono-tech text-xs uppercase tracking-[0.08em] text-[#B7C0C8] underline decoration-[#34434D] underline-offset-4 transition-colors duration-200 hover:text-[#19C6B4] hover:decoration-[#19C6B4]"
              >
                Product Builder Portfolio
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <ArchitectureTopology />
          </div>
        </div>
      </div>
    </section>
  );
}
