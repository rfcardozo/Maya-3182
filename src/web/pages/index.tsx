import { useState } from "react";

const products = [
  {
    name: "BPC-157 Oral Capsules",
    description: "The gut-healing peptide that actually works. Ideal for digestion, recovery, and tissue repair.",
    cta: "View Product",
  },
  {
    name: "GHK-Cu Serum",
    description: "Copper peptide for skin regeneration. Reduces fine lines, improves elasticity, backed by decades of research.",
    cta: "View Product",
  },
  {
    name: "Thymosin Alpha-1",
    description: "Immune modulation at the cellular level. Used clinically for immune support and chronic conditions.",
    cta: "View Product",
  },
  {
    name: "Epitalon",
    description: "The telomere peptide. May support longevity markers and healthy aging at the DNA level.",
    cta: "View Product",
  },
  {
    name: "Methylene Blue",
    description: "Mitochondrial enhancer for cognitive clarity. Pharmaceutical-grade, properly dosed.",
    cta: "View Product",
  },
  {
    name: "Starter Protocol Guide",
    description: "My complete guide to safe peptide use. Dosing, timing, sourcing, and what to avoid.",
    cta: "Get the Guide",
  },
];

const learningPoints = [
  "How peptides actually work in your body (no pseudoscience)",
  "Which peptides are worth your money — and which are overhyped",
  "Safe dosing protocols based on clinical research",
  "How to spot low-quality products and sketchy vendors",
  "Skincare ingredients that genuinely move the needle",
  "The basics of biohacking without the bro-science",
];

const trustPoints = [
  {
    title: "Research-First Selection",
    description: "Every product I recommend has clinical data or peer-reviewed research behind it. No theoretical claims.",
  },
  {
    title: "No Paid Sponsorships",
    description: "I'm not getting paid to recommend these. I share what I actually use or would give to my family.",
  },
  {
    title: "Transparent About Limitations",
    description: "If something doesn't have strong evidence, I'll tell you. I'd rather under-promise than mislead.",
  },
];

function Index() {
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[#0a0f14] text-[#e8e6e3] font-['Outfit',sans-serif]">
      {/* Custom styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
        
        .gradient-text {
          background: linear-gradient(135deg, #00d4aa 0%, #00a8cc 50%, #7c5cff 100%);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        
        .glow-border {
          position: relative;
        }
        
        .glow-border::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: inherit;
          padding: 1px;
          background: linear-gradient(135deg, #00d4aa33, #00a8cc22, #7c5cff33);
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
        }
        
        .hero-glow {
          background: radial-gradient(ellipse 80% 50% at 50% -20%, rgba(0, 212, 170, 0.15), transparent);
        }
        
        .card-hover {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        
        .card-hover:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 40px -12px rgba(0, 212, 170, 0.15);
        }
        
        .fade-in {
          animation: fadeIn 0.6s ease-out forwards;
        }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .stagger-1 { animation-delay: 0.1s; }
        .stagger-2 { animation-delay: 0.2s; }
        .stagger-3 { animation-delay: 0.3s; }
        .stagger-4 { animation-delay: 0.4s; }
      `}</style>

      {/* Hero Section */}
      <section className="hero-glow relative min-h-[90vh] flex flex-col justify-center px-6 py-16 md:px-12 lg:px-20">
        <div className="max-w-3xl mx-auto text-center">
          <div className="fade-in opacity-0">
            <span className="inline-block px-4 py-2 mb-6 text-xs font-medium tracking-widest uppercase text-[#00d4aa] border border-[#00d4aa33] rounded-full font-['JetBrains_Mono',monospace]">
              Education Before Everything
            </span>
          </div>
          
          <h1 className="fade-in opacity-0 stagger-1 text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-6">
            Peptides, Skincare & Biohacking —{" "}
            <span className="gradient-text">Without the BS</span>
          </h1>
          
          <p className="fade-in opacity-0 stagger-2 text-lg md:text-xl text-[#9ca3af] max-w-2xl mx-auto mb-10 leading-relaxed">
            You've seen the videos. You're curious but overwhelmed. I break down the research, 
            explain what actually works, and share exactly what I use — no sponsored content, no exaggerated claims.
          </p>
          
          <div className="fade-in opacity-0 stagger-3 flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#products"
              className="px-8 py-4 bg-gradient-to-r from-[#00d4aa] to-[#00a8cc] text-[#0a0f14] font-semibold rounded-lg hover:opacity-90 transition-opacity"
            >
              Browse My Recommendations
            </a>
            <a
              href="#learn"
              className="px-8 py-4 border border-[#2a3441] text-[#e8e6e3] font-medium rounded-lg hover:border-[#00d4aa55] hover:bg-[#00d4aa08] transition-all"
            >
              Start Learning
            </a>
          </div>
        </div>
        
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 -z-10 opacity-[0.03]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </section>

      {/* Authority Section */}
      <section className="px-6 py-20 md:px-12 lg:px-20 border-t border-[#1a2129]">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-start">
            <div className="flex-shrink-0">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#00d4aa33] to-[#7c5cff33] flex items-center justify-center">
                <svg className="w-10 h-10 text-[#00d4aa]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Why Listen to Me?
              </h2>
              <div className="space-y-4 text-[#9ca3af] leading-relaxed">
                <p>
                  I've spent years reading clinical studies, testing protocols on myself, and learning from 
                  researchers and practitioners in the longevity space. Not because I'm selling something — 
                  but because I'm genuinely obsessed with what works.
                </p>
                <p>
                  I've made expensive mistakes so you don't have to. Bought from sketchy vendors. 
                  Used incorrect dosing. Fell for marketing hype. Now I share everything I've learned 
                  so you can skip the trial-and-error phase.
                </p>
                <p className="text-[#e8e6e3] font-medium">
                  My goal is simple: help you make informed decisions about your health.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="learn" className="px-6 py-20 md:px-12 lg:px-20 bg-[#0d1219] border-t border-[#1a2129]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              What You'll Learn Here
            </h2>
            <p className="text-[#9ca3af] max-w-2xl mx-auto">
              No fluff. No pseudoscience. Just clear, practical information you can actually use.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-4">
            {learningPoints.map((point, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-5 rounded-xl glow-border bg-[#0a0f14] card-hover"
              >
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#00d4aa15] flex items-center justify-center mt-0.5">
                  <svg className="w-3.5 h-3.5 text-[#00d4aa]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="text-[#e8e6e3]">{point}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="px-6 py-20 md:px-12 lg:px-20 border-t border-[#1a2129]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Curated Recommendations
            </h2>
            <p className="text-[#9ca3af] max-w-2xl mx-auto">
              Products I personally use or have thoroughly researched. Quality matters — these vendors meet my standards.
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product, index) => (
              <div
                key={index}
                className="relative p-6 rounded-2xl glow-border bg-[#0d1219] card-hover cursor-pointer group"
                onMouseEnter={() => setHoveredProduct(index)}
                onMouseLeave={() => setHoveredProduct(null)}
              >
                <div className="mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#1a2129] to-[#0a0f14] flex items-center justify-center mb-4 group-hover:from-[#00d4aa15] group-hover:to-[#7c5cff15] transition-all">
                    <svg className="w-6 h-6 text-[#00d4aa]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-[#e8e6e3] mb-2">{product.name}</h3>
                  <p className="text-sm text-[#9ca3af] leading-relaxed">{product.description}</p>
                </div>
                <button className={`w-full py-3 rounded-lg font-medium text-sm transition-all ${
                  hoveredProduct === index
                    ? "bg-gradient-to-r from-[#00d4aa] to-[#00a8cc] text-[#0a0f14]"
                    : "bg-[#1a2129] text-[#e8e6e3]"
                }`}>
                  {product.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="px-6 py-20 md:px-12 lg:px-20 bg-[#0d1219] border-t border-[#1a2129]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              How I Choose What to Recommend
            </h2>
            <p className="text-[#9ca3af] max-w-2xl mx-auto">
              Transparency isn't a marketing angle — it's the only way to build real trust.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {trustPoints.map((point, index) => (
              <div key={index} className="text-center md:text-left">
                <div className="w-10 h-10 rounded-full bg-[#00d4aa15] flex items-center justify-center mx-auto md:mx-0 mb-4">
                  <span className="text-[#00d4aa] font-bold font-['JetBrains_Mono',monospace]">{index + 1}</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">{point.title}</h3>
                <p className="text-sm text-[#9ca3af] leading-relaxed">{point.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="px-6 py-20 md:px-12 lg:px-20 border-t border-[#1a2129]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Ready to Start Your Research?
          </h2>
          <p className="text-[#9ca3af] mb-8 max-w-xl mx-auto">
            Bookmark this page. Come back when you're ready. 
            The products aren't going anywhere — take your time to learn first.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#products"
              className="px-8 py-4 bg-gradient-to-r from-[#00d4aa] to-[#00a8cc] text-[#0a0f14] font-semibold rounded-lg hover:opacity-90 transition-opacity"
            >
              Explore Recommendations
            </a>
            <button
              onClick={() => {
                if (navigator.share) {
                  navigator.share({ title: document.title, url: window.location.href });
                } else {
                  navigator.clipboard.writeText(window.location.href);
                  alert("Link copied to clipboard!");
                }
              }}
              className="px-8 py-4 border border-[#2a3441] text-[#e8e6e3] font-medium rounded-lg hover:border-[#00d4aa55] hover:bg-[#00d4aa08] transition-all"
            >
              Save This Page
            </button>
          </div>
        </div>
      </section>

      {/* Disclaimer Section */}
      <section className="px-6 py-12 md:px-12 lg:px-20 border-t border-[#1a2129] bg-[#080b0f]">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-start gap-4 p-6 rounded-xl bg-[#0d1219] border border-[#1a2129]">
            <div className="flex-shrink-0">
              <svg className="w-5 h-5 text-[#f59e0b] mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[#f59e0b] mb-2">Educational Content Disclaimer</h3>
              <p className="text-sm text-[#9ca3af] leading-relaxed">
                Everything on this page is for educational purposes only. This is not medical advice. 
                I'm not a doctor, and I'm not your doctor. Before starting any new supplement, peptide, 
                or protocol, consult with a qualified healthcare professional who knows your health history. 
                What works for me may not work for you. Do your own research. Make informed decisions.
              </p>
            </div>
          </div>
          
          <p className="text-center text-xs text-[#4a5568] mt-8">
            © {new Date().getFullYear()} · Built with research, not hype
          </p>
        </div>
      </section>
    </div>
  );
}

export default Index;
