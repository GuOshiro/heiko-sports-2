import Link from 'next/link'
import { ProductCard } from '@/components/ui/ProductCard'
import type { Product } from '@/types/shopify'

interface ProductGridProps {
  products: Product[]
  title?: string
  subtitle?: string
  titleJp?: string
  showViewAll?: boolean
  viewAllHref?: string
}

export function ProductGrid({
  products,
  title = 'NOVOS DROPS',
  subtitle = 'Lançamentos',
  titleJp = '新着商品',
  showViewAll = true,
  viewAllHref = '/products',
}: ProductGridProps) {
  return (
    <section id="produtos" className="bg-brand-black px-6 lg:px-20 py-24">
      {/* Header */}
      <div className="flex items-end justify-between mb-12 flex-wrap gap-5">
        <div>
          <p className="flex items-center gap-2.5 text-brand-red text-[10px] font-bold tracking-[4px] uppercase mb-4">
            <span className="w-5 h-px bg-brand-red" />{subtitle}
          </p>
          <h2 className="font-head leading-[0.95] tracking-[1px]" style={{ fontSize: 'clamp(40px, 5vw, 72px)' }}>
            {title}
            <span className="block font-jp font-black text-brand-muted tracking-[6px] mt-1" style={{ fontSize: '0.6em' }}>
              {titleJp}
            </span>
          </h2>
        </div>

        {/* Filter tabs — client component in real app */}
        <div className="flex gap-1 flex-wrap">
          {['Todos', 'T-Shirts', 'Hoodies', 'Limitados'].map((f, i) => (
            <button
              key={f}
              className={`px-4 py-2 text-[11px] font-semibold tracking-[1.5px] uppercase border rounded transition-all duration-300 ${
                i === 0
                  ? 'border-brand-red text-brand-white bg-brand-red/8'
                  : 'border-brand-border text-brand-muted hover:border-brand-red hover:text-brand-white hover:bg-brand-red/8'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, i) => (
            <ProductCard
              key={product.id}
              product={product}
              priority={i < 3}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-24 gap-4 text-center">
          <span className="font-jp text-[80px] text-brand-border font-black leading-none">空</span>
          <p className="font-head text-2xl tracking-[2px] text-brand-muted">EM BREVE</p>
          <p className="text-[13px] text-brand-muted/70 max-w-xs">
            Novos produtos chegando. Cadastre-se na newsletter para ser o primeiro a saber.
          </p>
        </div>
      )}

      {/* View all */}
      {showViewAll && products.length > 0 && (
        <div className="text-center mt-12">
          <Link
            href={viewAllHref}
            className="inline-flex items-center gap-2.5 bg-transparent text-brand-white px-9 py-4 text-[12px] font-bold tracking-[3px] uppercase border border-brand-mid rounded hover:border-brand-white hover:bg-white/4 transition-all duration-300"
          >
            Ver Todos os Produtos
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </Link>
        </div>
      )}
    </section>
  )
}
