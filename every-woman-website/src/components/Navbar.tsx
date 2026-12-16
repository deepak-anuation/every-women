import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onDonateClick: () => void;
  onGetInvolvedClick: () => void;
}

const NAV_LINKS = [
  { label: 'Stories', href: '#stories' },
  { label: 'What we do', href: '#what-we-do' },
  { label: 'How it works', href: '#how-testing-works' },
  { label: 'Get involved', href: '#get-involved' },
];

export function DropletMark({
  className = 'w-5 h-6',
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  const gradId = light ? 'dropletLightGrad' : 'dropletCeruleanGrad';
  return (
    <svg
      viewBox="0 0 24 30"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 1.5C12 1.5 3 11.2 3 18.2C3 23.3 7.03 27.5 12 27.5C16.97 27.5 21 23.3 21 18.2C21 11.2 12 1.5 12 1.5Z"
        fill={`url(#${gradId})`}
      />
      <path
        d="M8.5 17.5C8.5 20.1 9.9 22.1 11.6 22.8"
        stroke="#FFFFFF"
        strokeWidth="1.75"
        strokeLinecap="round"
        opacity={light ? '0.9' : '0.8'}
      />
      <defs>
        <linearGradient
          id={gradId}
          x1="12"
          y1="1.5"
          x2="12"
          y2="27.5"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor={light ? '#A8D8F0' : '#65ACD2'} />
          <stop offset="1" stopColor={light ? '#559BC0' : '#3C81A7'} />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function Navbar({
  onDonateClick,
  onGetInvolvedClick,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="fixed top-3 sm:top-4 inset-x-0 z-40 pointer-events-none">
      <div className="mx-auto flex max-w px-4 sm:px-8 items-center justify-between gap-4">
        {/* Left Brand Wordmark */}
        <img
          src="/src/assets/images/image.png"
          className="w-[380px]"
        />
                 
        {/* Desktop Frosted Glass Pill Navbar */}
        <div className="pointer-events-auto hidden lg:flex items-center gap-6 rounded-full bg-white/85 backdrop-blur-md border border-[#DCE6EE] pl-6 pr-2 py-1.5 shadow-[0_8px_32px_rgba(15,39,54,0.1)]">
          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-5 xl:gap-6"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-[#132633] hover:text-[#3C81A7] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3C81A7] rounded-sm"
              >
                <span>{link.label}</span>
                <span aria-hidden="true" className="text-[9px] text-[#3C81A7]/70">
                  &#9656;
                </span>
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onGetInvolvedClick}
              className="inline-flex items-center justify-center rounded-full bg-[#EBF3F8] hover:bg-[#DCEAF3] px-4 py-2 text-xs font-semibold text-[#23546F] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3C81A7]"
            >
              Get involved
            </button>
            <button
              type="button"
              onClick={onDonateClick}
              className="inline-flex items-center justify-center rounded-full bg-[#3C81A7] hover:bg-[#2D6686] active:scale-[0.98] px-5 py-2 text-xs font-semibold text-white shadow-sm transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3C81A7] focus-visible:ring-offset-1"
            >
              Donate
            </button>
          </div>
        </div>

        {/* Mobile Compact Frosted Pill */}
        <div className="pointer-events-auto flex lg:hidden items-center gap-1.5 rounded-full bg-white/85 backdrop-blur-md border border-[#DCE6EE] p-1 shadow-[0_6px_24px_rgba(15,39,54,0.1)] shrink-0">
          <button
            type="button"
            onClick={onDonateClick}
            className="inline-flex items-center justify-center min-h-[38px] rounded-full bg-[#3C81A7] hover:bg-[#2D6686] px-4 py-1.5 text-xs font-semibold text-white transition-colors whitespace-nowrap cursor-pointer"
          >
            Donate
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex items-center justify-center min-h-[38px] min-w-[38px] rounded-full text-[#132633] hover:bg-[#EBF3F8] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3C81A7]"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="pointer-events-auto lg:hidden mx-auto mt-2 max-w-md rounded-2xl bg-white/98 backdrop-blur-md border border-[#DCE6EE] p-4 shadow-2xl">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="flex items-center justify-between min-h-[44px] px-3 rounded-lg text-sm font-semibold text-[#132633] hover:text-[#3C81A7] hover:bg-[#F4F8FB] transition-colors"
              >
                <span>{link.label}</span>
                <span aria-hidden="true" className="text-xs text-[#3C81A7]/70">
                  &#9656;
                </span>
              </a>
            ))}
          </nav>
          <div className="mt-3 pt-3 border-t border-[#DCE6EE] grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onGetInvolvedClick();
              }}
              className="min-h-[44px] rounded-full border border-[#3C81A7]/35 px-4 py-2.5 text-xs font-semibold text-[#23546F] hover:bg-[#F4F8FB] transition-colors cursor-pointer"
            >
              Get involved
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onDonateClick();
              }}
              className="min-h-[44px] rounded-full bg-[#3C81A7] hover:bg-[#2D6686] px-4 py-2.5 text-xs font-semibold text-white transition-colors cursor-pointer"
            >
              Donate
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
