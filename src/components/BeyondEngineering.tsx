import { ArrowUpRight } from 'lucide-react';
import { PROFILE_META } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function BeyondEngineering() {
  return (
    <section id="beyond" className="border-b border-[#34434D]/80 bg-[#17232C]/65 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="overflow-hidden rounded-2xl border border-[#D6B779]/35 bg-[#101820] p-7 sm:p-10 lg:p-12">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#D6B779]">
                  08 // PORTFOLIO 01 · PRODUCT BUILDER
                </p>
                <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#F4F0E8] sm:text-3xl">
                  Beyond Enterprise Engineering
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#B7C0C8]">
                  Explore my independent development journey, personal products, experiments and the
                  ideas I turn into working applications—including SmartOps, AI-powered workflows,
                  and my academic &amp; engineering background.
                </p>
                <div className="mt-5 flex flex-wrap gap-2 font-mono-tech text-[11px] text-[#81909B]">
                  <span className="rounded border border-[#34434D] bg-[#17232C] px-2.5 py-1">
                    Independent Products
                  </span>
                  <span className="rounded border border-[#34434D] bg-[#17232C] px-2.5 py-1">
                    SmartOps &amp; AI Experiments
                  </span>
                  <span className="rounded border border-[#34434D] bg-[#17232C] px-2.5 py-1">
                    College &amp; Builder Journey
                  </span>
                </div>
              </div>

              <div className="flex flex-col items-start lg:col-span-4 lg:items-end">
                <a
                  href={PROFILE_META.productPortfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-md bg-[#D6B779] px-6 py-3.5 text-sm font-semibold text-[#101820] transition-colors duration-200 hover:bg-[#e3c891]"
                >
                  <span>Explore Engineering &amp; Innovation</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <span className="mt-2.5 font-mono-tech text-xs text-[#81909B]">
                  portfolio.adarshvault.tech
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
