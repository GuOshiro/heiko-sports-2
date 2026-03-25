import Link from 'next/link'
import Image from 'next/image'
import type { Product } from '@/types/shopify'
import { formatPrice } from '@/lib/utils'

interface HeroProps {
  featuredProduct?: Product | null
}

export function Hero({ featuredProduct }: HeroProps) {
  return (
    <section className="relative min-h-[calc(100vh-112px)] grid grid-cols-1 lg:grid-cols-2 overflow-hidden">
      {/* Background glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse 60% 80% at 70% 50%, rgba(224,21,26,0.07) 0%, transparent 60%)'
        }}/>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-center px-8 lg:px-20 py-20">
        {/* Tag */}
        <div className="inline-flex items-center gap-2.5 bg-brand-red/10 border border-brand-red/30 px-4 py-1.5 rounded-[2px] w-fit mb-7">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-red animate-pulse-dot" />
          <span className="text-brand-red text-[10px] font-bold tracking-[3px] uppercase">
            Nova Coleção 2025
          </span>
        </div>

        {/* Title */}
        <h1 className="font-head leading-[0.9] tracking-[-1px] mb-3" style={{ fontSize: 'clamp(64px, 8vw, 120px)' }}>
          FIGHT<br/>
          <span className="text-brand-red">SPIRIT</span>
        </h1>
        <p className="font-jp font-black text-brand-muted tracking-[6px] mb-6" style={{ fontSize: 'clamp(22px, 3vw, 40px)' }}>
          闘魂 · 相撲 · 悪
        </p>

        <p className="text-brand-muted text-[14px] leading-[1.8] max-w-[400px] mb-10">
          Estampas que carregam o peso da{' '}
          <strong className="text-brand-light">tradição japonesa</strong> e a intensidade do esporte.
          Cada peça é um manifesto. Vista o que você representa.
        </p>

        <div className="flex gap-4 flex-wrap">
          <Link
            href="/products"
            className="inline-flex items-center gap-2.5 bg-brand-red text-white px-9 py-4 text-[12px] font-bold tracking-[3px] uppercase rounded hover:bg-[#c01015] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(224,21,26,0.35)]"
          >
            Ver Coleção
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </Link>
          <Link
            href="/#lookbook"
            className="inline-flex items-center gap-2.5 bg-transparent text-brand-white px-9 py-4 text-[12px] font-bold tracking-[3px] uppercase border border-brand-mid rounded hover:border-brand-white hover:bg-white/4 transition-all duration-300 hover:-translate-y-0.5"
          >
            Lookbook
          </Link>
        </div>

        {/* Stats */}
        <div className="flex gap-10 mt-14 pt-10 border-t border-brand-border">
          {[
            { value: '100%', label: 'Algodão Premium' },
            { value: '3',    label: 'Drops por Ano' },
            { value: '5K+',  label: 'Atletas Vestidos' },
          ].map(s => (
            <div key={s.label}>
              <p className="font-head text-4xl tracking-[1px]">{s.value}</p>
              <p className="text-[10px] tracking-[2px] uppercase text-brand-muted mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Visual — featured product card or kanji deco */}
      <div className="relative hidden lg:flex items-center justify-center overflow-hidden bg-gradient-to-br from-brand-dark to-brand-black">
        {/* Kanji decoration */}
        <span className="absolute font-jp font-black text-[320px] text-white/[0.02] leading-none top-[-40px] right-[-60px] pointer-events-none select-none">
          闘
        </span>
        <span className="absolute font-jp font-black text-[200px] text-brand-red/[0.05] leading-none bottom-10 right-20 pointer-events-none select-none">
          魂
        </span>

        <div className="relative z-10 w-full max-w-[380px] mx-8">
          {/* Floating badge */}
          <div className="absolute -top-4 -right-4 w-16 h-16 bg-brand-gold rounded-full flex flex-col items-center justify-center font-black text-brand-black text-[11px] uppercase leading-[1.2] text-center z-20">
            DROP<br/>01
          </div>

          <div className="bg-brand-card border border-brand-border rounded-lg p-8 hover:-translate-y-1.5 transition-transform duration-300">
            {/* Product image or placeholder */}
            <div className="relative aspect-square bg-gradient-to-br from-brand-dark to-[#0d0d0d] rounded-md flex items-center justify-center mb-6 overflow-hidden">
              {featuredProduct?.featuredImage ? (
                <Image
                  src={featuredProduct.featuredImage.url}
                  alt={featuredProduct.title}
                  fill
                  className="object-contain p-4"
                  priority
                />
              ) : (
                <>
                  <span className="absolute font-jp font-black text-[140px] text-brand-red/[0.08] leading-none pointer-events-none select-none">
                    闘魂
                  </span>
                  <svg viewBox="0 0 300 300" className="relative z-10 w-[72%] h-[72%]" xmlns="http://www.w3.org/2000/svg">
                    <path d="M60,70 L30,110 L70,120 L65,260 L235,260 L230,120 L270,110 L240,70 L200,55 Q150,30 100,55 Z" fill="#1a1a1a" stroke="#333" strokeWidth="1.5"/>
                    <path d="M60,70 L30,110 L70,120 L75,90 Z" fill="#151515"/>
                    <path d="M240,70 L270,110 L230,120 L225,90 Z" fill="#151515"/>
                    <text x="150" y="185" fontFamily="serif" fontSize="54" fontWeight="900" fill="rgba(200,169,90,0.55)" textAnchor="middle" dominantBaseline="middle">闘魂</text>
                    <text x="150" y="237" fontFamily="sans-serif" fontSize="7" fill="rgba(255,255,255,0.15)" textAnchor="middle" letterSpacing="2">HEIKO SPORTS — SAM FERVOR 2025</text>
                  </svg>
                  <span className="absolute top-3 left-3 bg-brand-red text-white text-[9px] font-bold tracking-[1.5px] uppercase px-2.5 py-1 rounded-[2px]">
                    Novo
                  </span>
                </>
              )}
            </div>

            <h3 className="font-head text-[22px] tracking-[2px] mb-1">
              {featuredProduct?.title ?? 'TŌKON TEE'}
            </h3>
            <p className="text-[11px] text-brand-muted tracking-[2px] uppercase mb-4">
              闘魂 · Fighting Spirit
            </p>
            <div className="flex items-baseline gap-3">
              <span className="font-head text-[28px]">
                {featuredProduct
                  ? formatPrice(featuredProduct.price, featuredProduct.currency)
                  : 'R$ 189'}
              </span>
              {(featuredProduct?.compareAtPrice ?? null) && (
                <span className="text-[13px] text-brand-muted line-through">
                  {formatPrice(featuredProduct!.compareAtPrice!, featuredProduct!.currency)}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
