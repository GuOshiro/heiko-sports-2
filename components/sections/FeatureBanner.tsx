import Link from 'next/link'

const FEATURES = [
  '100% algodão pesado 320g/m² — pesa como uma promessa',
  'Estampas oversize DTF de alta resolução sem desbotamento',
  'Modelagem estruturada com ombreiras reforçadas',
  'Drop seasons: edições limitadas, nunca reimpressas',
  'Sub-marca da Heiko — mesma qualidade, identidade esportiva',
]

export function FeatureBanner() {
  return (
    <section
      id="sobre"
      className="bg-brand-dark border-y border-brand-border px-6 lg:px-20 py-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
    >
      {/* Content */}
      <div>
        <p className="flex items-center gap-2.5 text-brand-red text-[10px] font-bold tracking-[4px] uppercase mb-6">
          <span className="w-5 h-px bg-brand-red" />Nossa Filosofia
        </p>

        <h2 className="font-head leading-[0.92] mb-6" style={{ fontSize: 'clamp(40px, 5vw, 72px)' }}>
          VISTA O<br/>
          <span className="font-jp text-brand-red" style={{ fontSize: '0.7em' }}>闘魂</span><br/>
          QUE VOCÊ É
        </h2>

        <p className="text-brand-muted text-[14px] leading-[1.9] max-w-[460px] mb-8">
          A Heiko Sports nasceu do mesmo espírito combativo que move atletas, lutadores e aqueles que recusam a mediocridade. Cada estampa conta uma história. Cada kanji carrega um peso ancestral.
        </p>

        <ul className="space-y-3.5 mb-10">
          {FEATURES.map(feat => (
            <li key={feat} className="flex items-start gap-3.5 text-[13px] text-brand-light">
              <span className="w-6 h-6 bg-brand-red/10 border border-brand-red/20 flex items-center justify-center flex-shrink-0 font-jp text-brand-red font-black text-[11px] mt-0.5">
                闘
              </span>
              {feat}
            </li>
          ))}
        </ul>

        <Link
          href="/products"
          className="inline-flex items-center gap-2.5 bg-brand-red text-white px-9 py-4 text-[12px] font-bold tracking-[3px] uppercase rounded hover:bg-[#c01015] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(224,21,26,0.35)]"
        >
          Shop Now
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </Link>
      </div>

      {/* Visual — animated kanji card */}
      <div className="relative">
        <div className="bg-brand-card border border-brand-border rounded-lg p-12 text-center overflow-hidden relative">
          {/* Grid pattern */}
          <div
            className="absolute inset-0 opacity-100"
            style={{
              backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />

          <span
            className="block font-jp font-black leading-none mb-6 relative z-10"
            style={{
              fontSize: '200px',
              background: 'linear-gradient(135deg, #e0151a, #9b0e12)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            闘
          </span>
          <span className="block font-head text-[32px] tracking-[4px] relative z-10">TŌKON</span>
          <span className="block text-[12px] text-brand-muted tracking-[3px] uppercase mt-2 relative z-10">
            Fighting Spirit · 闘魂
          </span>
        </div>

        {/* Floating stat cards */}
        <div className="absolute -bottom-5 -left-5 bg-brand-card border border-brand-border rounded-lg px-5 py-4 shadow-xl">
          <p className="font-head text-[28px] text-brand-red">320g</p>
          <p className="text-[10px] text-brand-muted tracking-[1px] uppercase">Algodão Premium</p>
        </div>
        <div className="absolute -top-5 -right-5 bg-brand-card border border-brand-border rounded-lg px-5 py-4 shadow-xl">
          <p className="font-head text-[28px] text-brand-gold">DTF</p>
          <p className="text-[10px] text-brand-muted tracking-[1px] uppercase">Impressão HD</p>
        </div>
      </div>
    </section>
  )
}
