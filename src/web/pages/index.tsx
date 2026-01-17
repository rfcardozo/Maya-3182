const products = [
  {
    name: "BPC-157 Oral Capsules",
    description: "The gut-healing peptide that actually works. Great for digestion, recovery, and tissue repair.",
    cta: "Learn More",
  },
  {
    name: "GHK-Cu Serum",
    description: "Copper peptide for skin regeneration. Reduces fine lines and improves elasticity over time.",
    cta: "Learn More",
  },
  {
    name: "Thymosin Alpha-1",
    description: "Immune support at the cellular level. Clinically studied for chronic immune conditions.",
    cta: "Learn More",
  },
  {
    name: "Epitalon",
    description: "The telomere peptide. Research suggests support for longevity markers and healthy aging.",
    cta: "Learn More",
  },
  {
    name: "Methylene Blue",
    description: "Mitochondrial support for mental clarity. Pharmaceutical-grade, properly dosed.",
    cta: "Learn More",
  },
  {
    name: "Starter Protocol Guide",
    description: "My complete guide to safe peptide use. Dosing, timing, sourcing, and red flags to avoid.",
    cta: "Get the Guide",
  },
];

const learningPoints = [
  "How peptides actually work in your body",
  "Which peptides are worth it — and which are overhyped",
  "Safe dosing protocols based on clinical research",
  "How to spot low-quality products and sketchy vendors",
  "Skincare ingredients that genuinely make a difference",
  "Biohacking basics without the bro-science",
];

const trustPoints = [
  {
    title: "Research-First",
    description: "Every product I recommend has clinical data or peer-reviewed research behind it.",
  },
  {
    title: "No Sponsorships",
    description: "I'm not getting paid to recommend these. I share what I actually use.",
  },
  {
    title: "Full Transparency",
    description: "If something doesn't have strong evidence, I'll tell you. No exaggerations.",
  },
];

function Index() {
  return (
    <div className="min-h-screen bg-[#fafbfc] text-[#1a2632] font-['DM_Sans',sans-serif]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap');
        
        .accent-gradient {
          background: linear-gradient(135deg, #0d9488 0%, #0891b2 100%);
        }
        
        .subtle-grid {
          background-image: radial-gradient(circle at 1px 1px, #e2e8f0 1px, transparent 0);
          background-size: 32px 32px;
        }
        
        .card-lift {
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        
        .card-lift:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 24px -8px rgba(13, 148, 136, 0.15);
        }
      `}</style>

      {/* Hero Section */}
      <section className="relative px-5 pt-12 pb-16 md:px-10 lg:px-16 overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
            {/* Image - prominent on mobile */}
            <div className="flex-shrink-0 order-1 lg:order-2">
              <div className="relative">
                <div className="absolute inset-0 accent-gradient rounded-3xl blur-2xl opacity-20 scale-95" />
                <img
                  src="./influencer.png"
                  alt="Your trusted guide to peptides and skincare"
                  className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 object-cover object-top rounded-3xl shadow-lg"
                />
              </div>
            </div>
            
            {/* Content */}
            <div className="flex-1 text-center lg:text-left order-2 lg:order-1">
              <span className="inline-block px-4 py-2 mb-5 text-xs font-medium tracking-wide uppercase text-teal-700 bg-teal-50 rounded-full font-['Space_Mono',monospace]">
                Education First
              </span>
              
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight tracking-tight mb-5 text-[#0f172a]">
                Peptides & Skincare,
                <span className="block text-teal-600">Explained Simply</span>
              </h1>
              
              <p className="text-lg text-[#64748b] max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
                You've seen the videos. You're curious but overwhelmed. I break down the research, explain what actually works, and share what I personally use. No sponsorships. No hype.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                <a
                  href="#products"
                  className="px-7 py-3.5 accent-gradient text-white font-semibold rounded-xl hover:opacity-90 transition-opacity shadow-md shadow-teal-500/20"
                >
                  See My Recommendations
                </a>
                <a
                  href="#learn"
                  className="px-7 py-3.5 border border-[#e2e8f0] text-[#475569] font-medium rounded-xl hover:border-teal-300 hover:bg-teal-50/50 transition-all"
                >
                  Start Learning
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Authority Section */}
      <section className="px-5 py-16 md:px-10 lg:px-16 bg-white border-t border-[#f1f5f9]">
        <div className="max-w-3xl mx-auto">
          <div className="flex flex-col md:flex-row gap-6 md:gap-10 items-start">
            <div className="flex-shrink-0">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-teal-50 to-cyan-50 flex items-center justify-center border border-teal-100">
                <svg className="w-7 h-7 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-4 text-[#0f172a]">
                Why I Started This
              </h2>
              <div className="space-y-4 text-[#64748b] leading-relaxed">
                <p>
                  I've spent years reading clinical studies, testing protocols myself, and learning from researchers in the longevity space. Not to sell you something — but because I'm genuinely curious about what works.
                </p>
                <p>
                  I've made expensive mistakes so you don't have to. Bought from bad vendors. Used wrong doses. Got caught up in marketing claims. Now I share what I've learned so you can skip the guesswork.
                </p>
                <p className="text-[#0f172a] font-medium">
                  My goal: help you make informed decisions about your health.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="learn" className="px-5 py-16 md:px-10 lg:px-16 subtle-grid border-t border-[#f1f5f9]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold mb-3 text-[#0f172a]">
              What You'll Learn
            </h2>
            <p className="text-[#64748b] max-w-xl mx-auto">
              Clear, practical information. No pseudoscience. No fluff.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-3">
            {learningPoints.map((point, index) => (
              <div
                key={index}
                className="flex items-center gap-4 p-4 rounded-xl bg-white border border-[#f1f5f9] card-lift"
              >
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-teal-50 flex items-center justify-center">
                  <svg className="w-4 h-4 text-teal-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="text-[#334155]">{point}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="px-5 py-16 md:px-10 lg:px-16 bg-white border-t border-[#f1f5f9]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold mb-3 text-[#0f172a]">
              What I Recommend
            </h2>
            <p className="text-[#64748b] max-w-xl mx-auto">
              Products I personally use or have thoroughly vetted. Quality vendors only.
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {products.map((product, index) => (
              <div
                key={index}
                className="p-5 rounded-2xl bg-[#fafbfc] border border-[#f1f5f9] card-lift group"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-50 to-cyan-50 flex items-center justify-center mb-4 border border-teal-100 group-hover:from-teal-100 group-hover:to-cyan-100 transition-all">
                  <svg className="w-5 h-5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                  </svg>
                </div>
                <h3 className="text-base font-semibold text-[#0f172a] mb-2">{product.name}</h3>
                <p className="text-sm text-[#64748b] leading-relaxed mb-4">{product.description}</p>
                <button className="w-full py-2.5 rounded-lg font-medium text-sm bg-white border border-[#e2e8f0] text-[#475569] hover:border-teal-300 hover:text-teal-700 hover:bg-teal-50/50 transition-all">
                  {product.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="px-5 py-16 md:px-10 lg:px-16 border-t border-[#f1f5f9]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold mb-3 text-[#0f172a]">
              How I Choose Products
            </h2>
            <p className="text-[#64748b] max-w-xl mx-auto">
              Transparency isn't a marketing angle. It's the only way to build real trust.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {trustPoints.map((point, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 rounded-full bg-teal-50 flex items-center justify-center mx-auto mb-4 border border-teal-100">
                  <span className="text-teal-600 font-bold font-['Space_Mono',monospace]">{index + 1}</span>
                </div>
                <h3 className="text-lg font-semibold mb-2 text-[#0f172a]">{point.title}</h3>
                <p className="text-sm text-[#64748b] leading-relaxed">{point.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="px-5 py-16 md:px-10 lg:px-16 bg-gradient-to-br from-teal-50 to-cyan-50 border-t border-teal-100">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-[#0f172a]">
            Ready to Learn More?
          </h2>
          <p className="text-[#64748b] mb-8 leading-relaxed">
            Save this page and come back whenever you're ready. No pressure. No countdown timers. Just solid information when you need it.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="#products"
              className="px-7 py-3.5 accent-gradient text-white font-semibold rounded-xl hover:opacity-90 transition-opacity shadow-md shadow-teal-500/20"
            >
              Browse Products
            </a>
            <a
              href="#learn"
              className="px-7 py-3.5 bg-white border border-teal-200 text-teal-700 font-medium rounded-xl hover:bg-teal-50 transition-all"
            >
              Back to Top
            </a>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="px-5 py-10 md:px-10 lg:px-16 bg-white border-t border-[#f1f5f9]">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs text-[#94a3b8] leading-relaxed">
            <strong className="text-[#64748b]">Disclaimer:</strong> This content is for educational purposes only and is not medical advice. Always consult with a qualified healthcare provider before starting any new supplement or peptide protocol. Individual results may vary. I may earn a small commission from some product links at no extra cost to you.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-5 py-6 md:px-10 lg:px-16 border-t border-[#f1f5f9]">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-[#94a3b8]">
          <span>© 2024 · Built with care</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-teal-600 transition-colors">Privacy</a>
            <a href="#" className="hover:text-teal-600 transition-colors">Terms</a>
            <a href="#" className="hover:text-teal-600 transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Index;
