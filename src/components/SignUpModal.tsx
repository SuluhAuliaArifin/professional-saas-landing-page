import { useState, useEffect, useRef } from 'react';

interface SignUpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const plans = ['Starter (Free)', 'Pro ($79/mo)', 'Enterprise ($249/mo)'];

export default function SignUpModal({ isOpen, onClose }: SignUpModalProps) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: '', email: '', password: '', plan: 'Pro ($79/mo)', agree: false });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setStep(1);
      setDone(false);
      setForm({ name: '', email: '', password: '', plan: 'Pro ($79/mo)', agree: false });
      setErrors({});
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const validateStep1 = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim() || form.name.length < 2) errs.name = 'Name must be at least 2 characters.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Enter a valid email.';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep2 = () => {
    const errs: Record<string, string> = {};
    if (!form.password || form.password.length < 8) errs.password = 'Password must be at least 8 characters.';
    if (!form.agree) errs.agree = 'You must agree to the Terms of Service.';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    setForm((prev) => ({ ...prev, [name]: val }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleNext = () => { if (validateStep1()) setStep(2); };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep2()) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 2000));
    setLoading(false);
    setDone(true);
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === overlayRef.current) onClose();
  };

  const passwordStrength = () => {
    const p = form.password;
    if (p.length === 0) return 0;
    let s = 0;
    if (p.length >= 8) s++;
    if (/[A-Z]/.test(p)) s++;
    if (/[0-9]/.test(p)) s++;
    if (/[^A-Za-z0-9]/.test(p)) s++;
    return s;
  };
  const strength = passwordStrength();
  const strengthLabel = ['', 'Weak', 'Fair', 'Good', 'Strong'][strength];
  const strengthColor = ['', '#ff453a', '#ff9f0a', '#30d158', '#00f5ff'][strength];

  if (!isOpen) return null;

  return (
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(12px)' }}
    >
      <div
        className="relative w-full max-w-md rounded-3xl overflow-hidden shadow-2xl"
        style={{
          background: 'linear-gradient(160deg, #0d0d1a 0%, #0a0a16 100%)',
          border: '1px solid rgba(255,255,255,0.08)',
          boxShadow: '0 40px 120px rgba(0,0,0,0.8), 0 0 60px rgba(0,245,255,0.06)',
          animation: 'fadeInUp 0.3s ease',
        }}
      >
        {/* Top gradient bar */}
        <div className="h-1 w-full" style={{ background: 'linear-gradient(90deg, #00f5ff, #bf5af2, #00f5ff)', backgroundSize: '200% auto', animation: 'shimmer 3s linear infinite' }} />

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full flex items-center justify-center text-white/30 hover:text-white hover:bg-white/[0.08] transition-all duration-200 z-10"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="p-8">
          {!done ? (
            <>
              {/* Header */}
              <div className="mb-7">
                <div className="flex items-center gap-2.5 mb-5">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                    style={{ background: 'linear-gradient(135deg, #00f5ff, #bf5af2)' }}>
                    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <span className="text-lg font-bold">
                    <span className="gradient-text">Nexus</span>
                    <span className="text-white">AI</span>
                  </span>
                </div>
                <h2 className="text-2xl font-black text-white mb-1">
                  {step === 1 ? 'Create your account' : 'Secure your account'}
                </h2>
                <p className="text-white/40 text-sm">
                  {step === 1
                    ? 'Start your 14-day free trial. No credit card required.'
                    : 'Almost there! Set your password and preferences.'}
                </p>
              </div>

              {/* Step indicator */}
              <div className="flex items-center gap-2 mb-7">
                {[1, 2].map((s) => (
                  <div key={s} className="flex items-center gap-2">
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300"
                      style={{
                        background: step >= s
                          ? 'linear-gradient(135deg, #00f5ff, #bf5af2)'
                          : 'rgba(255,255,255,0.06)',
                        color: step >= s ? 'white' : 'rgba(255,255,255,0.3)',
                      }}
                    >
                      {step > s ? (
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      ) : s}
                    </div>
                    {s < 2 && (
                      <div
                        className="h-px w-16 transition-all duration-500"
                        style={{ background: step > s ? 'linear-gradient(90deg, #00f5ff, #bf5af2)' : 'rgba(255,255,255,0.08)' }}
                      />
                    )}
                  </div>
                ))}
                <span className="ml-2 text-xs text-white/30">Step {step} of 2</span>
              </div>

              {step === 1 ? (
                <div className="space-y-4">
                  {/* Social signup */}
                  <div className="grid grid-cols-2 gap-3">
                    {['Google', 'GitHub'].map((p) => (
                      <button
                        key={p}
                        className="flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium text-white/60 hover:text-white transition-all duration-200 glass border border-white/[0.08] hover:border-white/[0.15]"
                      >
                        <span className="text-base">{p === 'Google' ? '🔵' : '⚫'}</span>
                        Continue with {p}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-px bg-white/[0.06]" />
                    <span className="text-xs text-white/20">or sign up with email</span>
                    <div className="flex-1 h-px bg-white/[0.06]" />
                  </div>

                  {/* Name */}
                  <div>
                    <label className="block text-xs font-semibold text-white/40 uppercase tracking-wider mb-2">Full Name</label>
                    <input
                      type="text" name="name" value={form.name} onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-white/20 outline-none transition-all duration-200"
                      style={{ background: 'rgba(255,255,255,0.04)', border: `1px solid ${errors.name ? 'rgba(255,69,58,0.4)' : 'rgba(255,255,255,0.08)'}` }}
                      onFocus={(e) => { e.currentTarget.style.borderColor = 'rgba(0,245,255,0.3)'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(0,245,255,0.05)'; }}
                      onBlur={(e) => { if (!errors.name) e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.boxShadow = 'none'; }}
                    />
                    {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs font-semibold text-white/40 uppercase tracking-wider mb-2">Email Address</label>
                    <input
                      type="email" name="email" value={form.email} onChange={handleChange}
                      placeholder="john@company.com"
                      className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-white/20 outline-none transition-all duration-200"
                      style={{ background: 'rgba(255,255,255,0.04)', border: `1px solid ${errors.email ? 'rgba(255,69,58,0.4)' : 'rgba(255,255,255,0.08)'}` }}
                      onFocus={(e) => { e.currentTarget.style.borderColor = 'rgba(0,245,255,0.3)'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(0,245,255,0.05)'; }}
                      onBlur={(e) => { if (!errors.email) e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.boxShadow = 'none'; }}
                    />
                    {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
                  </div>

                  <button onClick={handleNext} className="w-full btn-neon py-3.5 rounded-xl text-sm font-bold text-white mt-1">
                    Continue →
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Plan */}
                  <div>
                    <label className="block text-xs font-semibold text-white/40 uppercase tracking-wider mb-2">Select Plan</label>
                    <select
                      name="plan" value={form.plan} onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl text-sm text-white outline-none transition-all duration-200"
                      style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
                    >
                      {plans.map((p) => (
                        <option key={p} value={p} style={{ background: '#0f0f1a' }}>{p}</option>
                      ))}
                    </select>
                  </div>

                  {/* Password */}
                  <div>
                    <label className="block text-xs font-semibold text-white/40 uppercase tracking-wider mb-2">Password</label>
                    <input
                      type="password" name="password" value={form.password} onChange={handleChange}
                      placeholder="Min. 8 characters"
                      className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-white/20 outline-none transition-all duration-200"
                      style={{ background: 'rgba(255,255,255,0.04)', border: `1px solid ${errors.password ? 'rgba(255,69,58,0.4)' : 'rgba(255,255,255,0.08)'}` }}
                      onFocus={(e) => { e.currentTarget.style.borderColor = 'rgba(0,245,255,0.3)'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(0,245,255,0.05)'; }}
                      onBlur={(e) => { if (!errors.password) e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.boxShadow = 'none'; }}
                    />
                    {form.password && (
                      <div className="mt-2">
                        <div className="flex gap-1 mb-1">
                          {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="flex-1 h-1 rounded-full transition-all duration-300"
                              style={{ background: i <= strength ? strengthColor : 'rgba(255,255,255,0.08)' }} />
                          ))}
                        </div>
                        <p className="text-xs" style={{ color: strengthColor }}>{strengthLabel} password</p>
                      </div>
                    )}
                    {errors.password && <p className="mt-1 text-xs text-red-400">{errors.password}</p>}
                  </div>

                  {/* Agree */}
                  <label className="flex items-start gap-3 cursor-pointer group">
                    <div className="relative mt-0.5 flex-shrink-0">
                      <input
                        type="checkbox" name="agree" checked={form.agree}
                        onChange={handleChange} className="sr-only"
                      />
                      <div
                        className="w-5 h-5 rounded-md flex items-center justify-center transition-all duration-200"
                        style={{
                          background: form.agree ? 'linear-gradient(135deg, #00f5ff, #bf5af2)' : 'rgba(255,255,255,0.04)',
                          border: `1px solid ${errors.agree ? 'rgba(255,69,58,0.4)' : form.agree ? 'transparent' : 'rgba(255,255,255,0.15)'}`,
                        }}
                      >
                        {form.agree && (
                          <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                    </div>
                    <span className="text-xs text-white/40 leading-relaxed group-hover:text-white/60 transition-colors">
                      I agree to NexusAI's{' '}
                      <span className="underline underline-offset-2" style={{ color: '#00f5ff' }}>Terms of Service</span>
                      {' '}and{' '}
                      <span className="underline underline-offset-2" style={{ color: '#00f5ff' }}>Privacy Policy</span>
                    </span>
                  </label>
                  {errors.agree && <p className="text-xs text-red-400 -mt-2">{errors.agree}</p>}

                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="flex-1 py-3.5 rounded-xl text-sm font-medium glass border border-white/[0.08] text-white/50 hover:text-white transition-colors"
                    >
                      ← Back
                    </button>
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex-[2] btn-neon py-3.5 rounded-xl text-sm font-bold text-white flex items-center justify-center gap-2 disabled:opacity-60"
                    >
                      {loading ? (
                        <>
                          <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          Creating account…
                        </>
                      ) : 'Create Account 🚀'}
                    </button>
                  </div>
                </form>
              )}

              <p className="mt-5 text-center text-xs text-white/25">
                Already have an account?{' '}
                <button className="underline underline-offset-2 hover:text-white/50 transition-colors" style={{ color: '#00f5ff' }}>
                  Sign in
                </button>
              </p>
            </>
          ) : (
            /* Done state */
            <div className="text-center py-6">
              <div className="relative inline-block mb-6">
                <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto"
                  style={{ background: 'linear-gradient(135deg, rgba(0,245,255,0.2), rgba(191,90,242,0.2))', border: '2px solid rgba(0,245,255,0.3)' }}>
                  <span className="text-4xl">🚀</span>
                </div>
                <div className="absolute inset-0 w-20 h-20 rounded-full animate-ping opacity-20 mx-auto"
                  style={{ background: 'rgba(0,245,255,0.3)' }} />
              </div>
              <h3 className="text-2xl font-black text-white mb-2">You're all set!</h3>
              <p className="text-white/40 text-sm mb-1">
                Welcome aboard, <strong className="text-white">{form.name}</strong>!
              </p>
              <p className="text-white/30 text-xs mb-8">
                We've sent a confirmation to <strong className="text-white/50">{form.email}</strong>
              </p>
              <button
                onClick={onClose}
                className="w-full btn-neon py-3.5 rounded-xl text-sm font-bold text-white"
              >
                Open Dashboard →
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
