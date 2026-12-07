import { Activity, Compass, Cpu, GitBranch, Layers, ShieldCheck } from 'lucide-react';
import { CAPABILITIES } from '../data/portfolioData';
import type { Capability } from '../types/portfolio';
import { Reveal } from './Reveal';

function renderCapabilityIcon(iconKey: Capability['iconKey']) {
  const iconClass = 'h-5 w-5 text-[#19C6B4]';
  switch (iconKey) {
    case 'layers':
      return <Layers className={iconClass} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={iconClass} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={iconClass} aria-hidden="true" />;
    case 'compass':
      return <Compass className={iconClass} aria-hidden="true" />;
    case 'git-branch':
      return <GitBranch className={iconClass} aria-hidden="true" />;
    case 'activity':
      return <Activity className={iconClass} aria-hidden="true" />;
  }
}

export function EngineeringCapabilities() {
  return (
    <section id="capabilities" className="border-b border-[#34434D]/80 bg-[#101820] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <p className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#19C6B4]">
              05 // ENGINEERING CAPABILITIES
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#F4F0E8] sm:text-3xl">
              Engineering Beyond Execution
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#B7C0C8]">
              “Strong engineering is not only about writing code. It is about understanding systems,
              identifying meaningful problems, making sound technical decisions and building
              capabilities that improve how teams operate.”
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map((capability) => (
              <div
                key={capability.number}
                className="rounded-xl border border-[#34434D] bg-[#17232C] p-6 transition-colors duration-200 hover:border-[#19C6B4]/65"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-sm font-semibold text-[#D6B779]">
                    {capability.number}
                  </span>
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#34434D] bg-[#101820]">
                    {renderCapabilityIcon(capability.iconKey)}
                  </div>
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-[#F4F0E8]">
                  {capability.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#B7C0C8]">
                  {capability.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
