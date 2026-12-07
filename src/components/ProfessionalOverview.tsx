import { OVERVIEW_PARAGRAPHS } from '../data/portfolioData';
import { Reveal } from './Reveal';

const LENSES = [
  {
    code: '01',
    title: 'Production Operations',
    detail:
      'Hands-on triage, batch job monitoring, escalation discipline, and continuity support inside live enterprise workflows.',
  },
  {
    code: '02',
    title: 'Systems Investigation',
    detail:
      'Analyzing observable interfaces, data formats, and schedule semantics to solve problems cleanly within security boundaries.',
  },
  {
    code: '03',
    title: 'Operational Intelligence',
    detail:
      'Turning repetitive manual checks into deterministic Python automation and clear Microsoft Teams operational signals.',
  },
];

export function ProfessionalOverview() {
  return (
    <section id="overview" className="border-b border-[#34434D]/80 bg-[#17232C]/45 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#19C6B4]">
                02 // PROFESSIONAL OVERVIEW
              </p>
              <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#F4F0E8] sm:text-3xl">
                Beyond building products, I engineer systems that operate, scale and solve
                real-world enterprise problems.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#81909B]">
                Portfolio 02 is dedicated exclusively to enterprise engineering context, production
                reliability work, and technical ownership inside governed environments.
              </p>
            </div>

            <div className="space-y-4 text-base leading-relaxed text-[#B7C0C8] lg:col-span-7">
              {OVERVIEW_PARAGRAPHS.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {LENSES.map((lens) => (
              <div
                key={lens.code}
                className="rounded-lg border border-[#34434D] bg-[#1B2933] p-5 transition-colors duration-200 hover:border-[#19C6B4]/60"
              >
                <span className="font-mono-tech text-xs font-semibold text-[#D6B779]">
                  {lens.code}
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold text-[#F4F0E8]">
                  {lens.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#B7C0C8]">{lens.detail}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
