import { ArrowUp, ArrowUpRight, Download, Linkedin, Mail } from 'lucide-react';
import { PROFILE_META } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function Footer() {
  return (
    <footer className="bg-[#101820] pt-20 pb-8 sm:pt-28 sm:pb-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          {/* Centered editorial philosophy statement */}
          <div className="mx-auto max-w-4xl py-8 text-center sm:py-12">
            <div className="inline-flex items-center gap-3">
              <span className="h-px w-6 bg-[#D6B779]/80" aria-hidden="true" />
              <span className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.22em] text-[#D6B779]">
                THE PHILOSOPHY
              </span>
            </div>

            <blockquote className="mt-6 font-display text-2xl font-semibold leading-[1.2] tracking-tight sm:text-4xl lg:text-[2.75rem]">
              <span className="block text-[#F4F0E8]">
                “I don’t just look at individual tasks.
              </span>
              <span className="mt-1 block text-[#D6B779]">
                I look at the systems behind them.”
              </span>
            </blockquote>

            <p className="mt-6 text-xs tracking-wide text-[#81909B] sm:text-sm">
              Practical execution. System-level thinking. Continuous improvement.
            </p>

            {/* Discreet contact & cross-portfolio links */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-5">
              <a
                href={PROFILE_META.email}
                className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[#81909B] transition-colors duration-200 hover:text-[#19C6B4]"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{PROFILE_META.emailDisplay}</span>
              </a>

              <span className="text-[#34434D]" aria-hidden="true">
                ·
              </span>

              <a
                href={PROFILE_META.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[#81909B] transition-colors duration-200 hover:text-[#19C6B4]"
              >
                <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <span className="text-[#34434D]" aria-hidden="true">
                ·
              </span>

              <a
                href={PROFILE_META.resumeUrl}
                download={PROFILE_META.resumeFileName}
                className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[#19C6B4] transition-colors duration-200 hover:text-[#F4F0E8]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Resume (PDF)</span>
              </a>

              <span className="text-[#34434D]" aria-hidden="true">
                ·
              </span>

              <a
                href={PROFILE_META.productPortfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono-tech text-xs text-[#D6B779]/90 transition-colors duration-200 hover:text-[#D6B779]"
              >
                <span>portfolio.adarshvault.tech</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>

        {/* Bottom 3-column minimal bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-[#34434D]/65 pt-7 text-center sm:mt-20 sm:flex-row sm:text-left">
          <p className="font-display text-sm font-bold tracking-[0.04em] text-[#F4F0E8]">
            ADARSH BABU.
          </p>

          <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#81909B]">
            PROFESSIONAL JOURNEY <span className="mx-1.5 text-[#34434D]">/</span> ENGINEERED WITH
            INTENT
          </p>

          <a
            href="#top"
            className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#B7C0C8] transition-colors duration-200 hover:text-[#D6B779]"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
