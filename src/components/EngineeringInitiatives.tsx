import { useRef, useState } from 'react';
import { CASE_STUDIES } from '../data/portfolioData';
import type { CaseStudy } from '../types/portfolio';
import { CaseStudyCard } from './CaseStudyCard';
import { CaseStudyModal } from './CaseStudyModal';
import { Reveal } from './Reveal';

interface EngineeringInitiativesProps {
  onModalOpenChange?: (isOpen: boolean) => void;
}

export function EngineeringInitiatives({ onModalOpenChange }: EngineeringInitiativesProps) {
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);
  const triggerElementRef = useRef<HTMLElement | null>(null);

  const handleSelectStudy = (study: CaseStudy) => {
    triggerElementRef.current = document.activeElement as HTMLElement | null;
    setSelectedStudy(study);
    onModalOpenChange?.(true);
  };

  const handleClose = () => {
    setSelectedStudy(null);
    onModalOpenChange?.(false);
  };

  const handleNavigate = (direction: 'prev' | 'next') => {
    if (!selectedStudy) return;
    const currentIndex = CASE_STUDIES.findIndex((s) => s.id === selectedStudy.id);
    if (currentIndex === -1) return;
    const nextIndex =
      direction === 'next'
        ? (currentIndex + 1) % CASE_STUDIES.length
        : (currentIndex - 1 + CASE_STUDIES.length) % CASE_STUDIES.length;
    setSelectedStudy(CASE_STUDIES[nextIndex]);
  };

  const currentIndex = selectedStudy
    ? CASE_STUDIES.findIndex((s) => s.id === selectedStudy.id)
    : -1;
  const prevStudy =
    currentIndex >= 0
      ? CASE_STUDIES[(currentIndex - 1 + CASE_STUDIES.length) % CASE_STUDIES.length]
      : undefined;
  const nextStudy =
    currentIndex >= 0 ? CASE_STUDIES[(currentIndex + 1) % CASE_STUDIES.length] : undefined;

  return (
    <section
      id="initiatives"
      className="border-b border-[#34434D]/80 bg-[#17232C]/40 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-3xl">
              <p className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#19C6B4]">
                04 // ENGINEERING INITIATIVES
              </p>
              <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#F4F0E8] sm:text-3xl">
                Six Sanitized Enterprise Case Studies
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#B7C0C8]">
                Additional automation, observability, and integration initiatives built to resolve
                recurring operational friction. Click any case study to inspect investigation steps,
                sanitized architecture flow, technical decisions, and qualified scope.
              </p>
            </div>
            <span className="shrink-0 rounded border border-[#D6B779]/35 bg-[#101820] px-3 py-1.5 font-mono-tech text-xs text-[#D6B779]">
              06 CASE STUDIES · SANITIZED
            </span>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CASE_STUDIES.map((study) => (
              <CaseStudyCard key={study.id} study={study} onSelect={handleSelectStudy} />
            ))}
          </div>
        </Reveal>
      </div>

      <CaseStudyModal
        study={selectedStudy}
        prevStudyTitle={prevStudy?.title}
        nextStudyTitle={nextStudy?.title}
        triggerElement={triggerElementRef.current}
        onClose={handleClose}
        onNavigate={handleNavigate}
      />
    </section>
  );
}
