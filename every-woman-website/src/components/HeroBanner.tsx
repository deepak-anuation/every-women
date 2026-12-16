import { useState } from 'react';
import Navbar, { DropletMark } from './Navbar';

interface HeroBannerProps {
  onDonateClick: () => void;
  onGetInvolvedClick: () => void;
}

const HERO_PILLARS = [
  {
    title: 'Early',
    description: 'Test before symptoms, not after',
  },
  {
    title: 'Simple',
    description: 'A small sample, answers in minutes',
  },
  {
    title: 'For all',
    description: 'US communities and Africa first',
  },
];

function SculptedSweepingW() {
  return (
    <svg
      viewBox="0 0 840 720"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none select-none w-full h-full drop-shadow-[0_14px_36px_rgba(15,39,54,0.12)]"
      preserveAspectRatio="xMaxYMid meet"
    >
      <defs>
        <linearGradient
          id="modernWRibbonGrad"
          x1="80"
          y1="140"
          x2="780"
          y2="600"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
          <stop offset="48%" stopColor="#8EC5E3" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#3C81A7" stopOpacity="0.58" />
        </linearGradient>
        <linearGradient
          id="modernWSpecGrad"
          x1="120"
          y1="180"
          x2="760"
          y2="560"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#D6ECF7" stopOpacity="0.35" />
        </linearGradient>
      </defs>

      {/* Soft modern outer echo contour */}
      <path
        d="M 102 226
           C 138 394, 174 584, 248 594
           C 324 604, 356 418, 398 282
           C 430 416, 472 594, 548 594
           C 626 594, 672 374, 718 196
           C 748 86, 688 64, 654 134
           C 628 188, 694 248, 804 214"
        stroke="url(#modernWSpecGrad)"
        strokeWidth="76"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.24"
      />

      {/* Main architectural glass-ribbon "w" */}
      <g opacity="0.62">
        <path
          d="M 96 218
             C 134 388, 172 580, 246 590
             C 320 600, 354 416, 398 278
             C 432 414, 474 590, 548 590
             C 624 590, 670 370, 716 194
             C 746 84, 686 62, 654 132
             C 628 186, 694 246, 802 212"
          stroke="url(#modernWRibbonGrad)"
          strokeWidth="42"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Crisp modern specular edge highlight */}
      <path
        d="M 90 212
           C 128 382, 168 574, 244 584
           C 316 594, 350 410, 396 272
           C 430 408, 472 584, 546 584
           C 622 584, 668 364, 714 188
           C 744 80, 684 58, 652 128
           C 626 182, 692 242, 800 208"
        stroke="url(#modernWSpecGrad)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.7"
      />
    </svg>
  );
}

export default function HeroBanner({
  onDonateClick,
  onGetInvolvedClick,
}: HeroBannerProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section className="relative w-full bg-white">
      {/* Floating Frosted Navbar */}
      <Navbar
        onDonateClick={onDonateClick}
        onGetInvolvedClick={onGetInvolvedClick}
      />

      {/* Full-Bleed Crisp White & Cerulean Hero Canvas */}
      <div className="relative min-h-[650px] sm:min-h-[700px] lg:min-h-[770px] w-full overflow-hidden bg-white">
        {/* Full-Background Artwork Layer — White & #3C81A7 three women illustration */}
        {!imgFailed ? (
          <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
            {/* Mobile & Tablet framing */}
            <img
              src="/src/assets/images/hero_banner_cerulean_1797412641315.jpg"
              alt="Three women standing together beneath a rising blue and white sun symbolizing early health testing"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="lg:hidden absolute inset-0 w-full h-full object-cover object-[78%_28%]"
            />
            {/* Desktop framing */}
            <img
              src="/src/assets/images/hero_banner_cerulean_1797412641315.jpg"
              alt="Three women standing together beneath a rising blue and white sun symbolizing early health testing"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="hidden lg:block absolute inset-0 w-full h-full object-cover object-[right_32%]"
            />
          </div>
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-white via-[#EBF3F8] to-[#3C81A7]/25"
          />
        )}

        {/* Crisp White Gradient Scrim on Left for clean WCAG AAA legibility while keeping right illustration bright */}
        <div
          aria-hidden="true"
          className="lg:hidden absolute inset-0 bg-gradient-to-b from-white/95 via-white/80 via-45% to-white/15"
        />
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-0 bg-[linear-gradient(90deg,#FFFFFF_0%,rgba(255,255,255,0.92)_30%,rgba(255,255,255,0.28)_44%,rgba(255,255,255,0)_54%)]"
        />

        {/* Giant Calligraphic "w" in translucent #3C81A7 */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute right-[-4%] sm:right-[-2%] lg:right-[-1%] bottom-[-2%] top-[8%] sm:top-[6%] w-[88vw] sm:w-[68vw] lg:w-[54vw] xl:w-[50vw] max-w-[780px] z-10"
        >
          <SculptedSweepingW />
        </div>

        {/* Hero Foreground Content */}
        <div className="relative z-20 mx-auto max-w px-4 sm:px-8 pt-28 pb-28 sm:pt-32 sm:pb-36 lg:pt-36 lg:pb-44">
          <div className="max-w-xl xl:max-w-2xl">
            <h1 className="font-editorial text-[clamp(2.25rem,4.5vw,3.9rem)] font-bold leading-[1.08] tracking-[-0.02em] text-[#476577] text-balance">
              No woman should be told she&apos;s normal when she isn&apos;t.
            </h1>

            <p className="mt-5 sm:mt-6 max-w-lg text-base sm:text-lg leading-relaxed text-[#445A68]">
              Every Woman Tested brings simple, early health testing to women and
              communities who are too often overlooked, so problems are found
              before they have a name.
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="mt-8 sm:mt-9 flex flex-wrap items-center gap-3.5 sm:gap-4">
              <button
                type="button"
                onClick={onDonateClick}
                className="inline-flex items-center justify-center min-h-[46px] rounded-full bg-[#3C81A7] hover:bg-[#2D6686] active:scale-[0.98] px-7 py-3 text-sm sm:text-base font-semibold text-white shadow-lg shadow-[#3C81A7]/25 transition-all duration-150 whitespace-nowrap cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3C81A7] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
              >
                Give today
              </button>

              <button
                type="button"
                onClick={onGetInvolvedClick}
                className="inline-flex items-center justify-center min-h-[46px] rounded-full bg-white/90 hover:bg-[#F4F8FB] active:scale-[0.98] backdrop-blur-sm border border-[#3C81A7]/40 px-7 py-3 text-sm sm:text-base font-semibold text-[#23546F] shadow-sm transition-all duration-150 whitespace-nowrap cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3C81A7] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
              >
                Get involved
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Overlapping Floating #3C81A7 Pillars Card */}
      <div className="relative z-20 mx-auto max-w-6xl px-4 sm:px-8 -mt-16 sm:-mt-20 lg:-mt-24">
        <div className="rounded-2xl bg-gradient-to-r from-[#2D6686] via-[#3C81A7] to-[#2B6280] text-white px-6 py-7 sm:px-9 sm:py-8 lg:px-12 lg:py-9 shadow-[0_24px_60px_-15px_rgba(15,39,54,0.3)] border border-white/20">
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-4 lg:gap-8 items-start lg:items-center">
            {/* Lead-in Brand & Impact Anchor */}
            <div className="lg:pr-4 lg:border-r lg:border-white/25">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#DDF0FA]">
                <DropletMark className="w-3.5 h-4 shrink-0" />
                <span>Every Woman Tested</span>
              </div>
              <h2 className="mt-2 font-editorial text-xl sm:text-2xl font-semibold leading-snug text-white text-balance">
                Early testing built for real communities
              </h2>
            </div>

            {/* Three Core Pillars */}
            {HERO_PILLARS.map((pillar) => (
              <div key={pillar.title} className="flex flex-col">
                <span className="font-editorial text-2xl sm:text-[28px] font-semibold tracking-tight text-white leading-tight">
                  {pillar.title}
                </span>
                <p className="mt-1.5 text-sm leading-relaxed text-[#E9F4FA]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
