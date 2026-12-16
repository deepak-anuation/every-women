import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { DropletMark } from './Navbar';

interface StoriesModalProps {
  open: boolean;
  onClose: () => void;
  onDonateClick: () => void;
}

const COMMUNITY_STORIES = [
  {
    id: 'maya',
    name: 'Maya Brooks',
    location: 'Memphis, Tennessee',
    context: 'Mobile neighborhood screening',
    quote:
      'For two years I was told my fatigue was just stress. A ten-minute screening at a community center gave my doctor the exact lab marker we needed to start treatment early.',
    outcome: 'Connected to follow-up specialist care within 5 days.',
  },
  {
    id: 'grace',
    name: 'Grace Atieno',
    location: 'Kisumu, Kenya',
    context: 'Partner rural maternity clinic',
    quote:
      'Traveling to a regional hospital meant losing two days of work and bus fare I did not have. Getting clear answers during a single clinic visit protected my health and my family.',
    outcome: 'Screened and advised in one 15-minute visit by local midwives.',
  },
  {
    id: 'elena',
    name: 'Elena Morales',
    location: 'Rio Grande Valley, Texas',
    context: 'Weekend clinic outreach',
    quote:
      'No insurance paperwork, no waiting weeks in worry. Having someone sit down, run one simple sample, and explain every number in plain language changed everything.',
    outcome: 'Enrolled in preventive follow-up care with zero out-of-pocket cost.',
  },
];

export default function StoriesModal({
  open,
  onClose,
  onDonateClick,
}: StoriesModalProps) {
  const [selectedId, setSelectedId] = useState(COMMUNITY_STORIES[0].id);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const activeStory =
    COMMUNITY_STORIES.find((item) => item.id === selectedId) ||
    COMMUNITY_STORIES[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="stories-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F2736]/60 backdrop-blur-xs p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl rounded-2xl bg-white text-[#132633] p-6 sm:p-8 shadow-2xl border border-[#DCE6EE] max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close stories dialog"
          className="absolute right-4 top-4 inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-[#445A68] hover:bg-[#EBF3F8] hover:text-[#132633] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 text-xs font-semibold text-[#3C81A7]">
          <DropletMark className="w-3.5 h-4 shrink-0" />
          <span>Every Woman Tested</span>
        </div>
        <h3
          id="stories-modal-title"
          className="mt-2 font-editorial text-2xl sm:text-3xl font-semibold text-[#132633]"
        >
          Stories of Strength
        </h3>
        <p className="mt-1 text-sm text-[#445A68]">
          Select a community story to see how early testing changes outcomes.
        </p>

        {/* Story selector tabs */}
        <div
          role="tablist"
          aria-label="Community stories"
          className="mt-5 flex flex-wrap gap-1.5 p-1 rounded-xl bg-[#EBF3F8]"
        >
          {COMMUNITY_STORIES.map((story) => {
            const active = story.id === activeStory.id;
            return (
              <button
                key={story.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(story.id)}
                className={`flex-1 min-h-[40px] px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#3C81A7] text-white shadow-sm'
                    : 'text-[#445A68] hover:text-[#132633]'
                }`}
              >
                {story.name}
              </button>
            );
          })}
        </div>

        {/* Active Story Card */}
        <div className="mt-6 rounded-xl bg-[#F4F8FB] border border-[#DCE6EE] p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#627887]">
            <span className="font-semibold text-[#3C81A7]">
              {activeStory.location}
            </span>
            <span aria-hidden="true">&middot;</span>
            <span>{activeStory.context}</span>
          </div>

          <blockquote className="mt-4 font-editorial italic text-lg sm:text-xl leading-relaxed text-[#132633]">
            &ldquo;{activeStory.quote}&rdquo;
          </blockquote>

          <div className="mt-5 pt-4 border-t border-[#DCE6EE] text-sm font-medium text-[#2D6686]">
            {activeStory.outcome}
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] rounded-full border border-[#D3E0E9] px-5 py-2.5 text-sm font-semibold text-[#445A68] hover:bg-[#F4F8FB] transition-colors cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onDonateClick();
            }}
            className="min-h-[44px] rounded-full bg-[#3C81A7] hover:bg-[#2D6686] px-6 py-2.5 text-sm font-semibold text-white transition-colors cursor-pointer"
          >
            Support more screenings
          </button>
        </div>
      </div>
    </div>
  );
}
