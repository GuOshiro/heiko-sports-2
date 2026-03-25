import type { Metadata } from 'next'
import { Hero }         from '@/components/sections/Hero'
import { Marquee }      from '@/components/sections/Marquee'
import { Categories }   from '@/components/sections/Categories'
import { ProductGrid }  from '@/components/sections/ProductGrid'
import { FeatureBanner } from '@/components/sections/FeatureBanner'
import { Newsletter }   from '@/components/sections/Newsletter'
import { getProducts, getCollections } from '@/lib/shopify'

// ISR — revalidate every 60 seconds
export const revalidate = 60

export const metadata: Metadata = {
  title: 'HEIKO SPORTS — 闘魂 Fighting Spirit',
}

// ── Brand strip (server component) ────────────────────────
function BrandStrip() {
  const perks = [
    { jp: '速', title: 'ENTREGA RÁPIDA',      desc: 'Frete grátis acima de R$299. Brasil todo em até 5 dias úteis.' },
    { jp: '質', title: 'QUALIDADE PREMIUM',   desc: 'Algodão 320g/m² com acabamento oversize estruturado.' },
    { jp: '限', title: 'EDIÇÕES LIMITADAS',   desc: 'Drops exclusivos que não se repetem. Cada kanji, uma estação.' },
    { jp: '誠', title: 'TROCA GARANTIDA',     desc: '30 dias para troca de tamanho. Sem burocracia.' },
  ]
  return (
    <div className="bg-brand-dark border-t border-brand-border grid grid-cols-2 lg:grid-cols-4 gap-px px-0">
      {perks.map(p => (
        <div
          key={p.jp}
          className="flex flex-col items-center text-center p-10 border border-brand-border hover:bg-white/[0.02] hover:border-brand-mid transition-all duration-300"
        >
          <span className="font-jp font-black text-[40px] text-brand-red mb-4">{p.jp}</span>
          <h4 className="font-head text-[17px] tracking-[2px] mb-2">{p.title}</h4>
          <p className="text-[12px] text-brand-muted leading-[1.7]">{p.desc}</p>
        </div>
      ))}
    </div>
  )
}

// ── Page ───────────────────────────────────────────────────
export default async function HomePage() {
  // Fetch data in parallel
  const [products, collections] = await Promise.all([
    getProducts({ first: 6, sortKey: 'CREATED_AT', reverse: true }).catch(() => []),
    getCollections(4).catch(() => []),
  ])

  const featuredProduct = products[0] ?? null

  return (
    <>
      <Hero featuredProduct={featuredProduct} />
      <Marquee />
      <Categories collections={collections} />
      <ProductGrid
        products={products}
        title="NOVOS DROPS"
        subtitle="Lançamentos"
        titleJp="新着商品"
      />
      <FeatureBanner />
      <BrandStrip />
      <Newsletter />
    </>
  )
}
