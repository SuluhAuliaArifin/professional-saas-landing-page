const footerLinks = {
  Product: ['Features', 'Pricing', 'Changelog', 'Roadmap', 'Documentation', 'API Reference'],
  Company: ['About Us', 'Blog', 'Careers', 'Press Kit', 'Contact', 'Partners'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'GDPR', 'SOC2 Report'],
  Community: ['Discord', 'Twitter / X', 'GitHub', 'YouTube', 'Newsletter'],
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="relative overflow-hidden border-t border-white/[0.05]"
      style={{ background: 'linear-gradient(180deg, #050508 0%, #030306 100%)' }}
    >
      {/* Top CTA strip */}
      <div
        className="relative py-16 md:py-20 text-center border-b border-white/[0.05] overflow-hidden"
        style={{ background: 'linear-gradient(135deg, rgba(0,245,255,0.04) 0%, rgba(191,90,242,0.04) 100%)' }}
      >
        <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-6"
            style={{ background: 'linear-gradient(135deg, #00f5ff, #bf5af2)' }}>
            <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
            Ready to supercharge<br />
            <span className="gradient-text">your AI workflow?</span>
          </h2>
          <p className="text-white/40 text-lg mb-8 max-w-xl mx-auto">
            Join 10,000+ teams already using NexusAI to automate, scale, and grow.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="btn-neon px-8 py-4 rounded-2xl text-base font-bold text-white"
            >
              Start Free Trial — No Card Needed
            </button>
            <button
              onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 rounded-2xl text-base font-medium glass border border-white/[0.1] text-white/60 hover:text-white transition-colors"
            >
              View Pricing
            </button>
          </div>
          <p className="mt-5 text-xs text-white/25">
            14-day free trial · No credit card · Cancel anytime
          </p>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #00f5ff, #bf5af2)' }}>
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="text-xl font-bold">
                <span className="gradient-text">Nexus</span>
                <span className="text-white">AI</span>
              </span>
            </div>
            <p className="text-sm text-white/30 leading-relaxed mb-5 max-w-xs">
              The next-generation AI platform that helps teams automate, scale, and grow faster than ever before.
            </p>
            {/* Status indicator */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full"
              style={{ background: 'rgba(48,209,88,0.06)', border: '1px solid rgba(48,209,88,0.15)' }}>
              <div className="relative">
                <div className="w-2 h-2 rounded-full bg-green-400" />
                <div className="absolute inset-0 w-2 h-2 rounded-full bg-green-400 animate-ping opacity-40" />
              </div>
              <span className="text-xs font-medium" style={{ color: '#30d158' }}>
                All systems operational
              </span>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="col-span-1">
              <h4 className="text-xs font-bold text-white/40 uppercase tracking-widest mb-4">
                {category}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <button className="text-sm text-white/30 hover:text-white/70 transition-colors duration-200">
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}
        >
          <p className="text-xs text-white/20">
            © {currentYear} NexusAI, Inc. All rights reserved. Made with ❤️ in San Francisco.
          </p>
          <div className="flex items-center gap-6">
            {['Privacy', 'Terms', 'Cookies'].map((item) => (
              <button key={item} className="text-xs text-white/20 hover:text-white/40 transition-colors">
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
