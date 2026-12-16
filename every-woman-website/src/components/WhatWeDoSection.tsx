import { useState, useEffect, useRef, PointerEvent } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { DropletMark } from './Navbar';

interface WhatWeDoSectionProps {
  onDonateClick: () => void;
  onGetInvolvedClick: () => void;
}

interface ProgramItem {
  id: string;
  number: string;
  title: string;
  description: string;
  linkLabel: string;
  highlights: string[];
  where: string;
  icon: 'testing' | 'education' | 'research' | 'global';
}

const PROGRAMS: ProgramItem[] = [
  {
    id: 'testing-days',
    number: '01',
    title: 'Community testing days',
    description:
      'Free or low-cost testing events with clinics, churches and community centers, with results explained on the spot.',
    linkLabel: 'Go To Testing Days',
    where: 'Neighborhood centers, faith spaces, and mobile health clinics',
    highlights: [
      'Minimally invasive single-sample screening in under 15 minutes',
      'Private, plain-language result review with trained care navigators',
      'Direct referral pathways when follow-up care is needed',
    ],
    icon: 'testing',
  },
  {
    id: 'education',
    number: '02',
    title: 'Education and awareness',
    description:
      'Plain-language workshops on hormones, blood sugar and early warning signs, so women know what to ask for.',
    linkLabel: 'Go To Education',
    where: 'Community workshops, local schools, and women-led circles',
    highlights: [
      'Jargon-free guides to baseline metabolic, iron, and hormone markers',
      'Practical checklists women can bring to any primary care visit',
      'Culturally grounded sessions led by local community health workers',
    ],
    icon: 'education',
  },
  {
    id: 'research',
    number: '03',
    title: 'Research partnerships',
    description:
      'Working with universities and clinicians to understand gaps in women’s health and close them.',
    linkLabel: 'Go To Research',
    where: 'University clinical labs and community health coalitions',
    highlights: [
      'Tracking diagnostic wait times across underserved ZIP codes',
      'Validating low-cost, point-of-care screening panels for field clinics',
      'Publishing open findings to improve clinical screening guidelines',
    ],
    icon: 'research',
  },
  {
    id: 'global',
    number: '04',
    title: 'Global programs',
    description:
      'Bringing early testing to communities abroad, starting with partners in Africa.',
    linkLabel: 'Go To Global Programs',
    where: 'Regional partner clinics and rural maternity posts in Africa',
    highlights: [
      'Cold-chain-free diagnostic kits built for single-visit clinics',
      'Ongoing supply chains paired with local nurse & midwife training',
      'Community-led follow-up care without long hospital travel',
    ],
    icon: 'global',
  },
];

function ProgramIcon({ type }: { type: ProgramItem['icon'] }) {
  switch (type) {
    case 'testing':
      return (
        <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className="w-7 h-7">
          <path
            d="M20 4C20 4 10 15 10 22.5C10 28.02 14.48 32.5 20 32.5C25.52 32.5 30 28.02 30 22.5C30 15 20 4 20 4Z"
            fill="#3C81A7"
          />
          <path
            d="M15.8 22.2C15.8 24.8 17.4 26.8 19.5 27.6"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.85"
          />
        </svg>
      );
    case 'education':
      return (
        <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className="w-7 h-7">
          <path
            d="M6 10C6 8.9 6.9 8 8 8H18.5V32H8C6.9 32 6 31.1 6 30V10Z"
            fill="#3C81A7"
          />
          <path
            d="M21.5 8H32C33.1 8 34 8.9 34 10V30C34 31.1 33.1 32 32 32H21.5V8Z"
            fill="#3C81A7"
            opacity="0.85"
          />
          <path
            d="M10 15H15M10 20H15M25 15H30M25 20H30"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'research':
      return (
        <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className="w-7 h-7">
          <rect x="7" y="21" width="6" height="12" rx="3" fill="#3C81A7" />
          <rect x="17" y="14" width="6" height="19" rx="3" fill="#3C81A7" />
          <rect x="27" y="7" width="6" height="26" rx="3" fill="#3C81A7" />
        </svg>
      );
    case 'global':
      return (
        <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className="w-7 h-7">
          <circle cx="20" cy="20" r="14" fill="#3C81A7" />
          <ellipse
            cx="20"
            cy="20"
            rx="6.5"
            ry="14"
            stroke="#FFFFFF"
            strokeWidth="1.8"
          />
          <path
            d="M6.5 20H33.5M9 13H31M9 27H31"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

export default function WhatWeDoSection({
  onDonateClick,
  onGetInvolvedClick,
}: WhatWeDoSectionProps) {
  const [activeProgram, setActiveProgram] = useState<ProgramItem | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobileView, setIsMobileView] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const dragStartRef = useRef<{ x: number; moved: boolean } | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const sync = () => setIsMobileView(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const maxIndex = isMobileView ? PROGRAMS.length - 1 : PROGRAMS.length - 2;

  useEffect(() => {
    if (currentIndex > maxIndex) {
      setCurrentIndex(maxIndex);
    }
  }, [currentIndex, maxIndex]);

  useEffect(() => {
    if (!activeProgram) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProgram(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProgram]);

  const goToSlide = (targetIdx: number) => {
    const clamped = Math.max(0, Math.min(maxIndex, targetIdx));
    setCurrentIndex(clamped);
  };

  const handlePrev = () => goToSlide(currentIndex - 1);
  const handleNext = () => goToSlide(currentIndex + 1);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    dragStartRef.current = { x: e.clientX, moved: false };
    setIsDragging(true);
    setDragOffset(0);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    if (Math.abs(dx) > 6) {
      dragStartRef.current.moved = true;
    }
    if ((currentIndex === 0 && dx > 0) || (currentIndex >= maxIndex && dx < 0)) {
      setDragOffset(dx * 0.25);
    } else {
      setDragOffset(dx);
    }
  };

  const finishDrag = () => {
    if (!isDragging) return;
    const threshold = 48;
    if (dragOffset < -threshold && currentIndex < maxIndex) {
      goToSlide(currentIndex + 1);
    } else if (dragOffset > threshold && currentIndex > 0) {
      goToSlide(currentIndex - 1);
    }
    setIsDragging(false);
    setDragOffset(0);
    window.setTimeout(() => {
      dragStartRef.current = null;
    }, 120);
  };

  const stepExpression = isMobileView
    ? `calc(-${currentIndex} * (100% + 20px) + ${dragOffset}px)`
    : `calc(-${currentIndex} * ((100% + 20px) / 2) + ${dragOffset}px)`;

  return (
    <section
      id="what-we-do"
      aria-labelledby="what-we-do-heading"
      className="w-full bg-[#F4F8FB] py-16 sm:py-24 border-y border-[#DCE6EE]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#3C81A7]">Our programs</p>
            <h2
              id="what-we-do-heading"
              className="mt-2 font-editorial text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.1] tracking-tight text-[#476577]"
            >
              What we do
            </h2>
            <p className="mt-4 text-base sm:text-[17px] leading-relaxed text-[#445A68] max-w-md">
              Four programs bring early testing and clear answers to the women
              who need them most.
            </p>

            {/* Interactive Carousel Controls */}
            <div className="mt-8 flex items-center gap-4">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={currentIndex === 0}
                  aria-label="Previous program"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#CADAE6] bg-white text-[#132633] hover:border-[#3C81A7] hover:text-[#3C81A7] disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3C81A7]"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  disabled={currentIndex >= maxIndex}
                  aria-label="Next program"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#3C81A7] bg-[#3C81A7] text-white hover:bg-[#2D6686] disabled:bg-white disabled:border-[#CADAE6] disabled:text-[#132633] disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3C81A7] focus-visible:ring-offset-2"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div
                className="flex items-center gap-2 pl-2"
                role="tablist"
                aria-label="Select program slide"
              >
                {Array.from({ length: maxIndex + 1 }).map((_, idx) => {
                  const active = idx === currentIndex;
                  return (
                    <button
                      key={idx}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={`Slide ${idx + 1}`}
                      onClick={() => goToSlide(idx)}
                      className={`h-2.5 rounded-full transition-all duration-200 cursor-pointer ${
                        active
                          ? 'w-7 bg-[#3C81A7]'
                          : 'w-2.5 bg-[#C5D8E5] hover:bg-[#8FB8D0]'
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            <p className="mt-3 text-xs text-[#627887] tabular-nums">
              Showing {currentIndex + 1}–
              {Math.min(PROGRAMS.length, currentIndex + (isMobileView ? 1 : 2))} of{' '}
              {PROGRAMS.length} programs · Slide one by one
            </p>
          </div>

          {/* Right Column: Slidable 2-Box Carousel */}
          <div className="lg:col-span-7 min-w-0">
            <div
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={finishDrag}
              onPointerCancel={finishDrag}
              onPointerLeave={finishDrag}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight') handleNext();
                if (e.key === 'ArrowLeft') handlePrev();
              }}
              aria-label="Programs carousel"
              className="overflow-hidden touch-pan-y select-none cursor-grab active:cursor-grabbing focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3C81A7] rounded-2xl"
            >
              <div
                style={{
                  transform: `translate3d(${stepExpression}, 0, 0)`,
                }}
                className={`flex gap-5 ${
                  isDragging
                    ? 'transition-none'
                    : 'transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]'
                }`}
              >
                {PROGRAMS.map((program) => (
                  <article
                    key={program.id}
                    className="shrink-0 w-full sm:w-[calc((100%-20px)/2)] rounded-2xl bg-white border border-[#DCE6EE] p-6 sm:p-7 shadow-[0_12px_32px_-16px_rgba(15,39,54,0.12)] hover:border-[#3C81A7]/50 transition-colors flex flex-col justify-between min-h-[290px] sm:min-h-[320px]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EBF3F8]">
                          <ProgramIcon type={program.icon} />
                        </div>
                        <span className="font-editorial text-sm font-semibold text-[#3C81A7]/80 tabular-nums">
                          {program.number}
                        </span>
                      </div>

                      <h3 className="mt-5 font-editorial text-xl sm:text-[22px] font-semibold leading-snug text-[#132633]">
                        {program.title}
                      </h3>

                      <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#445A68]">
                        {program.description}
                      </p>
                    </div>

                    {/* <div className="mt-6 pt-4 border-t border-[#EBF3F8]">
                      <button
                        type="button"
                        onClick={() => {
                          if (dragStartRef.current?.moved) return;
                          setActiveProgram(program);
                        }}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3C81A7] hover:text-[#2D6686] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3C81A7] rounded-sm"
                      >
                        <span>{program.linkLabel}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div> */}
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Program Detail Dialog */}
      {activeProgram && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="program-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F2736]/60 backdrop-blur-xs p-4"
          onClick={() => setActiveProgram(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-2xl bg-white text-[#132633] p-6 sm:p-8 shadow-2xl border border-[#DCE6EE] max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveProgram(null)}
              aria-label="Close program details"
              className="absolute right-4 top-4 inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-[#627887] hover:bg-[#F4F8FB] hover:text-[#132633] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-xs font-semibold text-[#3C81A7]">
              <DropletMark className="w-3.5 h-4 shrink-0" />
              <span>Every Woman Tested</span>
            </div>

            <div className="mt-4 flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EBF3F8]">
                <ProgramIcon type={activeProgram.icon} />
              </div>
              <h3
                id="program-modal-title"
                className="font-editorial text-2xl font-semibold text-[#132633]"
              >
                {activeProgram.title}
              </h3>
            </div>

            <p className="mt-4 text-[15px] leading-relaxed text-[#445A68]">
              {activeProgram.description}
            </p>

            <div className="mt-4 text-xs font-semibold text-[#627887]">
              Where we operate: {activeProgram.where}
            </div>

            <ul className="mt-5 space-y-2.5 border-t border-[#EBF3F8] pt-5">
              {activeProgram.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[#445A68]"
                >
                  <ArrowRight className="w-4 h-4 text-[#3C81A7] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => {
                  setActiveProgram(null);
                  onGetInvolvedClick();
                }}
                className="flex-1 min-h-[44px] rounded-full border border-[#3C81A7]/35 px-5 py-2.5 text-sm font-semibold text-[#23546F] hover:bg-[#F4F8FB] transition-colors cursor-pointer"
              >
                Partner or volunteer
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveProgram(null);
                  onDonateClick();
                }}
                className="flex-1 min-h-[44px] rounded-full bg-[#3C81A7] hover:bg-[#2D6686] px-5 py-2.5 text-sm font-semibold text-white transition-colors cursor-pointer"
              >
                Fund this program
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
