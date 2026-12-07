import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, ChevronRight, ShieldAlert, X } from 'lucide-react';
import type { CaseStudy } from '../types/portfolio';

interface CaseStudyModalProps {
  study: CaseStudy | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

export function CaseStudyModal({ study, onClose, onNavigate }: CaseStudyModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!study) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        onNavigate('prev');
      } else if (event.key === 'ArrowRight') {
        onNavigate('next');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [study, onClose, onNavigate]);

  if (!study) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#090E13]/80 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-[#34434D] bg-[#101820] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#34434D] bg-[#17232C] px-5 py-4 sm:px-7 sm:py-5">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#D6B779]">
                INITIATIVE {study.number}
              </span>
              <span className="text-[#34434D]" aria-hidden="true">
                /
              </span>
              <span className="font-mono-tech text-xs uppercase tracking-[0.08em] text-[#19C6B4]">
                {study.category}
              </span>
            </div>
            <h3
              id="case-study-modal-title"
              className="mt-1.5 font-display text-xl font-bold text-[#F4F0E8] sm:text-2xl"
            >
              {study.title}
            </h3>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study details"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#34434D] bg-[#101820] text-[#B7C0C8] transition-colors hover:border-[#19C6B4] hover:text-[#F4F0E8]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 space-y-7 overflow-y-auto px-5 py-6 sm:px-7">
          {/* 1 & 2: Problem & Challenge */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-[#34434D] bg-[#17232C]/70 p-4">
              <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#D6B779]">
                01 · Problem Statement
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#B7C0C8]">
                {study.problemStatement}
              </p>
            </div>
            <div className="rounded-lg border border-[#34434D] bg-[#17232C]/70 p-4">
              <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#19C6B4]">
                02 · Operational Challenge
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#B7C0C8]">
                {study.operationalChallenge}
              </p>
            </div>
          </div>

          {/* 3: Engineering Investigation */}
          <div>
            <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#D6B779]">
              03 · Engineering Investigation
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[#B7C0C8]">
              {study.engineeringInvestigation}
            </p>
          </div>

          {/* 4: Architecture Diagram & Implementation */}
          <div>
            <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#19C6B4]">
              04 · Architecture &amp; Pipeline Flow
            </h4>
            <div className="mt-3 grid gap-3 sm:grid-cols-4">
              {study.architectureStages.map((node, index) => (
                <div key={node.stage} className="relative flex flex-col">
                  <div className="flex-1 rounded-lg border border-[#34434D] bg-[#1B2933] p-3.5">
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#D6B779]">
                      {node.stage}
                    </span>
                    <p className="mt-1 font-display text-sm font-semibold text-[#F4F0E8]">
                      {node.label}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#B7C0C8]">{node.detail}</p>
                  </div>
                  {index < study.architectureStages.length - 1 && (
                    <ChevronRight
                      className="mx-auto my-1 hidden h-4 w-4 text-[#19C6B4] sm:absolute sm:-right-2.5 sm:top-1/2 sm:block sm:-translate-y-1/2"
                      aria-hidden="true"
                    />
                  )}
                </div>
              ))}
            </div>

            <ul className="mt-4 space-y-2 border-l-2 border-[#34434D] pl-4">
              {study.engineeringApproach.map((step) => (
                <li key={step} className="text-sm leading-relaxed text-[#B7C0C8]">
                  {step}
                </li>
              ))}
            </ul>
          </div>

          {/* 5 & 6: Technical Decisions & Stack */}
          <div className="grid gap-5 sm:grid-cols-12">
            <div className="sm:col-span-7">
              <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#D6B779]">
                05 · Technical Decisions
              </h4>
              <ul className="mt-2.5 space-y-2">
                {study.technicalDecisions.map((decision) => (
                  <li
                    key={decision}
                    className="flex items-start gap-2 text-sm leading-relaxed text-[#B7C0C8]"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#19C6B4]" />
                    <span>{decision}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sm:col-span-5">
              <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#19C6B4]">
                06 · Technology Stack
              </h4>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {study.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-[#34434D] bg-[#17232C] px-2.5 py-1 font-mono-tech text-xs text-[#F4F0E8]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* 7 & 8: Outcome/Limitations & Engineering Lessons */}
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-lg border border-[#34434D] bg-[#17232C]/65 p-4">
              <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#D6B779]">
                07 · Outcome, Scope &amp; Limitations
              </h4>
              <ul className="mt-2.5 space-y-2">
                {study.outcomeAndScope.map((item) => (
                  <li key={item} className="text-sm leading-relaxed text-[#F4F0E8]">
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex items-start gap-2 rounded border border-[#D6B779]/30 bg-[#101820]/80 p-2.5">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#D6B779]" aria-hidden="true" />
                <p className="text-xs leading-relaxed text-[#B7C0C8]">{study.qualifierNote}</p>
              </div>
            </div>

            <div className="rounded-lg border border-[#34434D] bg-[#17232C]/65 p-4">
              <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#19C6B4]">
                08 · Engineering Lessons
              </h4>
              <ul className="mt-2.5 space-y-2.5">
                {study.lessonsLearned.map((lesson) => (
                  <li
                    key={lesson}
                    className="flex items-start gap-2 text-sm leading-relaxed text-[#B7C0C8]"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D6B779]" />
                    <span>{lesson}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Footer navigation */}
        <div className="flex items-center justify-between border-t border-[#34434D] bg-[#17232C] px-5 py-3.5 sm:px-7">
          <button
            type="button"
            onClick={() => onNavigate('prev')}
            className="inline-flex items-center gap-2 rounded border border-[#34434D] bg-[#101820] px-3.5 py-2 font-mono-tech text-xs text-[#B7C0C8] transition-colors hover:border-[#19C6B4] hover:text-[#F4F0E8]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Previous
          </button>

          <span className="font-mono-tech text-xs text-[#81909B]">{study.number} / 06</span>

          <button
            type="button"
            onClick={() => onNavigate('next')}
            className="inline-flex items-center gap-2 rounded border border-[#34434D] bg-[#101820] px-3.5 py-2 font-mono-tech text-xs text-[#B7C0C8] transition-colors hover:border-[#19C6B4] hover:text-[#F4F0E8]"
          >
            Next
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
