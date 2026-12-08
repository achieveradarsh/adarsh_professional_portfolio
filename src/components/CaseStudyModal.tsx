import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, ArrowRight, ChevronRight, ShieldAlert, X } from 'lucide-react';
import type { CaseStudy } from '../types/portfolio';

interface CaseStudyModalProps {
  study: CaseStudy | null;
  prevStudyTitle?: string;
  nextStudyTitle?: string;
  triggerElement?: HTMLElement | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'textarea:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

export function CaseStudyModal({
  study,
  prevStudyTitle,
  nextStudyTitle,
  triggerElement,
  onClose,
  onNavigate,
}: CaseStudyModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const wasOpenRef = useRef(false);

  // Capture trigger element on open and restore focus on close
  useEffect(() => {
    if (study && !wasOpenRef.current) {
      previousFocusRef.current =
        triggerElement ?? (document.activeElement as HTMLElement | null);
      wasOpenRef.current = true;
      closeButtonRef.current?.focus();
    } else if (!study && wasOpenRef.current) {
      wasOpenRef.current = false;
      const target = previousFocusRef.current ?? triggerElement;
      previousFocusRef.current = null;
      if (target && typeof target.focus === 'function') {
        requestAnimationFrame(() => target.focus());
      }
    }
  }, [study, triggerElement]);

  // Body scroll lock, Escape/Arrow shortcuts, and complete Tab/Shift+Tab focus trap
  useEffect(() => {
    if (!study) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'ArrowLeft') {
        onNavigate('prev');
        return;
      }

      if (event.key === 'ArrowRight') {
        onNavigate('next');
        return;
      }

      if (event.key === 'Tab') {
        const container = dialogRef.current;
        if (!container) return;

        const focusableElements = Array.from(
          container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.getClientRects().length > 0 || el === document.activeElement);

        if (focusableElements.length === 0) {
          event.preventDefault();
          container.focus();
          return;
        }

        const firstEl = focusableElements[0];
        const lastEl = focusableElements[focusableElements.length - 1];
        const activeEl = document.activeElement as HTMLElement | null;

        if (!activeEl || !container.contains(activeEl)) {
          event.preventDefault();
          (event.shiftKey ? lastEl : firstEl).focus();
          return;
        }

        if (event.shiftKey && activeEl === firstEl) {
          event.preventDefault();
          lastEl.focus();
        } else if (!event.shiftKey && activeEl === lastEl) {
          event.preventDefault();
          firstEl.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [study, onClose, onNavigate]);

  if (!study) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#090E13]/80 p-3 backdrop-blur-sm sm:p-6"
      role="presentation"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-modal-title"
        aria-describedby="case-study-modal-summary"
        tabIndex={-1}
        className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-[#34434D] bg-[#101820] shadow-2xl focus:outline-none"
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
            <p id="case-study-modal-summary" className="sr-only">
              Detailed engineering case study for initiative {study.number}: {study.title}. Use Tab
              to navigate controls, Left or Right arrow keys to switch case studies, or Escape to
              close.
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study details dialog"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#34434D] bg-[#101820] text-[#B7C0C8] transition-colors hover:border-[#19C6B4] hover:text-[#F4F0E8]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable body */}
        <div
          tabIndex={0}
          aria-label="Case study details content"
          className="flex-1 space-y-7 overflow-y-auto px-5 py-6 focus:outline-none sm:px-7"
        >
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
        <nav
          aria-label="Case study pagination"
          className="flex items-center justify-between border-t border-[#34434D] bg-[#17232C] px-5 py-3.5 sm:px-7"
        >
          <button
            type="button"
            onClick={() => onNavigate('prev')}
            aria-label={
              prevStudyTitle ? `Previous case study: ${prevStudyTitle}` : 'Previous case study'
            }
            className="inline-flex items-center gap-2 rounded border border-[#34434D] bg-[#101820] px-3.5 py-2 font-mono-tech text-xs text-[#B7C0C8] transition-colors hover:border-[#19C6B4] hover:text-[#F4F0E8]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Previous
          </button>

          <span className="font-mono-tech text-xs text-[#81909B]" aria-live="polite">
            {study.number} / 06
          </span>

          <button
            type="button"
            onClick={() => onNavigate('next')}
            aria-label={nextStudyTitle ? `Next case study: ${nextStudyTitle}` : 'Next case study'}
            className="inline-flex items-center gap-2 rounded border border-[#34434D] bg-[#101820] px-3.5 py-2 font-mono-tech text-xs text-[#B7C0C8] transition-colors hover:border-[#19C6B4] hover:text-[#F4F0E8]"
          >
            Next
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </nav>
      </div>
    </div>,
    document.body
  );
}
