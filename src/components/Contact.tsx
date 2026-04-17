import { useState } from 'react';

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type Errors = Partial<Record<keyof FormState, string>>;

const contactInfo = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
      </svg>
    ),
    label: 'Email',
    value: 'hello@nexusai.io',
    color: '#00f5ff',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    label: 'Response Time',
    value: 'Within 4 hours',
    color: '#30d158',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
    label: 'Headquarters',
    value: 'San Francisco, CA',
    color: '#bf5af2',
  },
];

export default function Contact() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = (): boolean => {
    const newErrors: Errors = {};
    if (!form.name.trim() || form.name.trim().length < 2)
      newErrors.name = 'Please enter your full name (at least 2 characters).';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = 'Please enter a valid email address.';
    if (!form.subject.trim() || form.subject.trim().length < 3)
      newErrors.subject = 'Please enter a subject (at least 3 characters).';
    if (!form.message.trim() || form.message.trim().length < 10)
      newErrors.message = 'Your message must be at least 10 characters long.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1800));
    setLoading(false);
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm({ name: '', email: '', subject: '', message: '' });
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section
      id="contact"
      className="relative py-24 md:py-32 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #050508 0%, #0a0a15 100%)' }}
    >
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(191,90,242,0.07) 0%, transparent 70%)' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6"
            style={{ background: 'rgba(191,90,242,0.06)', border: '1px solid rgba(191,90,242,0.2)' }}>
            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: '#bf5af2' }}>
              ✦ Contact
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-white mb-5">
            Let's build something
            <br />
            <span className="gradient-text">extraordinary</span>
          </h2>
          <p className="text-white/40 text-lg max-w-xl mx-auto">
            Have a project in mind? Our team is ready to help you transform your ideas
            into reality with the power of AI.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left info panel */}
          <div className="lg:col-span-2 space-y-5">
            {/* Contact info cards */}
            {contactInfo.map((info, i) => (
              <div
                key={i}
                className="glass rounded-2xl p-5 border border-white/[0.06] flex items-center gap-4 card-hover"
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${info.color}12`, border: `1px solid ${info.color}25`, color: info.color }}
                >
                  {info.icon}
                </div>
                <div>
                  <p className="text-xs text-white/30 font-medium mb-0.5">{info.label}</p>
                  <p className="text-sm font-semibold text-white">{info.value}</p>
                </div>
              </div>
            ))}

            {/* Social links */}
            <div className="glass rounded-2xl p-5 border border-white/[0.06]">
              <p className="text-xs text-white/30 font-medium uppercase tracking-wider mb-4">Follow Us</p>
              <div className="flex gap-3">
                {['X', 'LinkedIn', 'GitHub', 'Discord'].map((social) => (
                  <button
                    key={social}
                    className="flex-1 py-2 rounded-xl text-xs font-semibold text-white/40 hover:text-white/70 glass border border-white/[0.06] hover:border-white/[0.12] transition-all duration-200"
                  >
                    {social}
                  </button>
                ))}
              </div>
            </div>

            {/* Availability indicator */}
            <div
              className="rounded-2xl p-5 border border-green-500/20"
              style={{ background: 'rgba(48,209,88,0.04)' }}
            >
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                  <div className="absolute inset-0 w-3 h-3 rounded-full bg-green-400 animate-ping opacity-40" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Available for new projects</p>
                  <p className="text-xs text-white/30 mt-0.5">Typical response time: &lt;4 hours</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right form */}
          <div className="lg:col-span-3">
            <div
              className="rounded-2xl p-7 md:p-9"
              style={{
                background: 'rgba(255,255,255,0.025)',
                border: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              {!submitted ? (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div>
                      <label className="block text-xs font-semibold text-white/40 uppercase tracking-wider mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className={`w-full px-4 py-3.5 rounded-xl text-sm text-white placeholder-white/20 outline-none transition-all duration-200 ${
                          errors.name ? 'border-red-500/50' : 'border-white/[0.08] focus:border-cyan-500/40'
                        }`}
                        style={{
                          background: 'rgba(255,255,255,0.03)',
                          border: `1px solid ${errors.name ? 'rgba(255,69,58,0.4)' : 'rgba(255,255,255,0.08)'}`,
                        }}
                        onFocus={(e) => {
                          if (!errors.name) e.currentTarget.style.borderColor = 'rgba(0,245,255,0.3)';
                          e.currentTarget.style.boxShadow = '0 0 0 3px rgba(0,245,255,0.05)';
                        }}
                        onBlur={(e) => {
                          if (!errors.name) e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                          e.currentTarget.style.boxShadow = 'none';
                        }}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-semibold text-white/40 uppercase tracking-wider mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="john@company.com"
                        className="w-full px-4 py-3.5 rounded-xl text-sm text-white placeholder-white/20 outline-none transition-all duration-200"
                        style={{
                          background: 'rgba(255,255,255,0.03)',
                          border: `1px solid ${errors.email ? 'rgba(255,69,58,0.4)' : 'rgba(255,255,255,0.08)'}`,
                        }}
                        onFocus={(e) => {
                          if (!errors.email) e.currentTarget.style.borderColor = 'rgba(0,245,255,0.3)';
                          e.currentTarget.style.boxShadow = '0 0 0 3px rgba(0,245,255,0.05)';
                        }}
                        onBlur={(e) => {
                          if (!errors.email) e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                          e.currentTarget.style.boxShadow = 'none';
                        }}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label className="block text-xs font-semibold text-white/40 uppercase tracking-wider mb-2">
                      Subject *
                    </label>
                    <select
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 rounded-xl text-sm text-white outline-none transition-all duration-200 appearance-none cursor-pointer"
                      style={{
                        background: 'rgba(255,255,255,0.03)',
                        border: `1px solid ${errors.subject ? 'rgba(255,69,58,0.4)' : 'rgba(255,255,255,0.08)'}`,
                        color: form.subject ? 'white' : 'rgba(255,255,255,0.2)',
                      }}
                      onFocus={(e) => {
                        e.currentTarget.style.borderColor = 'rgba(0,245,255,0.3)';
                        e.currentTarget.style.boxShadow = '0 0 0 3px rgba(0,245,255,0.05)';
                      }}
                      onBlur={(e) => {
                        if (!errors.subject) e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    >
                      <option value="" disabled style={{ background: '#0f0f1a' }}>Select a topic…</option>
                      <option value="sales" style={{ background: '#0f0f1a' }}>Sales & Pricing Inquiry</option>
                      <option value="demo" style={{ background: '#0f0f1a' }}>Request a Demo</option>
                      <option value="support" style={{ background: '#0f0f1a' }}>Technical Support</option>
                      <option value="partnership" style={{ background: '#0f0f1a' }}>Partnership Opportunity</option>
                      <option value="other" style={{ background: '#0f0f1a' }}>Other</option>
                    </select>
                    {errors.subject && (
                      <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-semibold text-white/40 uppercase tracking-wider mb-2">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us about your project, requirements, or questions…"
                      rows={5}
                      className="w-full px-4 py-3.5 rounded-xl text-sm text-white placeholder-white/20 outline-none transition-all duration-200 resize-none"
                      style={{
                        background: 'rgba(255,255,255,0.03)',
                        border: `1px solid ${errors.message ? 'rgba(255,69,58,0.4)' : 'rgba(255,255,255,0.08)'}`,
                      }}
                      onFocus={(e) => {
                        if (!errors.message) e.currentTarget.style.borderColor = 'rgba(0,245,255,0.3)';
                        e.currentTarget.style.boxShadow = '0 0 0 3px rgba(0,245,255,0.05)';
                      }}
                      onBlur={(e) => {
                        if (!errors.message) e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    />
                    <div className="flex items-start justify-between mt-1.5">
                      {errors.message ? (
                        <p className="text-xs text-red-400 flex items-center gap-1">
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                          {errors.message}
                        </p>
                      ) : <span />}
                      <span className="text-xs text-white/20">{form.message.length}/1000</span>
                    </div>
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full btn-neon py-4 rounded-xl text-sm font-bold text-white flex items-center justify-center gap-2.5 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
                  >
                    {loading ? (
                      <>
                        <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Sending your message…
                      </>
                    ) : (
                      <>
                        Send Message
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                        </svg>
                      </>
                    )}
                  </button>
                </form>
              ) : (
                /* Success State */
                <div className="text-center py-10">
                  <div className="relative inline-block mb-6">
                    <div
                      className="w-20 h-20 rounded-full flex items-center justify-center mx-auto"
                      style={{ background: 'linear-gradient(135deg, rgba(48,209,88,0.2), rgba(0,245,255,0.15))', border: '2px solid rgba(48,209,88,0.3)' }}
                    >
                      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="#30d158" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div
                      className="absolute inset-0 w-20 h-20 rounded-full animate-ping opacity-20 mx-auto"
                      style={{ background: 'rgba(48,209,88,0.4)' }}
                    />
                  </div>
                  <h3 className="text-2xl font-black text-white mb-3">Message Sent! 🎉</h3>
                  <p className="text-white/50 text-sm leading-relaxed mb-2">
                    Thanks, <strong className="text-white">{form.name}</strong>! We've received your message and will
                    get back to you at <strong className="text-white">{form.email}</strong> within 4 hours.
                  </p>
                  <p className="text-white/30 text-xs mb-8">Check your spam folder if you don't hear from us.</p>
                  <button
                    onClick={handleReset}
                    className="px-6 py-3 rounded-xl glass border border-white/[0.1] text-sm font-medium text-white/60 hover:text-white transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
