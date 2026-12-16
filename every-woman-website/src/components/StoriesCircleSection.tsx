import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface StoriesCircleSectionProps {
  onReadStoriesClick: () => void;
}

export default function StoriesCircleSection({
  onReadStoriesClick,
}: StoriesCircleSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const clipContainerRef = useRef<HTMLDivElement>(null);
  const [leftImgFailed, setLeftImgFailed] = useState(false);
  const [rightImgFailed, setRightImgFailed] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    const container = clipContainerRef.current;
    const section = sectionRef.current;
    if (!container || !section) return;

    if (prefersReducedMotion) {
      container.style.setProperty('--circle-progress', '1');
      return;
    }

    let rafId = 0;

    const updateClipProgress = () => {
      rafId = 0;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      const startY = vh * 0.94;
      const endY = vh * 0.18;
      const raw = (startY - rect.top) / (startY - endY);
      const clamped = Math.max(0, Math.min(1, raw));

      container.style.setProperty('--circle-progress', clamped.toFixed(4));
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateClipProgress);
      }
    };

    updateClipProgress();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="stories"
      aria-labelledby="stories-circle-heading"
      className="relative w-full bg-white py-16 sm:py-24 overflow-hidden"
    >
      {/* Scroll-driven circular reveal wrapper */}
      <div
        ref={clipContainerRef}
        style={{
          ['--circle-progress' as string]: '0.5',
          clipPath:
            'circle(calc(175px + var(--circle-progress, 0.5) * 65%) at 50% 50%)',
        }}
        className="relative w-full min-h-[540px] sm:min-h-[600px] lg:min-h-[640px] flex items-center justify-center overflow-hidden bg-[#224E68] will-change-[clip-path]"
      >
        {/* Two Side-by-Side Portrait Images Behind the Content */}
        <div
          aria-hidden="true"
          className="absolute inset-0 grid grid-cols-2 w-full h-full"
        >
          <div className="relative w-full h-full overflow-hidden bg-[#2A5E7C]">
            {!leftImgFailed ? (
              <img
                src="/src/assets/images/portrait_woman_us_1797403937933.jpg"
                alt="Portrait of a woman in a US community clinic program"
                referrerPolicy="no-referrer"
                onError={() => setLeftImgFailed(true)}
                className="w-full h-full object-cover object-[center_20%] grayscale contrast-110 brightness-95 scale-[1.03]"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-[#3C81A7] to-[#1D465E]" />
            )}
          </div>

          <div className="relative w-full h-full overflow-hidden bg-[#2A5E7C]">
            {!rightImgFailed ? (
              <img
                src="/src/assets/images/portrait_woman_africa_1797403939766.jpg"
                alt="Portrait of a smiling woman in an Africa partner clinic"
                referrerPolicy="no-referrer"
                onError={() => setRightImgFailed(true)}
                className="w-full h-full object-cover object-[center_20%] grayscale contrast-110 brightness-95 scale-[1.03]"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-bl from-[#4B93BA] to-[#1D465E]" />
            )}
          </div>
        </div>

        {/* Luminous #3C81A7 Cerulean Duotone Tint & Measured Contrast Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#3C81A7]/62 mix-blend-multiply"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#5FA9D1]/18 mix-blend-screen"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(15,43,62,0.72)_0%,rgba(28,69,94,0.48)_60%,rgba(15,39,54,0.78)_100%)]"
        />

        {/* Centered Foreground Content */}
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-8 py-14 text-center">
          <p className="text-sm font-semibold text-[#CBE6F5]">Our story</p>
          <h2
            id="stories-circle-heading"
            className="mt-2 font-editorial text-[clamp(2rem,4.4vw,3.35rem)] font-bold leading-[1.1] tracking-[-0.015em] text-white text-balance drop-shadow-sm"
          >
            Our Stories
          </h2>

          <div className="mt-5 sm:mt-6 mx-auto max-w-2xl space-y-4 text-sm sm:text-base lg:text-[17px] leading-relaxed text-[#F2F8FC]">
            <p>
              Our founder, Reem Mahrat, is a scientist and four-time founder. She
              was told her lab results were &ldquo;normal&rdquo; while her body
              was signaling that something was wrong. Getting answers took far
              too long.
            </p>
            <p>
              Too many women live that same story, and for women in low-resource
              communities the wait is longer still. Illness is often found late,
              when it is harder and costlier to treat.
            </p>
            <p>
              Every Woman Tested exists to change that: to make early testing
              simple, affordable and close to home, and to make sure every woman
              is heard.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#what-we-do"
              className="inline-flex items-center justify-center gap-2 min-h-[46px] rounded-full bg-white hover:bg-[#EAF4FA] active:scale-[0.98] px-7 py-3 text-sm font-semibold text-[#1E4B66] shadow-lg shadow-[#0F2736]/25 transition-all duration-150 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#224E68]"
            >
              <span>See what we do</span>
              <ArrowRight className="w-4 h-4 text-[#3C81A7]" />
            </a>


          </div>
        </div>
      </div>
    </section>
  );
}
