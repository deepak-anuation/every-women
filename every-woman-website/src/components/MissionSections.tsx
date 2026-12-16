import { useState, useEffect, ReactNode } from 'react';
import { X } from 'lucide-react';
import { DropletMark } from './Navbar';

interface MissionSectionsProps {
  getInvolvedSlot: ReactNode;
  onDonateClick: () => void;
  onGetInvolvedClick: () => void;
}

type OrgDocKey = 'board' | 'privacy' | 'reports' | 'accessibility' | 'terms';

const ORG_DOCS: Record<
  OrgDocKey,
  { title: string; subtitle: string; body: string[]; meta: string }
> = {
  board: {
    title: 'Board & Governance',
    subtitle: 'Community leaders, clinicians, and public health advocates',
    body: [
      'Every Woman Tested is governed by an independent volunteer board uniting primary care physicians, community health organizers, and non-profit finance leaders across the United States and East Africa.',
      'Our board reviews clinical screening protocols, local clinic partnerships, and annual impact allocations to ensure donated funds go directly toward point-of-care diagnostics and follow-up navigation.',
    ],
    meta: 'California Nonprofit Public Benefit Corporation',
  },
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'Protecting participant dignity and personal health information',
    body: [
      'Information shared through our volunteer or partner forms is used solely to send program updates, testing-day announcements, and partnership follow-ups. We never sell or share supporter information.',
      'On-site screening records at community testing days follow strict local clinical confidentiality standards and are reviewed privately with each participant.',
    ],
    meta: 'Zero third-party data resale · Private clinical guidance',
  },
  reports: {
    title: 'Financial & Annual Reports',
    subtitle: 'Transparent screening reach and program spending',
    body: [
      'Our upcoming inaugural annual report will publish full regional screening counts, partner clinic outcomes across US mobile stops and Africa maternity posts, and audited program expenditure breakdowns.',
      'Every $10 contributed directly underwrites rapid point-of-care testing consumables and community health worker support.',
    ],
    meta: '501(c)(3) status pending · EIN to be added',
  },
  accessibility: {
    title: 'Accessibility Policy',
    subtitle: 'Equitable digital and physical access for every community',
    body: [
      'Every Woman Tested is committed to ensuring our web resources and on-site community testing days are accessible to women of all abilities, languages, and mobility needs.',
      'Community testing venues are selected for step-free entry, clear signage, and plain-language health counseling.',
    ],
    meta: 'WCAG AA contrast · Plain-language health guidance',
  },
  terms: {
    title: 'Terms of Use',
    subtitle: 'Educational resources and non-clinical informational scope',
    body: [
      'Content published by Every Woman Tested provides health education and facilitates access to community point-of-care screenings.',
      'Materials on this website do not substitute for individualized medical advice or diagnosis from a licensed clinician.',
    ],
    meta: 'Informational & community health access',
  },
};

export default function MissionSections({
  getInvolvedSlot,
  onDonateClick,
  onGetInvolvedClick,
}: MissionSectionsProps) {
  const [activeOrgDoc, setActiveOrgDoc] = useState<OrgDocKey | null>(null);

  useEffect(() => {
    if (!activeOrgDoc) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveOrgDoc(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeOrgDoc]);

  return (
    <main className="w-full bg-white">
      {/* Get Involved Section placed after How a Testing Day Works */}
      {getInvolvedSlot}

      {/* Structured Cerulean Non-Profit Footer matching reference layout */}
      <footer
        id="contact"
        className="relative w-full overflow-hidden bg-[#296B91] text-white py-16 sm:py-24"
      >
        {/* Subtle decorative architectural ribbon curves behind footer */}
        <svg
          viewBox="0 0 1200 420"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 w-full h-full opacity-[0.07]"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M -40 40 C 80 340, 220 390, 320 200 C 410 40, 520 360, 680 280 C 820 200, 920 60, 1180 180"
            stroke="#FFFFFF"
            strokeWidth="76"
            strokeLinecap="round"
          />
        </svg>

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-8">
          {/* Top Bar with Logo + Accent Mark */}
          <div className="border-t border-b border-white/40 py-6 sm:py-7 flex items-center justify-between gap-4">
            <a
              href="#"
              className="inline-flex items-center gap-3 text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm"
            >
              <DropletMark className="w-5 h-6 shrink-0" light />
              <span className="font-sans text-2xl sm:text-[28px] font-bold tracking-tight">
                Every Woman Tested
              </span>
            </a>

            {/* Clean Geometric Star/Droplet Emblem */}
            <svg
              viewBox="0 0 28 28"
              fill="none"
              aria-hidden="true"
              className="w-6 h-6 text-white shrink-0"
            >
              <path
                d="M14 2L17.2 10.8L26 14L17.2 17.2L14 26L10.8 17.2L2 14L10.8 10.8L14 2Z"
                fill="currentColor"
              />
              <circle cx="14" cy="14" r="3" fill="#296B91" />
            </svg>
          </div>

          {/* Middle Grid: Contact, Explore, Quick Links, Policies, & CTA Buttons */}
          <div className="py-10 sm:py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-6 items-start">
            {/* Column 1: Contact */}
            <div className="lg:col-span-3 text-sm space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-white/75 mb-3">
                Contact
              </p>
              <p className="font-semibold text-white">Every Woman Tested</p>
              <p className="text-white/90">US Communities &amp; Africa Clinics</p>
              <p>
                <a
                  href="#get-involved"
                  className="text-white/95 hover:text-white underline underline-offset-4 decoration-white/50 hover:decoration-white transition-colors"
                >
                  hello@everywomantested.org
                </a>
              </p>
              <p className="text-white/85">California Public Benefit Corp.</p>
            </div>

            {/* Column 2: Explore (Site Navigation) */}
            <div className="lg:col-span-2 text-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-white/75 mb-3">
                Explore
              </p>
              <nav aria-label="Footer explore links" className="flex flex-col items-start gap-2.5">
                <a
                  href="#stories"
                  className="font-semibold text-white/95 hover:text-white transition-colors"
                >
                  Our story
                </a>
                <a
                  href="#what-we-do"
                  className="font-semibold text-white/95 hover:text-white transition-colors"
                >
                  What we do
                </a>
                <a
                  href="#how-testing-works"
                  className="font-semibold text-white/95 hover:text-white transition-colors"
                >
                  How it works
                </a>
                <a
                  href="#get-involved"
                  className="font-semibold text-white/95 hover:text-white transition-colors"
                >
                  Get involved
                </a>
              </nav>
            </div>

            {/* Column 3: Quick Links */}
            <div className="lg:col-span-2 text-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-white/75 mb-3">
                Quick links
              </p>
              <nav aria-label="Footer quick links" className="flex flex-col items-start gap-2.5">
                <button
                  type="button"
                  onClick={() => setActiveOrgDoc('reports')}
                  className="font-semibold text-white/95 hover:text-white transition-colors cursor-pointer"
                >
                  Annual Reports
                </button>
                <a
                  href="#get-involved"
                  className="font-semibold text-white/95 hover:text-white transition-colors"
                >
                  Contact Us
                </a>
                <button
                  type="button"
                  onClick={() => setActiveOrgDoc('board')}
                  className="font-semibold text-white/95 hover:text-white transition-colors cursor-pointer"
                >
                  Board &amp; Governance
                </button>
                <button
                  type="button"
                  onClick={onGetInvolvedClick}
                  className="font-semibold text-white/95 hover:text-white transition-colors cursor-pointer"
                >
                  Host a Testing Day
                </button>
              </nav>
            </div>

            {/* Column 4: Policies */}
            <div className="lg:col-span-2 text-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-white/75 mb-3">
                Policies
              </p>
              <nav aria-label="Footer policy links" className="flex flex-col items-start gap-2.5">
                <button
                  type="button"
                  onClick={() => setActiveOrgDoc('accessibility')}
                  className="text-white/85 hover:text-white transition-colors cursor-pointer"
                >
                  Accessibility Policy
                </button>
                <button
                  type="button"
                  onClick={() => setActiveOrgDoc('terms')}
                  className="text-white/85 hover:text-white transition-colors cursor-pointer"
                >
                  Terms of Use
                </button>
                <button
                  type="button"
                  onClick={() => setActiveOrgDoc('privacy')}
                  className="text-white/85 hover:text-white transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
              </nav>
            </div>

            {/* Column 5: Action Buttons matching reference Registration + Donate */}
            <div className="lg:col-span-3 flex flex-wrap lg:justify-end items-start gap-2.5">
              <button
                type="button"
                onClick={onGetInvolvedClick}
                className="min-h-[44px] rounded-md bg-white hover:bg-[#EBF3F8] text-[#132633] px-5 py-2.5 text-sm font-semibold shadow-sm transition-colors whitespace-nowrap cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Get involved
              </button>
              <button
                type="button"
                onClick={onDonateClick}
                className="min-h-[44px] rounded-md bg-[#0F2736] hover:bg-[#17394F] text-white px-5 py-2.5 text-sm font-semibold shadow-sm transition-colors whitespace-nowrap cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Donate
              </button>
            </div>
          </div>

          {/* Bottom Copyright & Non-profit Disclosure Row */}
          <div className="border-t border-white/40 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/80">
            <p>
              &copy; {new Date().getFullYear()} Every Woman Tested · California
              501(c)(3) status pending; EIN to be added.
            </p>
            <p>
              Education &amp; screening access · Does not give medical advice
            </p>
          </div>
        </div>
      </footer>

      {/* Organization Info Dialog */}
      {activeOrgDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="org-doc-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F2736]/60 backdrop-blur-xs p-4"
          onClick={() => setActiveOrgDoc(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-2xl bg-white text-[#132633] p-6 sm:p-8 shadow-2xl border border-[#DCE6EE]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveOrgDoc(null)}
              aria-label="Close dialog"
              className="absolute right-4 top-4 inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-[#445A68] hover:bg-[#EBF3F8] hover:text-[#132633] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <p className="text-xs font-semibold text-[#3C81A7]">
              {ORG_DOCS[activeOrgDoc].meta}
            </p>
            <h3
              id="org-doc-title"
              className="mt-2 font-editorial text-2xl font-semibold text-[#132633]"
            >
              {ORG_DOCS[activeOrgDoc].title}
            </h3>
            <p className="mt-1 text-sm text-[#445A68]">
              {ORG_DOCS[activeOrgDoc].subtitle}
            </p>

            <div className="mt-5 space-y-3 text-sm leading-relaxed text-[#445A68]">
              {ORG_DOCS[activeOrgDoc].body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveOrgDoc(null)}
                className="min-h-[42px] rounded-full bg-[#3C81A7] hover:bg-[#2D6686] px-6 py-2 text-sm font-semibold text-white transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
