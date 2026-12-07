import { ArrowRight } from 'lucide-react';
import type { CaseStudy } from '../types/portfolio';

interface CaseStudyCardProps {
  study: CaseStudy;
  onSelect: (study: CaseStudy) => void;
}

export function CaseStudyCard({ study, onSelect }: CaseStudyCardProps) {
  return (
    <article className="group flex flex-col justify-between rounded-xl border border-[#34434D] bg-[#1B2933] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#19C6B4]/70">
      <div>
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono-tech text-xs font-semibold tracking-[0.12em] text-[#D6B779]">
            INITIATIVE {study.number}
          </span>
          <span className="rounded border border-[#34434D] bg-[#101820]/80 px-2.5 py-0.5 font-mono-tech text-[11px] text-[#81909B]">
            CASE STUDY
          </span>
        </div>

        <h3 className="mt-3 font-display text-xl font-bold leading-snug text-[#F4F0E8] transition-colors group-hover:text-[#19C6B4]">
          {study.title}
        </h3>

        <p className="mt-1.5 font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[#19C6B4]">
          {study.category}
        </p>

        <p className="mt-4 text-sm leading-relaxed text-[#B7C0C8]">{study.summary}</p>

        <div className="mt-4 rounded-lg border border-[#34434D]/70 bg-[#17232C]/80 p-3.5">
          <p className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#81909B]">
            KEY OUTCOME / SCOPE
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[#F4F0E8]">{study.outcomeAndScope[0]}</p>
        </div>
      </div>

      <div className="mt-5 border-t border-[#34434D]/70 pt-4">
        <div className="flex flex-wrap gap-1.5">
          {study.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded border border-[#34434D] bg-[#101820]/70 px-2 py-0.5 font-mono-tech text-[11px] text-[#B7C0C8]"
            >
              {tech}
            </span>
          ))}
          {study.technologies.length > 4 && (
            <span className="rounded border border-[#34434D] bg-[#101820]/70 px-2 py-0.5 font-mono-tech text-[11px] text-[#81909B]">
              +{study.technologies.length - 4} more
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => onSelect(study)}
          className="mt-5 inline-flex w-full items-center justify-between rounded-md border border-[#34434D] bg-[#17232C] px-4 py-2.5 text-sm font-medium text-[#F4F0E8] transition-colors duration-200 hover:border-[#D6B779] hover:text-[#D6B779]"
        >
          <span>View Engineering Details</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </button>
      </div>
    </article>
  );
}
