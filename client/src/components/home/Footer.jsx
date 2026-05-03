const Footer = () => {
  const links = {
    Product: ['Home', 'Features', 'Templates', 'Pricing'],
    Resources: ['Blog', 'Docs', 'Community', 'About'],
    Legal: ['Privacy', 'Terms', 'Cookies'],
  };

  return (
    <footer className="px-6 md:px-16 lg:px-24 xl:px-40 py-16" style={{ background: 'var(--bg-primary)', borderTop: '1px solid var(--border-subtle)' }}>
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row justify-between gap-12">
          <div className="max-w-xs">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #4f8fff, #00d4ff)' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
              </div>
              <span className="font-bold text-lg text-gradient" style={{ fontFamily: 'Syne, sans-serif' }}>ResumeAI</span>
            </div>
            <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--text-muted)' }}>
              AI-powered resume builder that helps you land your dream job faster with stunning templates and smart content.
            </p>
            <div className="flex gap-3">
              {[
                { href: '#', icon: <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/> },
                { href: '#', icon: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></> },
                { href: '#', icon: <><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.74l7.73-8.835L1.254 2.25H8.08l4.261 5.635L18.244 2.25z"/></> },
              ].map((social, i) => (
                <a key={i} href={social.href} className="w-9 h-9 rounded-xl glass-card flex items-center justify-center transition-all hover:scale-110 hover:border-blue-500/40" style={{ color: 'var(--text-muted)' }}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">{social.icon}</svg>
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-12">
            {Object.entries(links).map(([section, items]) => (
              <div key={section}>
                <p className="font-semibold text-sm mb-4" style={{ fontFamily: 'Syne, sans-serif', color: 'var(--text-primary)' }}>{section}</p>
                <ul className="space-y-3">
                  {items.map((item) => (
                    <li key={item}><a href="/" className="text-sm transition-colors hover:text-blue-400" style={{ color: 'var(--text-muted)' }}>{item}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm" style={{ borderTop: '1px solid var(--border-subtle)', color: 'var(--text-muted)' }}>
          <p>© 2025 ResumeAI. All rights reserved.</p>
          <p>Built with ❤️ to help you get hired</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
