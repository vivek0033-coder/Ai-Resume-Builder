import Title from "./Title";

const features = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M12 2a10 10 0 1 0 10 10"/><path d="M12 6v6l4 2"/><circle cx="18" cy="6" r="3" fill="currentColor" stroke="none"/>
      </svg>
    ),
    color: '#4f8fff',
    title: 'AI Content Generation',
    desc: 'Let AI write compelling bullet points, summaries, and skill descriptions tailored to your target role.',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>
      </svg>
    ),
    color: '#00d4ff',
    title: '8+ Premium Templates',
    desc: 'Choose from ATS-optimized, modern, creative, and minimal resume templates built for every industry.',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>
      </svg>
    ),
    color: '#8b5cf6',
    title: 'One-Click PDF Export',
    desc: 'Download your resume as a polished PDF instantly, ready to send to recruiters.',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    color: '#10b981',
    title: 'ATS Optimized',
    desc: 'Every template is designed to pass Applicant Tracking Systems used by top companies worldwide.',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/>
      </svg>
    ),
    color: '#f59e0b',
    title: 'Real-time Preview',
    desc: 'See your resume update live as you type. What you see is exactly what gets exported.',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
    color: '#ec4899',
    title: 'Cloud Saved',
    desc: 'Your resumes are securely saved in the cloud. Access and edit them anytime from any device.',
  },
];

const Features = () => {
  return (
    <div id="features" className="py-20 px-4 md:px-16 lg:px-24 xl:px-40 scroll-mt-12" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium glass-card" style={{ color: 'var(--accent-blue)' }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
            Features
          </div>
        </div>
        <Title
          title="Everything You Need to Land the Job"
          description="Our platform packs powerful AI tools, beautiful templates, and smart export options to get you hired faster."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-4">
          {features.map((f, i) => (
            <div
              key={i}
              className="group glass-card rounded-2xl p-6 transition-all duration-300 hover:scale-[1.02] hover:border-opacity-40 cursor-default"
              style={{ '--feature-color': f.color }}
            >
              <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 transition-all group-hover:scale-110" style={{ background: `${f.color}18`, color: f.color }}>
                {f.icon}
              </div>
              <h3 className="font-bold text-base mb-2" style={{ fontFamily: 'Syne, sans-serif', color: 'var(--text-primary)' }}>{f.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Features;
