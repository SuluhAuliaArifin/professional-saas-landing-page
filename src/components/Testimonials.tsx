const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'CTO at DataStream',
    avatar: 'SC',
    avatarColor: '#00f5ff',
    text: "NexusAI cut our ML deployment time from weeks to hours. We went from prototype to production in 3 days. It's the most transformative platform I've used in 15 years of engineering.",
    stars: 5,
    metric: '10x faster',
    metricLabel: 'deployment time',
  },
  {
    name: 'Marcus Rivera',
    role: 'Founder at AutoFlow',
    avatar: 'MR',
    avatarColor: '#bf5af2',
    text: "We automated 80% of our customer support workflows with NexusAI in under a week. The ROI was immediate — we saved $40k in the first month alone.",
    stars: 5,
    metric: '80%',
    metricLabel: 'tasks automated',
  },
  {
    name: 'Elena Kozlov',
    role: 'Head of AI at TechScale',
    avatar: 'EK',
    avatarColor: '#30d158',
    text: "The integration library alone is worth the subscription. We connected 23 different tools in an afternoon. The AI co-pilot writes better workflow logic than our senior engineers.",
    stars: 5,
    metric: '$40k',
    metricLabel: 'saved first month',
  },
  {
    name: 'James Park',
    role: 'Product Lead at NovaSaaS',
    avatar: 'JP',
    avatarColor: '#ff9f0a',
    text: "After 3 failed AI platform migrations, NexusAI was the one that actually worked. Rock-solid uptime, incredible support team, and the performance at scale is unmatched.",
    stars: 5,
    metric: '99.99%',
    metricLabel: 'uptime achieved',
  },
  {
    name: 'Aisha Thompson',
    role: 'VP Engineering at CloudBase',
    avatar: 'AT',
    avatarColor: '#ff453a',
    text: "The fine-tuning pipeline is magic. We trained a custom model on our domain data, deployed it globally, and saw 40% better accuracy than GPT-4 in our specific use case.",
    stars: 5,
    metric: '40%',
    metricLabel: 'accuracy boost',
  },
  {
    name: 'David Liu',
    role: 'CEO at Omni Systems',
    avatar: 'DL',
    avatarColor: '#00f5ff',
    text: "We evaluated 8 AI platforms before choosing NexusAI. Three months later, our competitors are asking what we're using. The enterprise security and compliance features are truly world-class.",
    stars: 5,
    metric: '3x',
    metricLabel: 'revenue growth',
  },
];

export default function Testimonials() {
  return (
    <section
      className="relative py-24 md:py-32 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #050508 0%, #080812 100%)' }}
    >
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,245,255,0.05) 0%, transparent 70%)' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6"
            style={{ background: 'rgba(191,90,242,0.06)', border: '1px solid rgba(191,90,242,0.2)' }}>
            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: '#bf5af2' }}>
              ✦ Testimonials
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-white mb-5">
            Loved by{' '}
            <span className="gradient-text">10,000+ teams</span>
            <br />
            worldwide
          </h2>
          <div className="flex items-center justify-center gap-2 mt-3">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="w-5 h-5" fill="#ff9f0a" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            ))}
            <span className="text-white/40 text-sm ml-2">4.9/5 from 3,200+ reviews</span>
          </div>
        </div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="glass rounded-2xl p-6 border border-white/[0.06] card-hover flex flex-col justify-between"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {/* Stars */}
              <div>
                <div className="flex gap-1 mb-4">
                  {[...Array(t.stars)].map((_, j) => (
                    <svg key={j} className="w-4 h-4" fill="#ff9f0a" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>

                {/* Quote */}
                <p className="text-sm text-white/60 leading-relaxed mb-6">
                  "{t.text}"
                </p>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-xs font-black text-white flex-shrink-0"
                    style={{ background: `${t.avatarColor}20`, border: `1px solid ${t.avatarColor}30`, color: t.avatarColor }}
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{t.name}</p>
                    <p className="text-xs text-white/30">{t.role}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-black" style={{ color: t.avatarColor }}>{t.metric}</p>
                  <p className="text-xs text-white/25">{t.metricLabel}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Logo strip */}
        <div className="mt-16 text-center">
          <p className="text-xs text-white/20 uppercase tracking-widest mb-8">Featured in</p>
          <div className="flex flex-wrap items-center justify-center gap-10 md:gap-16">
            {['TechCrunch', 'Product Hunt', 'Forbes', 'Wired', 'The Verge'].map((pub) => (
              <span key={pub} className="text-sm font-bold text-white/15 hover:text-white/30 transition-colors duration-300 tracking-wide cursor-default">
                {pub}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
