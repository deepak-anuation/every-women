import { useState } from 'react';
import HeroBanner from './components/HeroBanner';
import StoriesCircleSection from './components/StoriesCircleSection';
import WhatWeDoSection from './components/WhatWeDoSection';
import HowTestingWorksSection from './components/HowTestingWorksSection';
import MissionSections from './components/MissionSections';
import GetInvolvedSection from './components/GetInvolvedSection';
import { DonateModal, GetInvolvedModal } from './components/ActionModals';
import StoriesModal from './components/StoriesModal';

export default function App() {
  const [donateOpen, setDonateOpen] = useState(false);
  const [involvedOpen, setInvolvedOpen] = useState(false);
  const [storiesOpen, setStoriesOpen] = useState(false);

  return (
    <div className="min-h-screen w-full bg-white text-[#132633] flex flex-col">
      <HeroBanner
        onDonateClick={() => setDonateOpen(true)}
        onGetInvolvedClick={() => setInvolvedOpen(true)}
      />

      <StoriesCircleSection onReadStoriesClick={() => setStoriesOpen(true)} />

      <WhatWeDoSection
        onDonateClick={() => setDonateOpen(true)}
        onGetInvolvedClick={() => setInvolvedOpen(true)}
      />

      <HowTestingWorksSection
        onGetInvolvedClick={() => setInvolvedOpen(true)}
      />

      <MissionSections
        onDonateClick={() => setDonateOpen(true)}
        onGetInvolvedClick={() => setInvolvedOpen(true)}
        getInvolvedSlot={
          <GetInvolvedSection onDonateClick={() => setDonateOpen(true)} />
        }
      />

      <DonateModal open={donateOpen} onClose={() => setDonateOpen(false)} />
      <GetInvolvedModal
        open={involvedOpen}
        onClose={() => setInvolvedOpen(false)}
      />
      <StoriesModal
        open={storiesOpen}
        onClose={() => setStoriesOpen(false)}
        onDonateClick={() => setDonateOpen(true)}
      />
    </div>
  );
}
