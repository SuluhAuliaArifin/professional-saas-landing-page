import { useState } from 'react';

const features = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1 1 .03 2.698-1.352 2.698H4.15c-1.382 0-2.352-1.698-1.351-2.698L4.2 15.3" />
      </svg>
    ),
    title: 'AI-Powered Automation',
    description: 'Build complex workflows with drag-and-drop simplicity. Let our AI handle repetitive tasks so your team focuses on high-value work.',
    color: '#00f5ff',
    tag: 'Core',
    highlight: true,
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
      </svg>
    ),
    title: 'Real-Time Analytics',
    description: 'Get instant insights with our live dashboard. Monitor KPIs, track user behavior, and make data-driven decisions in milliseconds.',
    color: '#bf5af2',
    tag: 'Analytics',
    highlight: false,
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 16.875h3.375m0 0h3.375m-3.375 0V13.5m0 3.375v3.375M6 10.5h2.25a2.25 2.25 0 002.25-2.25V6a2.25 2.25 0 00-2.25-2.25H6A2.25 2.25 0 003.75 6v2.25A2.25 2.25 0 006 10.5zm0 9.75h2.25A2.25 2.25 0 0010.5 18v-2.25a2.25 2.25 0 00-2.25-2.25H6a2.25 2.25 0 00-2.25 2.25V18A2.25 2.25 0 006 20.25zm9.75-9.75H18a2.25 2.25 0 002.25-2.25V6A2.25 2.25 0 0018 3.75h-2.25A2.25 2.25 0 0013.5 6v2.25a2.25 2.25 0 002.25 2.25z" />
      </svg>
    ),
    title: '500+ Integrations',
    description: 'Connect to every tool your team already uses. Slack, Notion, GitHub, Salesforce, and hundreds more — all in one platform.',
    color: '#30d158',
    tag: 'Integrations',
    highlight: false,
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
    title: 'Enterprise Security',
    description: 'SOC2 Type II certified, GDPR compliant, and end-to-end encrypted. Your data is protected by the same security used by Fortune 500s.',
    color: '#ff9f0a',
    tag: 'Security',
    highlight: false,
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
      </svg>
    ),
    title: 'Conversational AI',
    description: 'Deploy intelligent chatbots and copilots powered by GPT-5. Understand context, remember history, and respond like a human expert.',
    color: '#ff453a',
    tag: 'NLP',
    highlight: false,
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
    title: 'Edge Computing',
    description: 'Run AI models at the edge with sub-10ms latency. Our distributed infrastructure spans 50+ regions globally for unmatched performance.',
    color: '#00f5ff',
    tag: 'Infrastructure',
    highlight: false,
  },
];

export default function Features() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section
      id="features"
      className="relative py-24 md:py-32 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #050508 0%, #080810 50%, #050508 100%)' }}
    >
      {/* Background decoration */}
      <div className="absolute inset-0 grid-bg opacity-50 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent, rgba(0,245,255,0.4), transparent)' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6"
            style={{ background: 'rgba(0,245,255,0.06)', border: '1px solid rgba(0,245,255,0.15)' }}>
            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: '#00f5ff' }}>
              ✦ Features
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white mb-5">
            Everything you need to
            <br />
            <span className="gradient-text">ship AI products</span>
          </h2>
          <p className="text-lg text-white/40 max-w-2xl mx-auto leading-relaxed">
            From prototype to production in days, not months. NexusAI gives your team
            a complete toolkit to build, deploy, and scale AI applications.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, i) => (
            <div
              key={i}
              className={`card-hover relative rounded-2xl p-6 cursor-default glass border border-white/[0.06] group ${
                feature.highlight ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              style={
                hoveredIndex === i
                  ? { borderColor: `${feature.color}30`, boxShadow: `0 20px 60px rgba(0,0,0,0.4), 0 0 30px ${feature.color}15` }
                  : {}
              }
            >
              {/* Glow background on hover */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: `radial-gradient(circle at 50% 0%, ${feature.color}08 0%, transparent 60%)` }}
              />

              {/* Tag */}
              <div className="flex items-start justify-between mb-5">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: `${feature.color}12`,
                    border: `1px solid ${feature.color}25`,
                    color: feature.color,
                  }}
                >
                  {feature.icon}
                </div>
                <span
                  className="px-2.5 py-1 rounded-lg text-xs font-bold uppercase tracking-wide"
                  style={{ background: `${feature.color}10`, color: feature.color, border: `1px solid ${feature.color}20` }}
                >
                  {feature.tag}
                </span>
              </div>

              <h3 className="text-lg font-bold text-white mb-3 group-hover:text-white transition-colors">
                {feature.title}
              </h3>
              <p className="text-sm text-white/45 leading-relaxed">
                {feature.description}
              </p>

              {/* Arrow */}
              <div
                className="mt-5 flex items-center gap-1.5 text-xs font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-0 group-hover:translate-x-1"
                style={{ color: feature.color }}
              >
                Learn more
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA strip */}
        <div className="mt-14 relative rounded-3xl overflow-hidden p-8 md:p-12 text-center"
          style={{ background: 'linear-gradient(135deg, rgba(0,245,255,0.06) 0%, rgba(191,90,242,0.06) 100%)', border: '1px solid rgba(255,255,255,0.06)' }}>
          <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
          <div className="relative z-10">
            <p className="text-xl md:text-2xl font-bold text-white mb-2">Powered by the latest AI models</p>
            <p className="text-white/40 text-sm mb-6">GPT-5 · Claude 3.5 · Gemini Ultra · Llama 3 · Stable Diffusion XL</p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {['GPT-5', 'Claude 3.5', 'Gemini Ultra', 'Llama 3', 'Whisper', 'DALL·E 3'].map((model) => (
                <span key={model}
                  className="px-4 py-2 rounded-full text-xs font-semibold glass border border-white/[0.08] text-white/60">
                  {model}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
