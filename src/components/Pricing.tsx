import { useState } from 'react';

const plans = [
  {
    name: 'Starter',
    desc: 'Perfect for indie hackers and small projects.',
    monthly: 29,
    yearly: 19,
    color: '#ffffff',
    popular: false,
    features: [
      '10,000 AI API calls/month',
      '3 Workflow automations',
      '5 Integrations',
      'Community support',
      '99.5% Uptime SLA',
      '1 Team member',
    ],
    disabled: ['Advanced analytics', 'Custom AI models', 'Priority support'],
    cta: 'Start Free Trial',
  },
  {
    name: 'Pro',
    desc: 'Ideal for growing teams that need power and scale.',
    monthly: 79,
    yearly: 55,
    color: '#00f5ff',
    popular: true,
    features: [
      '500,000 AI API calls/month',
      'Unlimited automations',
      '50+ Integrations',
      'Priority email support',
      '99.9% Uptime SLA',
      '10 Team members',
      'Advanced analytics',
      'Custom AI fine-tuning',
    ],
    disabled: ['Dedicated infrastructure'],
    cta: 'Get Started',
  },
  {
    name: 'Enterprise',
    desc: 'For organizations that demand the absolute best.',
    monthly: 249,
    yearly: 179,
    color: '#bf5af2',
    popular: false,
    features: [
      'Unlimited AI API calls',
      'Unlimited everything',
      '500+ Integrations',
      'Dedicated account manager',
      '99.99% Uptime SLA',
      'Unlimited team members',
      'Advanced analytics + BI',
      'Custom AI model training',
      'Dedicated infrastructure',
      'SOC2 + HIPAA compliance',
    ],
    disabled: [],
    cta: 'Contact Sales',
  },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(false);

  const savings = yearly ? 'Save up to 30%' : '';

  return (
    <section
      id="pricing"
      className="relative py-24 md:py-32 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #050508 0%, #06060f 100%)' }}
    >
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

      {/* Purple orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(191,90,242,0.06) 0%, transparent 70%)' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6"
            style={{ background: 'rgba(191,90,242,0.06)', border: '1px solid rgba(191,90,242,0.2)' }}>
            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: '#bf5af2' }}>
              ✦ Pricing
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white mb-5">
            Simple, transparent
            <br />
            <span className="gradient-text">pricing</span>
          </h2>
          <p className="text-lg text-white/40 max-w-xl mx-auto leading-relaxed mb-10">
            No hidden fees, no surprises. Choose the plan that fits your needs
            and scale as you grow.
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-4 glass border border-white/[0.08] rounded-2xl p-1.5">
            <button
              onClick={() => setYearly(false)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                !yearly
                  ? 'text-white shadow-lg'
                  : 'text-white/40 hover:text-white/60'
              }`}
              style={!yearly ? {
                background: 'linear-gradient(135deg, rgba(0,245,255,0.15), rgba(191,90,242,0.15))',
                border: '1px solid rgba(0,245,255,0.2)',
              } : {}}
            >
              Monthly
            </button>
            <button
              onClick={() => setYearly(true)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 flex items-center gap-2 ${
                yearly
                  ? 'text-white shadow-lg'
                  : 'text-white/40 hover:text-white/60'
              }`}
              style={yearly ? {
                background: 'linear-gradient(135deg, rgba(0,245,255,0.15), rgba(191,90,242,0.15))',
                border: '1px solid rgba(0,245,255,0.2)',
              } : {}}
            >
              Yearly
              {yearly && (
                <span
                  className="text-xs font-bold px-2 py-0.5 rounded-full"
                  style={{ background: 'rgba(48,209,88,0.15)', color: '#30d158', border: '1px solid rgba(48,209,88,0.2)' }}
                >
                  -30%
                </span>
              )}
            </button>
          </div>

          {yearly && (
            <p className="mt-3 text-sm font-medium" style={{ color: '#30d158' }}>
              🎉 {savings} — Billed annually
            </p>
          )}
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`relative rounded-2xl p-7 flex flex-col transition-all duration-500 ${
                plan.popular
                  ? 'scale-[1.02] md:scale-105'
                  : 'card-hover'
              }`}
              style={
                plan.popular
                  ? {
                      background: 'linear-gradient(160deg, rgba(0,245,255,0.08) 0%, rgba(191,90,242,0.08) 100%)',
                      border: '1px solid rgba(0,245,255,0.25)',
                      boxShadow: '0 0 60px rgba(0,245,255,0.1), 0 0 100px rgba(191,90,242,0.08)',
                    }
                  : {
                      background: 'rgba(255,255,255,0.025)',
                      border: '1px solid rgba(255,255,255,0.06)',
                    }
              }
            >
              {/* Popular badge */}
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <div
                    className="px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest text-white shadow-lg"
                    style={{ background: 'linear-gradient(135deg, #00f5ff, #bf5af2)' }}
                  >
                    ⚡ Most Popular
                  </div>
                </div>
              )}

              {/* Plan header */}
              <div className="mb-6">
                <h3 className="text-xl font-bold text-white mb-1.5">{plan.name}</h3>
                <p className="text-sm text-white/40 leading-relaxed">{plan.desc}</p>
              </div>

              {/* Price */}
              <div className="mb-6 pb-6" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                <div className="flex items-end gap-1.5">
                  <span className="text-white/40 text-lg font-medium self-start mt-2">$</span>
                  <span
                    className="text-5xl font-black transition-all duration-500"
                    style={{ color: plan.popular ? plan.color : 'white', fontVariantNumeric: 'tabular-nums' }}
                  >
                    {yearly ? plan.yearly : plan.monthly}
                  </span>
                  <span className="text-white/40 text-sm mb-2">/month</span>
                </div>
                {yearly && (
                  <p className="text-xs mt-1.5 font-medium" style={{ color: '#30d158' }}>
                    Save ${(plan.monthly - plan.yearly) * 12}/year
                  </p>
                )}
              </div>

              {/* Features */}
              <ul className="flex-1 space-y-3 mb-8">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-start gap-3 text-sm">
                    <span
                      className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{ background: `${plan.popular ? '#00f5ff' : '#30d158'}15`, color: plan.popular ? '#00f5ff' : '#30d158' }}
                    >
                      <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    <span className="text-white/70">{feature}</span>
                  </li>
                ))}
                {plan.disabled.map((feature, j) => (
                  <li key={j} className="flex items-start gap-3 text-sm">
                    <span className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 bg-white/5">
                      <svg className="w-2.5 h-2.5 text-white/20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </span>
                    <span className="text-white/20 line-through">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <button
                className={`w-full py-3.5 rounded-xl text-sm font-bold transition-all duration-300 ${
                  plan.popular
                    ? 'btn-neon text-white'
                    : 'glass border border-white/[0.1] text-white/70 hover:text-white hover:border-white/20'
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        {/* Money back */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 text-white/30 text-sm">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
            </svg>
            30-day money-back guarantee · No credit card required · Cancel anytime
          </div>
        </div>
      </div>
    </section>
  );
}
