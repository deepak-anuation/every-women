import { useState, useEffect, FormEvent } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { DropletMark } from './Navbar';

interface DonateModalProps {
  open: boolean;
  onClose: () => void;
}

const PRESET_AMOUNTS = [25, 50, 120, 250];

export function DonateModal({ open, onClose }: DonateModalProps) {
  const [frequency, setFrequency] = useState<'once' | 'monthly'>('monthly');
  const [amount, setAmount] = useState<number>(50);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [donorName, setDonorName] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const activeAmount = customAmount ? Number(customAmount) : amount;
  const testsFunded = Math.max(1, Math.floor((activeAmount || 0) / 10));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!activeAmount || activeAmount < 5) {
      setError('Please choose or enter a gift of at least $5.');
      return;
    }
    if (!donorName.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(donorEmail.trim())) {
      setError('Please enter a valid email address for your receipt.');
      return;
    }
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setError('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="donate-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F2736]/60 backdrop-blur-xs p-4"
      onClick={resetAndClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl bg-white text-[#132633] p-6 sm:p-8 shadow-2xl border border-[#DCE6EE] max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close donation dialog"
          className="absolute right-4 top-4 inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-[#445A68] hover:bg-[#EBF3F8] hover:text-[#132633] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-4 text-center">
            <CheckCircle2 className="w-11 h-11 text-[#3C81A7] mx-auto" />
            <h3
              id="donate-modal-title"
              className="mt-4 font-editorial text-2xl font-semibold text-[#132633]"
            >
              Thank you for giving, {donorName.trim()}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#445A68]">
              Your {frequency === 'monthly' ? 'monthly' : 'one-time'} pledge of{' '}
              <strong className="font-semibold text-[#3C81A7] tabular-nums">
                ${activeAmount}
              </strong>{' '}
              supports early screening supplies for approximately{' '}
              <strong className="font-semibold tabular-nums">{testsFunded}</strong>{' '}
              women. A confirmation summary has been prepared for{' '}
              {donorEmail.trim()}.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-6 w-full min-h-[44px] rounded-full bg-[#3C81A7] hover:bg-[#2D6686] px-6 py-3 text-sm font-semibold text-white transition-colors cursor-pointer"
            >
              Return to page
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#3C81A7]">
              <DropletMark className="w-3.5 h-4 shrink-0" />
              <span>Every Woman Tested</span>
            </div>
            <h3
              id="donate-modal-title"
              className="mt-2 font-editorial text-2xl font-semibold text-[#132633]"
            >
              Give early answers today
            </h3>
            <p className="mt-1 text-sm text-[#445A68]">
              Every $10 helps fund one rapid point-of-care screening.
            </p>

            {/* Frequency Segmented Control */}
            <div className="mt-5 grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#EBF3F8]">
              <button
                type="button"
                onClick={() => setFrequency('once')}
                className={`min-h-[40px] rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                  frequency === 'once'
                    ? 'bg-white text-[#3C81A7] shadow-sm'
                    : 'text-[#445A68] hover:text-[#132633]'
                }`}
              >
                One-time
              </button>
              <button
                type="button"
                onClick={() => setFrequency('monthly')}
                className={`min-h-[40px] rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                  frequency === 'monthly'
                    ? 'bg-white text-[#3C81A7] shadow-sm'
                    : 'text-[#445A68] hover:text-[#132633]'
                }`}
              >
                Monthly
              </button>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
              <div className="grid grid-cols-4 gap-2">
                {PRESET_AMOUNTS.map((preset) => {
                  const isSelected = !customAmount && amount === preset;
                  return (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => {
                        setAmount(preset);
                        setCustomAmount('');
                      }}
                      className={`min-h-[44px] rounded-xl border text-sm font-semibold tabular-nums transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#3C81A7] border-[#3C81A7] text-white'
                          : 'bg-[#F4F8FB] border-[#D3E0E9] text-[#132633] hover:border-[#3C81A7]/60'
                      }`}
                    >
                      ${preset}
                    </button>
                  );
                })}
              </div>

              <div>
                <label
                  htmlFor="custom-gift"
                  className="block text-xs font-medium text-[#445A68] mb-1"
                >
                  Or enter custom amount (USD)
                </label>
                <input
                  id="custom-gift"
                  type="number"
                  min={5}
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  placeholder="Other amount"
                  className="w-full min-h-[44px] rounded-lg border border-[#D3E0E9] bg-[#F4F8FB] px-3.5 py-2 text-sm text-[#132633] tabular-nums focus:border-[#3C81A7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#3C81A7]/15"
                />
              </div>

              <div className="rounded-xl bg-[#F4F8FB] border border-[#DCE6EE] px-4 py-3 text-sm text-[#445A68]">
                Your gift helps fund{' '}
                <span className="font-semibold text-[#3C81A7] tabular-nums">
                  {testsFunded} {testsFunded === 1 ? 'screening' : 'screenings'}
                </span>{' '}
                for women in underserved communities.
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  aria-label="Your full name"
                  value={donorName}
                  onChange={(e) => setDonorName(e.target.value)}
                  placeholder="Full name"
                  className="w-full min-h-[44px] rounded-lg border border-[#D3E0E9] bg-[#F4F8FB] px-3.5 py-2 text-sm text-[#132633] focus:border-[#3C81A7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#3C81A7]/15"
                />
                <input
                  type="email"
                  aria-label="Your email address"
                  value={donorEmail}
                  onChange={(e) => setDonorEmail(e.target.value)}
                  placeholder="Email address"
                  className="w-full min-h-[44px] rounded-lg border border-[#D3E0E9] bg-[#F4F8FB] px-3.5 py-2 text-sm text-[#132633] focus:border-[#3C81A7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#3C81A7]/15"
                />
              </div>

              {error && (
                <p role="alert" className="text-sm font-medium text-[#B42318]">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full min-h-[46px] rounded-full bg-[#3C81A7] hover:bg-[#2D6686] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors cursor-pointer"
              >
                Complete {frequency === 'monthly' ? 'monthly' : 'one-time'} gift of $
                {activeAmount || 0}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

interface GetInvolvedModalProps {
  open: boolean;
  onClose: () => void;
}

const VOLUNTEER_ROLES = [
  'Volunteer Clinician / Nurse',
  'Community Outreach Coordinator',
  'Partner Clinic / Host Site',
  'Fundraising & Awareness',
];

export function GetInvolvedModal({ open, onClose }: GetInvolvedModalProps) {
  const [role, setRole] = useState(VOLUNTEER_ROLES[0]);
  const [region, setRegion] = useState('United States');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!fullName.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setError('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="involved-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F2736]/60 backdrop-blur-xs p-4"
      onClick={resetAndClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl bg-white text-[#132633] p-6 sm:p-8 shadow-2xl border border-[#DCE6EE] max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close get involved dialog"
          className="absolute right-4 top-4 inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-[#445A68] hover:bg-[#EBF3F8] hover:text-[#132633] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-4 text-center">
            <CheckCircle2 className="w-11 h-11 text-[#3C81A7] mx-auto" />
            <h3
              id="involved-modal-title"
              className="mt-4 font-editorial text-2xl font-semibold text-[#132633]"
            >
              Welcome, {fullName.trim()}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#445A68]">
              Our outreach coordinator for {region} will send next steps for{' '}
              <strong className="font-semibold text-[#3C81A7]">{role}</strong> to{' '}
              {email.trim()}.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-6 w-full min-h-[44px] rounded-full bg-[#3C81A7] hover:bg-[#2D6686] px-6 py-3 text-sm font-semibold text-white transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#3C81A7]">
              <DropletMark className="w-3.5 h-4 shrink-0" />
              <span>Every Woman Tested</span>
            </div>
            <h3
              id="involved-modal-title"
              className="mt-2 font-editorial text-2xl font-semibold text-[#132633]"
            >
              Get involved with our mission
            </h3>
            <p className="mt-1 text-sm text-[#445A68]">
              Help bring simple, early testing to local clinics and communities.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="volunteer-role"
                  className="block text-sm font-medium text-[#132633] mb-1.5"
                >
                  Area of interest
                </label>
                <select
                  id="volunteer-role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full min-h-[44px] rounded-lg border border-[#D3E0E9] bg-[#F4F8FB] px-3.5 py-2.5 text-sm text-[#132633] focus:border-[#3C81A7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#3C81A7]/15"
                >
                  {VOLUNTEER_ROLES.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="volunteer-region"
                  className="block text-sm font-medium text-[#132633] mb-1.5"
                >
                  Region
                </label>
                <select
                  id="volunteer-region"
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="w-full min-h-[44px] rounded-lg border border-[#D3E0E9] bg-[#F4F8FB] px-3.5 py-2.5 text-sm text-[#132633] focus:border-[#3C81A7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#3C81A7]/15"
                >
                  <option value="United States">United States</option>
                  <option value="East Africa">East Africa</option>
                  <option value="West Africa">West Africa</option>
                  <option value="Southern Africa">Southern Africa</option>
                  <option value="Remote / Global Support">Remote / Global Support</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="volunteer-name"
                  className="block text-sm font-medium text-[#132633] mb-1.5"
                >
                  Full name
                </label>
                <input
                  id="volunteer-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full min-h-[44px] rounded-lg border border-[#D3E0E9] bg-[#F4F8FB] px-3.5 py-2.5 text-sm text-[#132633] focus:border-[#3C81A7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#3C81A7]/15"
                />
              </div>

              <div>
                <label
                  htmlFor="volunteer-email"
                  className="block text-sm font-medium text-[#132633] mb-1.5"
                >
                  Email address
                </label>
                <input
                  id="volunteer-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.org"
                  className="w-full min-h-[44px] rounded-lg border border-[#D3E0E9] bg-[#F4F8FB] px-3.5 py-2.5 text-sm text-[#132633] focus:border-[#3C81A7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#3C81A7]/15"
                />
              </div>

              {error && (
                <p role="alert" className="text-sm font-medium text-[#B42318]">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full min-h-[46px] rounded-full bg-[#3C81A7] hover:bg-[#2D6686] px-6 py-3 text-sm font-semibold text-white transition-colors cursor-pointer"
              >
                Submit interest
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
