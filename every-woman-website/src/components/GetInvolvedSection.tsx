import { useState, FormEvent } from 'react';
import {
  Building2,
  CalendarHeart,
  CheckCircle2,
  HeartHandshake,
} from 'lucide-react';

interface GetInvolvedSectionProps {
  onDonateClick: () => void;
}

const WAYS_TO_PARTICIPATE = [
  {
    title: 'Volunteer',
    description: 'Help run testing days and outreach.',
    icon: HeartHandshake,
  },
  {
    title: 'Host a testing day',
    description: 'Bring a program to your church, school or community.',
    icon: CalendarHeart,
  },
  {
    title: 'Partner with us',
    description: 'Clinics, NGOs and companies that share our mission.',
    icon: Building2,
  },
];

export default function GetInvolvedSection({
  onDonateClick,
}: GetInvolvedSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [interest, setInterest] = useState('Volunteer');
  const [location, setLocation] = useState('');
  const [details, setDetails] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [bgFailed, setBgFailed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!location.trim()) {
      setError('Please enter your city and country.');
      return;
    }
    if (details.trim().length < 8) {
      setError('Please tell us a little more (at least 8 characters).');
      return;
    }

    setSubmitted(true);
  };

  return (
    <section
      id="get-involved"
      aria-labelledby="get-involved-heading"
      className="relative w-full overflow-hidden bg-[#EBF3F8] py-16 sm:py-24 border-b border-[#DCE6EE]"
    >
      {/* Subtle Washed Background Photo */}
      {!bgFailed && (
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
          <img
            src="/src/assets/images/portrait_woman_us_1797403937933.jpg"
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setBgFailed(true)}
            className="w-full h-full object-cover object-[center_28%] grayscale opacity-12 scale-105"
          />
        </div>
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#F4F8FB]/92 via-[#EBF3F8]/86 to-[#F4F8FB]/92"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Heading, Intro & Clean Open Form */}
          <div className="lg:col-span-6">
            <h2
              id="get-involved-heading"
              className="font-sans text-3xl sm:text-4xl font-bold tracking-tight text-[#476577]"
            >
              Get involved
            </h2>
            <p className="mt-4 text-base sm:text-[17px] leading-relaxed text-[#445A68] max-w-lg">
              Volunteer at a testing day, bring a program to your community, or
              partner with us as a clinic, church, school or organization.
            </p>

            {submitted ? (
              <div className="mt-8 rounded-2xl bg-white border border-[#B8DEC5] p-6 sm:p-8 shadow-sm">
                <CheckCircle2 className="w-9 h-9 text-[#1B6B3A]" />
                <h3 className="mt-3 font-sans text-xl font-bold text-[#132633]">
                  Thank you, {name.trim()}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-[#445A68]">
                  We received your inquiry to{' '}
                  <strong className="font-semibold text-[#3C81A7]">
                    {interest.toLowerCase()}
                  </strong>{' '}
                  from {location.trim()} and will reply to {email.trim()} within
                  two business days.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setLocation('');
                    setDetails('');
                  }}
                  className="mt-6 inline-flex items-center justify-center min-h-[42px] rounded-full bg-[#3C81A7] hover:bg-[#2D6686] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors cursor-pointer"
                >
                  Send another response
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-7 space-y-4 max-w-lg"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="involved-name"
                      className="block text-sm font-medium text-[#2A4252] mb-1.5"
                    >
                      Name <span className="text-[#3C81A7]">*</span>
                    </label>
                    <input
                      id="involved-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full min-h-[44px] rounded-lg border border-[#D3E0E9] bg-white px-3.5 py-2.5 text-sm text-[#132633] placeholder:text-[#7E94A3] shadow-2xs focus:border-[#3C81A7] focus:outline-none focus:ring-2 focus:ring-[#3C81A7]/15"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="involved-email"
                      className="block text-sm font-medium text-[#2A4252] mb-1.5"
                    >
                      Email <span className="text-[#3C81A7]">*</span>
                    </label>
                    <input
                      id="involved-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="someone@website.com"
                      className="w-full min-h-[44px] rounded-lg border border-[#D3E0E9] bg-white px-3.5 py-2.5 text-sm text-[#132633] placeholder:text-[#7E94A3] shadow-2xs focus:border-[#3C81A7] focus:outline-none focus:ring-2 focus:ring-[#3C81A7]/15"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="involved-select"
                      className="block text-sm font-medium text-[#2A4252] mb-1.5"
                    >
                      I&apos;d like to <span className="text-[#3C81A7]">*</span>
                    </label>
                    <select
                      id="involved-select"
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="w-full min-h-[44px] rounded-lg border border-[#D3E0E9] bg-white px-3.5 py-2.5 text-sm text-[#132633] shadow-2xs focus:border-[#3C81A7] focus:outline-none focus:ring-2 focus:ring-[#3C81A7]/15"
                    >
                      <option value="Volunteer">Volunteer</option>
                      <option value="Host a testing day">
                        Host a testing day
                      </option>
                      <option value="Partner with us">Partner with us</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="involved-location"
                      className="block text-sm font-medium text-[#2A4252] mb-1.5"
                    >
                      City and country <span className="text-[#3C81A7]">*</span>
                    </label>
                    <input
                      id="involved-location"
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="City, Country"
                      className="w-full min-h-[44px] rounded-lg border border-[#D3E0E9] bg-white px-3.5 py-2.5 text-sm text-[#132633] placeholder:text-[#7E94A3] shadow-2xs focus:border-[#3C81A7] focus:outline-none focus:ring-2 focus:ring-[#3C81A7]/15"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="involved-details"
                    className="block text-sm font-medium text-[#2A4252] mb-1.5"
                  >
                    Tell us a little more
                  </label>
                  <textarea
                    id="involved-details"
                    rows={3}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Share how you would like to participate..."
                    className="w-full rounded-lg border border-[#D3E0E9] bg-white px-3.5 py-2.5 text-sm text-[#132633] placeholder:text-[#7E94A3] shadow-2xs focus:border-[#3C81A7] focus:outline-none focus:ring-2 focus:ring-[#3C81A7]/15"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-sm font-medium text-[#B42318]">
                    {error}
                  </p>
                )}

                <div className="pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center min-h-[42px] rounded-full bg-[#3C81A7] hover:bg-[#2D6686] active:scale-[0.98] px-8 py-2.5 text-xs font-bold uppercase tracking-widest text-white shadow-sm transition-all duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3C81A7] focus-visible:ring-offset-2"
                  >
                    Send
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Three Clean Non-Tab Informational Blocks + Action Pill */}
          <div className="lg:col-span-6">
            <h3 className="font-sans text-3xl sm:text-4xl font-bold tracking-tight text-[#476577]">
              Ways to join us
            </h3>

            <div className="mt-6 divide-y divide-[#D3E0E9]">
              {WAYS_TO_PARTICIPATE.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="py-5 first:pt-2 flex items-start gap-4"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#3C81A7] shadow-2xs border border-[#DCE6EE]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-sans text-lg font-bold text-[#132633]">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-base leading-relaxed text-[#445A68]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            
          </div>
        </div>
      </div>
    </section>
  );
}
