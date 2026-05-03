import { useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Hero = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user } = useSelector((state) => state.auth);

  return (
    <>
      <div className="min-h-screen pb-20 relative overflow-hidden noise-bg" style={{ background: 'var(--bg-primary)' }}>
        <div className="absolute top-10 left-1/4 w-96 h-96 rounded-full opacity-10 blur-[120px] pulse-glow pointer-events-none" style={{ background: 'var(--accent-blue)' }}></div>
        <div className="absolute top-40 right-1/4 w-80 h-80 rounded-full opacity-8 blur-[100px] pulse-glow pointer-events-none" style={{ background: 'var(--accent-purple)', animationDelay: '1.5s' }}></div>
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(rgba(79,143,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(79,143,255,1) 1px, transparent 1px)', backgroundSize: '60px 60px' }}></div>

        <nav className="relative z-50 flex items-center justify-between w-full py-5 px-6 md:px-16 lg:px-24 xl:px-40">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #4f8fff, #00d4ff)' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></svg>
            </div>
            <span className="font-bold text-lg text-gradient" style={{ fontFamily: 'Syne, sans-serif' }}>ResumeAI</span>
          </Link>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium" style={{ color: 'var(--text-muted)' }}>
            <a href="#" className="hover:text-white transition-colors">Home</a>
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#testimonials" className="hover:text-white transition-colors">Testimonials</a>
            <a href="#cta" className="hover:text-white transition-colors">Contact</a>
          </div>

          <div className="flex gap-3">
            {!user && (
              <>
                <Link to="/app?state=login" className="hidden md:flex items-center px-5 py-2 rounded-xl text-sm font-medium transition-all hover:text-white glass-card" style={{ color: 'var(--text-muted)' }}>Login</Link>
                <Link to="/app?state=register" className="hidden md:flex items-center px-5 py-2 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90 glow-blue" style={{ background: 'linear-gradient(135deg, #4f8fff, #00d4ff)' }}>Get Started</Link>
              </>
            )}
            {user && (
              <Link to="/app" className="hidden md:flex items-center px-6 py-2 rounded-xl text-sm font-semibold text-white glow-blue" style={{ background: 'linear-gradient(135deg, #4f8fff, #00d4ff)' }}>Dashboard</Link>
            )}
          </div>

          <button onClick={() => setMenuOpen(true)} className="md:hidden" style={{ color: 'var(--text-primary)' }}>
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 5h16M4 12h16M4 19h16" /></svg>
          </button>
        </nav>

        <div className={`fixed inset-0 z-50 flex flex-col items-center justify-center gap-8 text-lg md:hidden transition-all duration-300 ${menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`} style={{ background: 'rgba(8,11,20,0.97)', backdropFilter: 'blur(16px)' }}>
          {['Home', 'Features', 'Testimonials', 'Contact'].map((item) => (
            <a key={item} href={item === 'Home' ? '/' : `#${item.toLowerCase()}`} className="font-medium hover:text-blue-400 transition-colors" style={{ color: 'var(--text-primary)' }} onClick={() => setMenuOpen(false)}>{item}</a>
          ))}
          <button onClick={() => setMenuOpen(false)} className="mt-4 px-6 py-2 rounded-xl text-white font-medium" style={{ background: 'linear-gradient(135deg, #4f8fff, #00d4ff)' }}>Close</button>
        </div>

        <div className="relative flex flex-col items-center justify-center text-center px-4 md:px-16 lg:px-24 xl:px-40 pt-16 pb-10">
          <div className="fade-in-up flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-8 glass-card" style={{ color: 'var(--accent-cyan)' }}>
            <span className="w-2 h-2 rounded-full inline-block" style={{ background: 'var(--accent-cyan)', boxShadow: '0 0 6px var(--accent-cyan)' }}></span>
            AI-Powered Resume Builder
          </div>

          <h1 className="fade-in-up fade-delay-1 text-5xl md:text-6xl lg:text-7xl font-bold leading-tight max-w-4xl" style={{ fontFamily: 'Syne, sans-serif', color: 'var(--text-primary)' }}>
            Build Resumes That{' '}
            <span className="text-gradient">Get You Hired</span>
          </h1>

          <p className="fade-in-up fade-delay-2 mt-6 max-w-xl text-base md:text-lg leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            Create, edit and download professional resumes with AI-powered assistance. Stand out from the crowd with stunning templates.
          </p>

          <div className="fade-in-up fade-delay-3 flex flex-wrap items-center justify-center gap-4 mt-10">
            <Link to="/app" className="flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-white transition-all hover:opacity-90 hover:scale-105 active:scale-95" style={{ background: 'linear-gradient(135deg, #4f8fff, #00d4ff)', boxShadow: '0 0 30px rgba(79,143,255,0.4)' }}>
              Get Started Free
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </Link>
            <button className="flex items-center gap-2 px-7 py-3.5 rounded-xl font-medium transition-all hover:scale-105 glass-card" style={{ color: 'var(--text-muted)' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/></svg>
              Watch Demo
            </button>
          </div>

          <div className="fade-in-up fade-delay-3 flex items-center gap-8 mt-14 flex-wrap justify-center">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {["https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200","https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200","https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200","https://randomuser.me/api/portraits/men/75.jpg"].map((src, i) => (
                  <img key={i} src={src} alt="user" className="w-8 h-8 rounded-full object-cover border-2" style={{ borderColor: 'var(--bg-primary)' }} />
                ))}
              </div>
              <div className="text-left">
                <div className="flex gap-0.5">{Array(5).fill(0).map((_, i) => <svg key={i} width="12" height="12" viewBox="0 0 24 24" fill="#FFB800"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>)}</div>
                <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>10k+ users</p>
              </div>
            </div>
            <div className="h-8 w-px opacity-20" style={{ background: 'var(--accent-blue)' }}></div>
            <div><p className="font-bold text-xl text-gradient" style={{ fontFamily: 'Syne, sans-serif' }}>95%</p><p className="text-xs" style={{ color: 'var(--text-muted)' }}>Interview rate</p></div>
            <div className="h-8 w-px opacity-20" style={{ background: 'var(--accent-blue)' }}></div>
            <div><p className="font-bold text-xl text-gradient" style={{ fontFamily: 'Syne, sans-serif' }}>8+</p><p className="text-xs" style={{ color: 'var(--text-muted)' }}>Templates</p></div>
          </div>

          <p className="mt-16 text-sm" style={{ color: 'var(--text-muted)' }}>Trusted by professionals at</p>
          <div className="flex flex-wrap justify-center gap-8 mt-4 opacity-30 grayscale invert">
            {["https://saasly.prebuiltui.com/assets/companies-logo/microsoft.svg","https://saasly.prebuiltui.com/assets/companies-logo/instagram.svg","https://saasly.prebuiltui.com/assets/companies-logo/walmart.svg","https://saasly.prebuiltui.com/assets/companies-logo/framer.svg"].map((logo, i) => (
              <img key={i} src={logo} alt="brand" className="h-5 w-auto" />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;
