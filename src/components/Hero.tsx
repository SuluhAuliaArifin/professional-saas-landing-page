import { useEffect, useRef, useState } from 'react';

interface HeroProps {
  onGetStarted: () => void;
}

const typingWords = ['Automate Everything.', 'Scale Infinitely.', 'Grow Faster.', 'Build Smarter.'];

const stats = [
  { value: '10M+', label: 'API Calls Daily' },
  { value: '98.9%', label: 'Uptime SLA' },
  { value: '500+', label: 'Integrations' },
  { value: '4.9★', label: 'Average Rating' },
];

const floatingBadges = [
  { icon: '🤖', text: 'AI-Powered', color: 'from-cyan-500/20 to-cyan-500/5', border: 'border-cyan-500/20', pos: 'top-20 left-8 md:left-16', delay: '0s' },
  { icon: '⚡', text: '99.9% Uptime', color: 'from-purple-500/20 to-purple-500/5', border: 'border-purple-500/20', pos: 'top-40 right-6 md:right-12', delay: '1s' },
  { icon: '🔒', text: 'SOC2 Certified', color: 'from-green-500/20 to-green-500/5', border: 'border-green-500/20', pos: 'bottom-32 left-4 md:left-20', delay: '2s' },
  { icon: '🚀', text: '10x Faster', color: 'from-orange-500/20 to-orange-500/5', border: 'border-orange-500/20', pos: 'bottom-48 right-4 md:right-16', delay: '0.5s' },
];

export default function Hero({ onGetStarted }: HeroProps) {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const currentWord = typingWords[wordIndex];
    const typingSpeed = isDeleting ? 60 : 100;
    const pauseAtEnd = 2000;
    const pauseAtStart = 400;

    if (!isDeleting && displayed === currentWord) {
      timeoutRef.current = setTimeout(() => setIsDeleting(true), pauseAtEnd);
    } else if (isDeleting && displayed === '') {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % typingWords.length);
      timeoutRef.current = setTimeout(() => {}, pauseAtStart);
    } else {
      timeoutRef.current = setTimeout(() => {
        setDisplayed((prev) =>
          isDeleting ? prev.slice(0, -1) : currentWord.slice(0, prev.length + 1)
        );
      }, typingSpeed);
    }

    return () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); };
  }, [displayed, isDeleting, wordIndex]);

  // Stars
  const stars = Array.from({ length: 80 }, (_, i) => ({
    id: i,
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`,
    size: Math.random() * 2 + 1,
    duration: `${Math.random() * 4 + 2}s`,
    delay: `${Math.random() * 4}s`,
    opacity: Math.random() * 0.6 + 0.1,
  }));

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden grid-bg"
      style={{ background: 'linear-gradient(135deg, #050508 0%, #0a0a18 50%, #050508 100%)' }}
    >
      {/* Stars */}
      {stars.map((star) => (
        <div
          key={star.id}
          className="star"
          style={{
            top: star.top,
            left: star.left,
            width: `${star.size}px`,
            height: `${star.size}px`,
            opacity: star.opacity,
            '--duration': star.duration,
            '--delay': star.delay,
          } as React.CSSProperties}
        />
      ))}

      {/* Orbs */}
      <div className="orb-1 absolute w-[600px] h-[600px] -top-40 -left-40 rounded-full pointer-events-none" />
      <div className="orb-2 absolute w-[500px] h-[500px] -bottom-20 -right-20 rounded-full pointer-events-none" />
      <div className="orb-3 absolute w-[400px] h-[400px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none" />

      {/* Floating Badges */}
      {floatingBadges.map((badge, i) => (
        <div
          key={i}
          className={`absolute ${badge.pos} hidden lg:flex items-center gap-2 px-3 py-2 rounded-xl glass border ${badge.border} bg-gradient-to-br ${badge.color} z-10`}
          style={{ animation: `float1 ${6 + i}s ease-in-out infinite`, animationDelay: badge.delay }}
        >
          <span className="text-sm">{badge.icon}</span>
          <span className="text-xs font-medium text-white/80">{badge.text}</span>
        </div>
      ))}

      {/* Main Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto pt-20">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/[0.08] mb-8 group cursor-default">
          <span className="w-2 h-2 rounded-full bg-cyan-400 pulse-neon" />
          <span className="text-xs font-medium text-white/70">
            Introducing NexusAI v3.0 — Now with GPT-5 Integration
          </span>
          <span className="text-xs font-semibold" style={{ color: '#00f5ff' }}>→</span>
        </div>

        {/* Headline */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-none mb-4">
          <span className="block text-white">The AI Platform</span>
          <span className="block text-white">That Helps You</span>
          <span
            className="block gradient-text mt-2"
            style={{ minHeight: '1.2em' }}
          >
            {displayed}
            <span
              className="inline-block w-[3px] h-[0.85em] rounded-sm ml-1 align-middle"
              style={{
                background: '#00f5ff',
                boxShadow: '0 0 8px #00f5ff',
                animation: 'blink 1s infinite',
              }}
            />
          </span>
        </h1>

        {/* Description */}
        <p className="mt-8 text-lg sm:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed font-light">
          NexusAI supercharges your team with intelligent automation, real-time analytics,
          and enterprise-grade AI — so you can focus on what matters most.
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onGetStarted}
            className="btn-neon px-8 py-4 rounded-2xl text-base font-bold text-white shadow-2xl w-full sm:w-auto"
          >
            <span className="flex items-center gap-2">
              Get Started Free
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
          </button>
          <button className="group flex items-center gap-3 px-8 py-4 rounded-2xl glass border border-white/[0.1] text-base font-medium text-white/70 hover:text-white hover:border-white/20 transition-all duration-300 w-full sm:w-auto justify-center">
            <div className="w-9 h-9 rounded-full flex items-center justify-center"
              style={{ background: 'rgba(0,245,255,0.1)', border: '1px solid rgba(0,245,255,0.2)' }}>
              <svg className="w-4 h-4 ml-0.5" fill="currentColor" viewBox="0 0 24 24" style={{ color: '#00f5ff' }}>
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
            Watch Demo
          </button>
        </div>

        {/* Trust badges */}
        <p className="mt-6 text-xs text-white/30 font-medium">
          No credit card required · Free 14-day trial · Cancel anytime
        </p>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="glass rounded-2xl p-4 border border-white/[0.06] text-center group hover:border-cyan-500/20 transition-all duration-300"
            >
              <div
                className="text-2xl sm:text-3xl font-black gradient-text mb-1"
              >
                {stat.value}
              </div>
              <div className="text-xs text-white/40 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Trusted by logos */}
        <div className="mt-14 mb-8">
          <p className="text-xs text-white/25 uppercase tracking-widest mb-6 font-medium">Trusted by teams at</p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            {['Stripe', 'Notion', 'Vercel', 'Linear', 'Figma', 'Slack'].map((brand) => (
              <span
                key={brand}
                className="text-sm font-semibold text-white/20 hover:text-white/40 transition-colors duration-300 tracking-wide cursor-default select-none"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{ background: 'linear-gradient(to top, #050508, transparent)' }} />
    </section>
  );
}
