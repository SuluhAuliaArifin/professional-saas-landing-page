import { useState } from 'react';

const faqs = [
  {
    q: 'What makes NexusAI different from other AI platforms?',
    a: 'NexusAI is the only platform that combines real-time AI inference, drag-and-drop workflow automation, and enterprise-grade security in a single unified interface. Unlike competitors, we support 500+ integrations out of the box and offer sub-10ms edge inference globally — with no cold starts.',
  },
  {
    q: 'How does the 14-day free trial work?',
    a: 'Sign up and get full access to all Pro features for 14 days — no credit card required. At the end of the trial, you can choose to upgrade to a paid plan or your account will automatically downgrade to our free tier. You never get charged unless you choose to.',
  },
  {
    q: 'Can I switch plans at any time?',
    a: 'Absolutely! You can upgrade, downgrade, or cancel your plan at any time from your dashboard. When upgrading, the change takes effect immediately and you\'re only billed the prorated difference. Downgrades take effect at the end of your current billing cycle.',
  },
  {
    q: 'Is my data safe with NexusAI?',
    a: 'Security is our highest priority. NexusAI is SOC2 Type II certified, GDPR compliant, and HIPAA-eligible. All data is encrypted at rest (AES-256) and in transit (TLS 1.3). We never use your data to train our AI models, and you can request data deletion at any time.',
  },
  {
    q: 'Which AI models does NexusAI support?',
    a: 'NexusAI supports all major frontier models including GPT-5, GPT-4o, Claude 3.5, Gemini Ultra, Llama 3, Mistral, and more. You can also bring your own fine-tuned models via our Model Hub, or use our one-click fine-tuning pipeline on the Enterprise plan.',
  },
  {
    q: 'Does NexusAI offer an API?',
    a: 'Yes! Our REST and GraphQL APIs are available on all plans. The Starter plan includes 10,000 API calls per month, Pro includes 500,000, and Enterprise is unlimited. Full API documentation, SDKs for Python, TypeScript, Go, and Ruby, and Postman collections are available in our developer portal.',
  },
  {
    q: 'What kind of support do you offer?',
    a: 'Starter plans get access to our community forum and comprehensive documentation. Pro plans include priority email support with a 4-hour response SLA during business hours. Enterprise customers get a dedicated Customer Success Manager, 24/7 phone support, and custom onboarding sessions.',
  },
  {
    q: 'Can I self-host NexusAI?',
    a: 'Yes — Enterprise customers can choose between our cloud-hosted solution (available in 50+ regions), a private cloud deployment in your AWS/GCP/Azure account, or a fully on-premises installation. Contact our sales team to discuss your infrastructure requirements.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section
      id="faq"
      className="relative py-24 md:py-32 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #050508 0%, #07070f 100%)' }}
    >
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />

      {/* Orb */}
      <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,245,255,0.05) 0%, transparent 70%)' }} />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6"
            style={{ background: 'rgba(0,245,255,0.06)', border: '1px solid rgba(0,245,255,0.15)' }}>
            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: '#00f5ff' }}>
              ✦ FAQ
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-white mb-5">
            Frequently asked
            <br />
            <span className="gradient-text">questions</span>
          </h2>
          <p className="text-white/40 text-lg max-w-xl mx-auto">
            Everything you need to know about NexusAI. Can't find the answer?
            <button className="ml-1 underline underline-offset-2 hover:text-white/60 transition-colors" style={{ color: '#00f5ff' }}>
              Chat with us.
            </button>
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={i}
                className="rounded-2xl overflow-hidden transition-all duration-300"
                style={{
                  background: isOpen
                    ? 'linear-gradient(135deg, rgba(0,245,255,0.05) 0%, rgba(191,90,242,0.04) 100%)'
                    : 'rgba(255,255,255,0.025)',
                  border: isOpen
                    ? '1px solid rgba(0,245,255,0.2)'
                    : '1px solid rgba(255,255,255,0.05)',
                  boxShadow: isOpen ? '0 10px 40px rgba(0,0,0,0.3), 0 0 20px rgba(0,245,255,0.05)' : 'none',
                }}
              >
                {/* Question */}
                <button
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left group"
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className="flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-xs font-black transition-all duration-300"
                      style={{
                        background: isOpen ? 'linear-gradient(135deg, #00f5ff, #bf5af2)' : 'rgba(255,255,255,0.05)',
                        color: isOpen ? 'white' : 'rgba(255,255,255,0.3)',
                      }}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className={`font-semibold text-sm sm:text-base transition-colors duration-200 ${isOpen ? 'text-white' : 'text-white/70 group-hover:text-white'}`}>
                      {faq.q}
                    </span>
                  </div>
                  <div
                    className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300"
                    style={{
                      background: isOpen ? 'rgba(0,245,255,0.1)' : 'rgba(255,255,255,0.04)',
                      border: isOpen ? '1px solid rgba(0,245,255,0.25)' : '1px solid rgba(255,255,255,0.06)',
                      transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                    }}
                  >
                    <svg
                      className="w-3.5 h-3.5 transition-colors duration-300"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                      style={{ color: isOpen ? '#00f5ff' : 'rgba(255,255,255,0.4)' }}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                    </svg>
                  </div>
                </button>

                {/* Answer */}
                <div
                  style={{
                    maxHeight: isOpen ? '400px' : '0px',
                    opacity: isOpen ? 1 : 0,
                    transition: 'max-height 0.4s ease, opacity 0.3s ease',
                    overflow: 'hidden',
                  }}
                >
                  <div className="px-6 pb-6 pt-0">
                    <div className="pl-11">
                      <p className="text-sm sm:text-base text-white/50 leading-relaxed">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center glass rounded-2xl p-8 border border-white/[0.06]">
          <p className="text-white/60 text-base mb-4">Still have questions?</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="btn-neon px-6 py-3 rounded-xl text-sm font-semibold text-white inline-block"
            >
              Contact Support
            </a>
            <button className="px-6 py-3 rounded-xl text-sm font-medium glass border border-white/[0.1] text-white/60 hover:text-white transition-colors">
              View Documentation →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
