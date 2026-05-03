import { Link } from "react-router-dom";

const CallToAction = () => {
  return (
    <div id="cta" className="px-4 md:px-16 lg:px-24 xl:px-40 py-24" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-4xl mx-auto rounded-3xl p-1 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #4f8fff44, #00d4ff22, #8b5cf644)' }}>
        <div className="rounded-[22px] px-10 py-16 text-center relative" style={{ background: 'var(--bg-card)' }}>
          <div className="absolute top-6 left-1/2 -translate-x-1/2 w-64 h-32 blur-[60px] opacity-20 pointer-events-none" style={{ background: 'var(--accent-blue)' }}></div>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-6 glass-card" style={{ color: 'var(--accent-cyan)' }}>
            <span className="w-2 h-2 rounded-full inline-block" style={{ background: 'var(--accent-cyan)', boxShadow: '0 0 6px var(--accent-cyan)' }}></span>
            Start for free today
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4" style={{ fontFamily: 'Syne, sans-serif', color: 'var(--text-primary)' }}>
            Ready to Land Your{' '}
            <span className="text-gradient">Dream Job?</span>
          </h2>

          <p className="max-w-lg mx-auto text-base mb-10" style={{ color: 'var(--text-muted)' }}>
            Join 10,000+ professionals who built standout resumes with ResumeAI. No credit card required.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/app" className="flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-white transition-all hover:opacity-90 hover:scale-105" style={{ background: 'linear-gradient(135deg, #4f8fff, #00d4ff)', boxShadow: '0 0 30px rgba(79,143,255,0.4)' }}>
              Build My Resume Now
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </Link>
            <a href="#features" className="flex items-center gap-2 px-7 py-3.5 rounded-xl font-medium transition-all hover:scale-105 glass-card" style={{ color: 'var(--text-muted)' }}>
              See Features
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CallToAction;
