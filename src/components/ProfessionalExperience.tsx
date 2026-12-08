import { CheckCircle2, Info } from 'lucide-react';
import { PROFILE_META, REGULAR_RESPONSIBILITIES } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function ProfessionalExperience() {
  return (
    <section id="experience" className="border-b border-[#34434D]/80 bg-[#101820] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <p className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#19C6B4]">
              03 // PROFESSIONAL EXPERIENCE
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#F4F0E8] sm:text-3xl">
              Enterprise Production Engineering
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#B7C0C8]">
              Core production responsibilities at {PROFILE_META.organization}, clearly distinguished
              from the six additional automation and monitoring initiatives engineered alongside them.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            {/* Role context card */}
            <div className="rounded-xl border border-[#34434D] bg-[#17232C] p-6 lg:col-span-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#D6B779]">
                  ORGANIZATIONAL CONTEXT
                </span>
                {PROFILE_META.isCurrentRole && (
                  <span className="inline-flex items-center gap-1.5 rounded border border-[#19C6B4]/40 bg-[#101820] px-2 py-0.5 font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#19C6B4]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#19C6B4]" aria-hidden="true" />
                    Current Role
                  </span>
                )}
              </div>
              <h3 className="mt-3 font-display text-xl font-bold text-[#F4F0E8]">
                {PROFILE_META.organization}
              </h3>

              <dl className="mt-5 space-y-4 border-t border-[#34434D]/80 pt-5 text-sm">
                <div>
                  <dt className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#81909B]">
                    Tenure
                  </dt>
                  <dd className="mt-1 font-medium text-[#D6B779]">
                    {PROFILE_META.employmentPeriod}
                  </dd>
                  <dd className="mt-0.5 text-xs text-[#81909B]">{PROFILE_META.location}</dd>
                </div>
                <div>
                  <dt className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#81909B]">
                    Recorded Role
                  </dt>
                  <dd className="mt-1 font-medium text-[#F4F0E8]">{PROFILE_META.recordedRole}</dd>
                </div>
                <div>
                  <dt className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#81909B]">
                    Professional Positioning
                  </dt>
                  <dd className="mt-1 font-medium text-[#19C6B4]">{PROFILE_META.positioning}</dd>
                </div>
                <div>
                  <dt className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#81909B]">
                    Operating Model
                  </dt>
                  <dd className="mt-1 leading-relaxed text-[#B7C0C8]">
                    Day-to-day production reliability and incident support paired with proactive
                    automation engineering.
                  </dd>
                </div>
              </dl>
            </div>

            {/* Regular responsibilities list */}
            <div className="rounded-xl border border-[#34434D] bg-[#1B2933] p-6 lg:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#34434D]/80 pb-4">
                <div>
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#19C6B4]">
                    REGULAR PRODUCTION DUTIES
                  </span>
                  <h3 className="mt-1 font-display text-lg font-semibold text-[#F4F0E8]">
                    Enterprise Production Engineering Responsibilities
                  </h3>
                </div>
                <span className="rounded border border-[#34434D] bg-[#101820] px-2.5 py-1 font-mono-tech text-[11px] text-[#B7C0C8]">
                  CORE OPERATIONS
                </span>
              </div>

              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {REGULAR_RESPONSIBILITIES.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#B7C0C8]">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#19C6B4]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex items-start gap-3 rounded-lg border border-[#D6B779]/35 bg-[#101820]/70 p-4">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#D6B779]" aria-hidden="true" />
                <p className="text-xs leading-relaxed text-[#B7C0C8] sm:text-sm">
                  <strong className="font-semibold text-[#D6B779]">Scope Distinction:</strong> The
                  six initiatives documented below were additional engineering contributions built
                  alongside these ongoing production responsibilities—not six separate jobs and not
                  replacements for regular operational duties.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
