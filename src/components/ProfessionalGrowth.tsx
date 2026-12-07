import { ArrowUpRight, Layers3 } from 'lucide-react';
import { GROWTH_STAGES, PROFILE_META } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function ProfessionalGrowth() {
  return (
    <section id="growth" className="border-b border-[#34434D]/80 bg-[#101820] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <p className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#19C6B4]">
              07 // PROFESSIONAL GROWTH
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#F4F0E8] sm:text-3xl">
              From Independent Development to Enterprise Systems
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#B7C0C8]">
              How hands-on product curiosity evolved into structured reliability thinking, while
              keeping personal product builds clearly separated from enterprise contributions.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {GROWTH_STAGES.map((stage) => (
              <div
                key={stage.phase}
                className="flex flex-col justify-between rounded-xl border border-[#34434D] bg-[#17232C] p-6"
              >
                <div>
                  <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.12em] text-[#D6B779]">
                    {stage.phase}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#F4F0E8]">
                    {stage.title}
                  </h3>
                  <p className="mt-1 font-mono-tech text-xs text-[#19C6B4]">{stage.context}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#B7C0C8]">{stage.description}</p>
                </div>

                <ul className="mt-5 space-y-2 border-t border-[#34434D]/80 pt-4">
                  {stage.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[#B7C0C8]"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#19C6B4]" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Explicit separation note for SmartOps & personal builds */}
          <div className="mt-8 flex flex-col justify-between gap-4 rounded-xl border border-[#34434D] bg-[#1B2933] p-5 sm:flex-row sm:items-center sm:p-6">
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#D6B779]/40 bg-[#101820]">
                <Layers3 className="h-5 w-5 text-[#D6B779]" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-base font-semibold text-[#F4F0E8]">
                  Independent Projects vs. Enterprise Work
                </h3>
                <p className="mt-1 max-w-3xl text-sm leading-relaxed text-[#B7C0C8]">
                  <strong className="font-medium text-[#F4F0E8]">SmartOps</strong> is an independent
                  personal exploration of AI-assisted SRE operations, log analysis, and RCA
                  generation—not a TCS or client deliverable. It lives on my Product Builder
                  portfolio alongside my independent applications and academic journey.
                </p>
              </div>
            </div>

            <a
              href={PROFILE_META.productPortfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[#34434D] bg-[#101820] px-4 py-2 font-mono-tech text-xs text-[#D6B779] transition-colors hover:border-[#D6B779]"
            >
              View SmartOps on Portfolio 01
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
