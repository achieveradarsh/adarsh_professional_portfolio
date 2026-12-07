import { TECH_ECOSYSTEM } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function TechnologyEcosystem() {
  return (
    <section
      id="ecosystem"
      className="border-b border-[#34434D]/80 bg-[#17232C]/45 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <p className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#19C6B4]">
              06 // TECHNOLOGY ECOSYSTEM
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#F4F0E8] sm:text-3xl">
              Production &amp; Automation Stack
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#B7C0C8]">
              Grouped by engineering purpose and limited strictly to tools and protocols directly
              applied in enterprise operations and automation initiatives.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {TECH_ECOSYSTEM.map((group) => (
              <div
                key={group.title}
                className="rounded-xl border border-[#34434D] bg-[#1B2933] p-6"
              >
                <h3 className="font-display text-lg font-semibold text-[#F4F0E8]">{group.title}</h3>
                <p className="mt-1 text-xs text-[#81909B]">{group.subtitle}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded border border-[#34434D] bg-[#101820] px-2.5 py-1 font-mono-tech text-xs text-[#B7C0C8] transition-colors hover:border-[#19C6B4]/60 hover:text-[#19C6B4]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
