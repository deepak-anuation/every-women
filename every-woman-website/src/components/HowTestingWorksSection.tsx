import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface HowTestingWorksSectionProps {
  onGetInvolvedClick: () => void;
}

const TESTING_STEPS = [
  {
    id: 'step-1',
    number: '01',
    title: '1. Sign up',
    description: 'Women register with a local partner or walk in on the day.',
   
    accentColor: '#3C81A7',
  },
  {
    id: 'step-2',
    number: '02',
    title: '2. Simple test',
    description: 'A small sample, collected by trained staff.',
   
    accentColor: '#347396',
  },
  {
    id: 'step-3',
    number: '03',
    title: '3. Clear answers',
    description: 'Results in minutes, explained in plain language.',
   
    accentColor: '#4E94BA',
  },
  {
    id: 'step-4',
    number: '04',
    title: '4. Next steps',
    description:
      'Referral to care and follow-up when something needs attention.',
    
    accentColor: '#2D6686',
  },
];

function FourPetalMark({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="w-7 h-7">
      <circle cx="16" cy="7.5" r="4" fill={color} />
      <circle cx="24.5" cy="16" r="4" fill={color} opacity="0.78" />
      <circle cx="16" cy="24.5" r="4" fill={color} opacity="0.56" />
      <circle cx="7.5" cy="16" r="4" fill="#77B9DC" />
    </svg>
  );
}

export default function HowTestingWorksSection({
  onGetInvolvedClick,
}: HowTestingWorksSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollStep, setScrollStep] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => setReducedMotion(mq.matches);
    syncMotion();
    mq.addEventListener('change', syncMotion);

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const scrollableDistance = section.offsetHeight - window.innerHeight;
      if (scrollableDistance <= 0) {
        setScrollStep(0);
        return;
      }

      const progress = Math.max(
        0,
        Math.min(1, -rect.top / scrollableDistance),
      );
      setScrollStep(progress * (TESTING_STEPS.length - 1));
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      mq.removeEventListener('change', syncMotion);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, []);

  const activeIndex = Math.round(scrollStep);

  const jumpToStep = (targetIdx: number) => {
    const section = sectionRef.current;
    if (!section) return;

    const scrollableDistance = section.offsetHeight - window.innerHeight;
    if (scrollableDistance <= 0) return;

    const sectionTop = section.getBoundingClientRect().top + window.scrollY;
    const ratio = targetIdx / (TESTING_STEPS.length - 1);
    window.scrollTo({
      top: sectionTop + ratio * scrollableDistance,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <section
      ref={sectionRef}
      id="how-testing-works"
      aria-labelledby="how-testing-works-heading"
      className={`relative w-full bg-white border-b border-[#DCE6EE] ${
        reducedMotion
          ? 'py-16 sm:py-24'
          : 'py-16 sm:py-24 lg:py-0 lg:h-[270vh]'
      }`}
    >
      <div
        className={
          reducedMotion
            ? 'mx-auto max-w-6xl px-4 sm:px-8'
            : 'lg:sticky lg:top-20 lg:min-h-[calc(100vh-80px)] lg:flex lg:items-center mx-auto max-w-6xl px-4 sm:px-8'
        }
      >
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#3C81A7]">
              Step-by-step care
            </p>
            <h2
              id="how-testing-works-heading"
              className="mt-2 font-sans text-3xl sm:text-4xl lg:text-[46px] font-bold leading-[1.08] tracking-tight text-[#476577] text-balance"
            >
              How a testing day works
            </h2>
          

            {/* Step Pill Indicators */}
            {!reducedMotion && (
              <div className="hidden lg:flex mt-7 items-center gap-2">
                {TESTING_STEPS.map((step, idx) => {
                  const isActive = activeIndex === idx;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => jumpToStep(idx)}
                      aria-label={`View ${step.title}`}
                      className={`min-h-[36px] px-3.5 rounded-full text-xs font-bold tabular-nums transition-all duration-150 cursor-pointer ${
                        isActive
                          ? 'bg-[#3C81A7] text-white shadow-xs'
                          : 'bg-[#EBF3F8] text-[#445A68] hover:bg-[#DCEAF3]'
                      }`}
                    >
                      {step.number}
                    </button>
                  );
                })}
              </div>
            )}

           
          </div>

          {/* Right Column: Vertical Scroll Carousel Stage on Desktop, Stacked List on Mobile */}
          <div className="lg:col-span-7">
            <div
              className={
                reducedMotion
                  ? 'grid grid-cols-1 gap-5'
                  : 'lg:hidden grid grid-cols-1 gap-5'
              }
            >
              {TESTING_STEPS.map((step) => (
                <article
                  key={step.id}
                  className="relative overflow-hidden rounded-2xl bg-[#F8FBFD] border border-[#DCE6EE] p-6 sm:p-8 shadow-[0_14px_36px_-16px_rgba(15,39,54,0.12)]"
                >
                  <div className="flex items-center justify-between gap-4">
                    <FourPetalMark color={step.accentColor} />
                    <span className="font-sans text-xs font-bold tracking-wider text-[#627887] tabular-nums">
                      STEP {step.number}
                    </span>
                  </div>

                  <h3 className="mt-5 font-sans text-2xl font-bold tracking-tight text-[#3C81A7]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-base leading-relaxed text-[#132633]">
                    {step.description}
                  </p>
                

                  <div
                    aria-hidden="true"
                    style={{ backgroundColor: step.accentColor }}
                    className="absolute inset-x-0 bottom-0 h-1.5"
                  />
                </article>
              ))}
            </div>

            {!reducedMotion && (
              <div className="hidden lg:block relative h-[360px] w-full overflow-hidden rounded-2xl">
                {TESTING_STEPS.map((step, idx) => {
                  const delta = idx - scrollStep;

                  let translateY = 0;
                  let scale = 1;
                  let opacity = 1;

                  if (delta > 0) {
                    translateY = delta * 390;
                    opacity = Math.max(0, 1 - Math.max(0, delta - 0.15) * 0.85);
                  } else if (delta < 0) {
                    translateY = delta * 26;
                    scale = Math.max(0.9, 1 + delta * 0.04);
                    opacity = Math.max(0, 1 + delta * 1.15);
                  }

                  const zIndex =
                    delta >= 0 ? 30 + (TESTING_STEPS.length - idx) : 20 - idx;

                  return (
                    <article
                      key={step.id}
                      style={{
                        transform: `translate3d(0, ${translateY}px, 0) scale(${scale})`,
                        opacity,
                        zIndex,
                      }}
                      className="absolute inset-x-0 top-3 h-[332px] overflow-hidden rounded-2xl bg-[#F8FBFD] border border-[#DCE6EE] p-10 shadow-[0_20px_48px_-18px_rgba(15,39,54,0.14)] flex flex-col justify-between will-change-transform"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-4">
                          <FourPetalMark color={step.accentColor} />
                          <span className="font-sans text-xs font-bold tracking-wider text-[#627887] tabular-nums">
                            STEP {step.number} OF 04
                          </span>
                        </div>

                        <h3 className="mt-6 font-sans text-[30px] font-bold tracking-tight text-[#3C81A7]">
                          {step.title}
                        </h3>

                        <p className="mt-3 text-lg leading-relaxed text-[#132633] max-w-xl">
                          {step.description}
                        </p>
                      </div>

                     

                      <div
                        aria-hidden="true"
                        style={{ backgroundColor: step.accentColor }}
                        className="absolute inset-x-0 bottom-0 h-1.5"
                      />
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
