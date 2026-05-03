import Title from "./Title";

const cardsData = [
  { image: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200", name: "Arjun Sharma", handle: "@arjunsharma", text: "Got 3 interview calls within a week of using ResumeAI. The AI suggestions were spot on!" },
  { image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200", name: "Rahul Mehta", handle: "@rahulmehta", text: "The templates look so professional. My resume finally matches my skills!" },
  { image: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=200", name: "Priya Patel", handle: "@priyapatel", text: "Built my entire resume in 20 minutes. The AI content generation is incredible." },
  { image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200", name: "Neha Singh", handle: "@nehasingh", text: "ATS optimization really helped — I finally started hearing back from companies!" },
  { image: "https://randomuser.me/api/portraits/men/75.jpg", name: "Vikram Gupta", handle: "@vikramgupta", text: "Clean, fast, and the PDF export is pixel-perfect. Highly recommend!" },
  { image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=200", name: "Amit Kumar", handle: "@amitkumar", text: "Switched from Word to ResumeAI and never looked back. The cloud save feature is a lifesaver." },
];

const Card = ({ card }) => (
  <div className="glass-card rounded-2xl p-5 mx-3 w-72 shrink-0 hover:border-blue-500/30 transition-all duration-300">
    <div className="flex gap-3 items-center mb-3">
      <img className="w-10 h-10 rounded-full object-cover" src={card.image} alt={card.name} />
      <div>
        <p className="font-semibold text-sm" style={{ color: 'var(--text-primary)', fontFamily: 'Syne, sans-serif' }}>{card.name}</p>
        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{card.handle}</p>
      </div>
      <div className="ml-auto">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="#4f8fff"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.74l7.73-8.835L1.254 2.25H8.08l4.261 5.635L18.244 2.25z"/></svg>
      </div>
    </div>
    <div className="flex gap-0.5 mb-3">
      {Array(5).fill(0).map((_, i) => <svg key={i} width="11" height="11" viewBox="0 0 24 24" fill="#FFB800"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>)}
    </div>
    <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{card.text}</p>
  </div>
);

const Testimonials = () => {
  return (
    <div id="testimonials" className="py-20 overflow-hidden scroll-mt-12" style={{ background: 'var(--bg-primary)' }}>
      <div className="text-center mb-4 px-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium glass-card" style={{ color: 'var(--accent-cyan)' }}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/></svg>
          Testimonials
        </div>
      </div>
      <Title
        title="Loved by Job Seekers"
        description="Real reviews from real users who landed their dream jobs using ResumeAI."
      />

      <div className="relative mt-8">
        <div className="absolute left-0 top-0 h-full w-24 z-10 pointer-events-none" style={{ background: 'linear-gradient(to right, var(--bg-primary), transparent)' }}></div>
        <div className="marquee-inner flex min-w-[200%] py-3">
          {[...cardsData, ...cardsData].map((card, i) => <Card key={i} card={card} />)}
        </div>
        <div className="absolute right-0 top-0 h-full w-24 z-10 pointer-events-none" style={{ background: 'linear-gradient(to left, var(--bg-primary), transparent)' }}></div>
      </div>

      <div className="relative mt-2">
        <div className="absolute left-0 top-0 h-full w-24 z-10 pointer-events-none" style={{ background: 'linear-gradient(to right, var(--bg-primary), transparent)' }}></div>
        <div className="marquee-inner marquee-reverse flex min-w-[200%] py-3">
          {[...cardsData, ...cardsData].map((card, i) => <Card key={i} card={card} />)}
        </div>
        <div className="absolute right-0 top-0 h-full w-24 z-10 pointer-events-none" style={{ background: 'linear-gradient(to left, var(--bg-primary), transparent)' }}></div>
      </div>
    </div>
  );
};

export default Testimonials;
