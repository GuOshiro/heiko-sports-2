import Link from 'next/link'

const FOOTER_LINKS = {
  Navegação: [
    { label: 'Novidades',    href: '/products?sort=newest' },
    { label: 'Coleções',     href: '/collections' },
    { label: 'Lookbook',     href: '/#lookbook' },
    { label: 'T-Shirts',     href: '/collections/t-shirts' },
    { label: 'Hoodies',      href: '/collections/hoodies' },
  ],
  Informações: [
    { label: 'Sobre a Heiko Sports', href: '/#sobre' },
    { label: 'Heiko Store',          href: 'https://www.heiko.store', external: true },
    { label: 'Guia de Tamanhos',     href: '/sizing' },
    { label: 'Trocas e Devoluções',  href: '/returns' },
    { label: 'Rastrear Pedido',      href: '/track' },
    { label: 'FAQ',                  href: '/faq' },
  ],
}

const SOCIAL_LINKS = [
  {
    label: 'Instagram',
    href: 'https://instagram.com',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="2" y="2" width="20" height="20" rx="5"/>
        <circle cx="12" cy="12" r="4"/>
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
      </svg>
    ),
  },
  {
    label: 'TikTok',
    href: 'https://tiktok.com',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V9.35a8.16 8.16 0 0 0 4.77 1.52V7.42a4.85 4.85 0 0 1-1-.73z"/>
      </svg>
    ),
  },
]

const PAYMENT_METHODS = ['PIX', 'VISA', 'MC', 'AMEX', 'BOLETO']

export function Footer() {
  return (
    <footer className="bg-brand-dark border-t border-brand-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-16 pb-8">
        {/* Top grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-brand-border">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 bg-brand-red flex items-center justify-center font-jp text-xl font-black text-white">
                闘
              </div>
              <div>
                <p className="font-head text-[18px] tracking-[3px]">HEIKO SPORTS</p>
                <p className="text-[9px] text-brand-muted tracking-[3px] uppercase mt-0.5">
                  Sub-marca Heiko · 平衡
                </p>
              </div>
            </Link>
            <p className="text-[13px] text-brand-muted leading-relaxed mb-5">
              Heiko Sports é a linha esportiva da Heiko Store. Nascemos para vestir o espírito de quem luta — dentro e fora do dojo.
            </p>
            <div className="flex gap-2">
              {SOCIAL_LINKS.map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 border border-brand-border rounded flex items-center justify-center text-brand-muted hover:border-brand-red hover:text-brand-red transition-all duration-300"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-head text-[15px] tracking-[2px] mb-5">{title}</h4>
              <ul className="space-y-3">
                {links.map(link => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      target={(link as { external?: boolean }).external ? '_blank' : undefined}
                      rel={(link as { external?: boolean }).external ? 'noopener noreferrer' : undefined}
                      className="text-[13px] text-brand-muted hover:text-brand-white transition-colors duration-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div>
            <h4 className="font-head text-[15px] tracking-[2px] mb-5">Contato</h4>
            <ul className="space-y-3">
              <li>
                <a href="mailto:sports@heiko.store" className="text-[13px] text-brand-muted hover:text-brand-white transition-colors">
                  sports@heiko.store
                </a>
              </li>
              <li className="text-[12px] text-brand-muted/60 mt-4">Seg–Sex · 9h–18h</li>
            </ul>

            {/* Newsletter mini */}
            <div className="mt-6">
              <p className="text-[11px] uppercase tracking-[2px] text-brand-muted mb-3">Newsletter</p>
              <form className="flex gap-2" >
                <input
                  type="email"
                  placeholder="seu@email.com"
                  className="flex-1 bg-brand-card border border-brand-border text-brand-white px-3 py-2 text-[12px] rounded outline-none focus:border-brand-red transition-colors"
                />
                <button
                  type="submit"
                  className="bg-brand-red text-white px-4 py-2 text-[11px] font-bold rounded hover:bg-[#c01015] transition-colors"
                >
                  OK
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-6">
          <div>
            <p className="text-[12px] text-brand-muted">
              © 2025 <span className="text-brand-red">HEIKO SPORTS</span> — Todos os direitos reservados.
            </p>
            <p className="text-[10px] text-brand-muted/40 mt-1">
              平衡 · 闘魂 · 魂 — Equilíbrio. Espírito de Luta. Alma.
            </p>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[10px] text-brand-muted">Pagamentos:</span>
            {PAYMENT_METHODS.map(m => (
              <span
                key={m}
                className="bg-brand-card border border-brand-border rounded px-2 py-1 text-[10px] font-bold text-brand-muted"
              >
                {m}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
