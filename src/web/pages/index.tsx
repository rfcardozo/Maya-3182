const categories = [
  {
    name: "Injury Repair",
    product: "BPC-157 / TB-500 / KPV",
    benefit: "Reduces Inflammation, Tissue Regeneration, Gut Health",
    cta: "Check Product",
    icon: "✨",
  },
  {
    name: "Longevity",
    product: "MOTS-c / SS-31 / Epithalon / Thymosin",
    benefit: "Longevity & Mitochondrial Health",
    cta: "Check Product",
    icon: "🧬",
  },
  {
    name: "GH Boost",
    product: "CJC-1295 / Ipamorelin / Sermorelin / Tesamorelin / IGF-1 LR3 / GHRP-6",
    benefit: "Safe GH Pulse, Fat Loss, Sleep Quality, Mass Gain",
    cta: "Check Product",
    icon: "💫",
  },
  {
    name: "Hair Growth & Strength",
    product: "GHK-Cu Hair Serum",
    benefit: "Stimulates follicles, thickens strands",
    cta: "Check Product",
    icon: "🌱",
  },
  {
    name: "Metabolism & Fat Loss Support",
    product: "Retatrutide / Tirzepatide / Semaglutide",
    benefit: "Metabolic & Weight Loss",
    cta: "Check Product",
    icon: "⚡",
  },
];

function Index() {
  return (
    <div className="min-h-screen bg-[#fefefe] font-['Outfit',sans-serif]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Fraunces:wght@400;500;600;700&display=swap');
        
        .accent-gradient {
          background: linear-gradient(135deg, #0d9488 0%, #14b8a6 100%);
        }
        
        .glass-card {
          background: rgba(255, 255, 255, 0.8);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(13, 148, 136, 0.08);
        }
        
        .product-card {
          transition: all 0.2s ease;
        }
        
        .product-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 32px -8px rgba(13, 148, 136, 0.15);
        }
        
        .product-card:active {
          transform: scale(0.98);
        }
        
        .hero-glow {
          background: radial-gradient(ellipse at 50% 0%, rgba(20, 184, 166, 0.08) 0%, transparent 70%);
        }
      `}</style>

      <div className="hero-glow min-h-screen flex flex-col px-4 py-6 md:py-8 max-w-lg mx-auto">
        
        {/* Hero Section - Compact */}
        <header className="flex items-center gap-4 mb-6">
          <div className="relative flex-shrink-0">
            <div className="absolute inset-0 accent-gradient rounded-full blur-lg opacity-30 scale-90" />
            <img
              src="./influencer.png"
              alt="Maya - Bio-Active Skincare"
              className="relative w-16 h-16 md:w-20 md:h-20 object-cover object-top rounded-full ring-2 ring-white shadow-lg"
            />
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="text-xl md:text-2xl font-semibold text-[#0f172a] font-['Fraunces',serif] leading-tight">
              Maya
            </h1>
            <p className="text-sm text-[#64748b] leading-snug">
              Bio-Active Skincare
            </p>
          </div>
          <div className="flex-shrink-0">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-teal-700 bg-teal-50 rounded-full">
              <span className="w-1.5 h-1.5 bg-teal-500 rounded-full animate-pulse" />
              Live
            </span>
          </div>
        </header>

        {/* Value Prop - Single line */}
        <div className="text-center mb-5">
          <p className="text-[15px] text-[#475569] leading-relaxed">
            I filter the noise so you don't have to. Here's what actually works.
          </p>
          <a
            href="#injury-repair"
            className="inline-flex items-center gap-2 mt-3 px-5 py-2.5 text-sm font-medium text-white accent-gradient rounded-full shadow-md shadow-teal-500/20 hover:opacity-90 transition-opacity"
          >
            Shop Injury Repair
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </a>
        </div>

        {/* Product Categories - Main Focus */}
        <div className="flex-1 space-y-2.5">
          {categories.map((category, index) => (
            <a
              key={index}
              id={category.name === "Injury Repair" ? "injury-repair" : undefined}
              href="#"
              className="product-card block p-4 rounded-2xl bg-white border border-[#f1f5f9] hover:border-teal-200"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-gradient-to-br from-teal-50 to-emerald-50 flex items-center justify-center text-lg">
                  {category.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <h3 className="text-[13px] font-semibold text-[#0f172a] truncate">
                      {category.name}
                    </h3>
                  </div>
                  <p className="text-[11px] text-teal-600 font-medium mb-0.5 truncate">
                    {category.product}
                  </p>
                  <p className="text-[11px] text-[#94a3b8] truncate">
                    {category.benefit}
                  </p>
                </div>
                <div className="flex-shrink-0 flex items-center gap-1 text-teal-600">
                  <span className="text-[10px] font-medium hidden sm:inline">{category.cta}</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Trust Section - Compact */}
        <div className="mt-5 pt-4 border-t border-[#f1f5f9]">
          <div className="flex items-center justify-center gap-4 text-[10px] text-[#94a3b8] uppercase tracking-wide">
            <span className="flex items-center gap-1">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              Research-backed
            </span>
            <span className="flex items-center gap-1">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              No sponsors
            </span>
            <span className="flex items-center gap-1">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              What I use
            </span>
          </div>
        </div>

        {/* Save CTA */}
        <div className="mt-4 text-center">
          <button className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white accent-gradient rounded-full shadow-md shadow-teal-500/20 hover:opacity-90 transition-opacity">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
            Save this page
          </button>
        </div>

        {/* Disclaimer - Ultra Compact */}
        <footer className="mt-5 pt-3 border-t border-[#f1f5f9]">
          <p className="text-[9px] text-[#cbd5e1] text-center leading-relaxed">
            Educational content only. Not medical advice. Consult your doctor before starting any protocol. I may earn from links.
          </p>
        </footer>
      </div>
    </div>
  );
}

export default Index;
