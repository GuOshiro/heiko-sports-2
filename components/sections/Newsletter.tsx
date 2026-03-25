'use client'

import { useState } from 'react'

const PERKS = [
  { icon: '🎁', title: '10% OFF no primeiro pedido', desc: 'Use o código enviado por e-mail no seu primeiro drop.' },
  { icon: '⚡', title: 'Acesso antecipado',          desc: 'Compre antes de todo mundo nos lançamentos de temporada.' },
  { icon: '🎌', title: 'Conteúdo exclusivo',          desc: 'Histórias por trás das estampas, kanji e a filosofia Heiko.' },
]

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('loading')
    // TODO: integrate with Klaviyo / Mailchimp / Shopify Email
    await new Promise(r => setTimeout(r, 1000))
    setStatus('success')
    setEmail('')
    setTimeout(() => setStatus('idle'), 4000)
  }

  return (
    <section className="bg-brand-black border-t border-brand-border px-6 lg:px-20 py-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      {/* Left */}
      <div className="relative">
        <p className="flex items-center gap-2.5 text-brand-red text-[10px] font-bold tracking-[4px] uppercase mb-5">
          <span className="w-5 h-px bg-brand-red" />Newsletter
        </p>
        <h2 className="font-head leading-[1] mb-4" style={{ fontSize: 'clamp(36px, 4vw, 60px)' }}>
          ENTRE NO<br/><span className="text-brand-red">DOJO</span>
        </h2>
        <p className="text-brand-muted text-[14px] leading-[1.8] max-w-[440px] mb-8">
          Seja o primeiro a saber dos novos drops, lançamentos exclusivos e promoções para quem veste o espírito Heiko Sports.
        </p>

        <form onSubmit={handleSubmit} className="flex gap-2 max-w-md">
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="seu@email.com"
            required
            disabled={status === 'loading' || status === 'success'}
            className="flex-1 bg-brand-card border border-brand-border text-brand-white placeholder:text-brand-muted px-5 py-4 text-[14px] rounded outline-none focus:border-brand-red transition-colors disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={status === 'loading' || status === 'success'}
            className="bg-brand-red text-white px-6 py-4 text-[11px] font-bold tracking-[2px] uppercase rounded hover:bg-[#c01015] transition-colors disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap"
          >
            {status === 'loading' ? '...' : status === 'success' ? '✓ Inscrito!' : 'Entrar'}
          </button>
        </form>
        <p className="text-[11px] text-brand-muted mt-3">
          Sem spam. Apenas drops que valem seu tempo.
        </p>
      </div>

      {/* Right — perks */}
      <div className="space-y-5">
        {PERKS.map(perk => (
          <div key={perk.title} className="flex items-start gap-4">
            <div className="w-11 h-11 bg-brand-red/8 border border-brand-red/20 rounded flex items-center justify-center text-[18px] flex-shrink-0">
              {perk.icon}
            </div>
            <div>
              <p className="font-semibold text-[14px] mb-1">{perk.title}</p>
              <p className="text-[12px] text-brand-muted leading-[1.6]">{perk.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
