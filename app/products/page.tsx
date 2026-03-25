import type { Metadata } from 'next'
import { Suspense } from 'react'
import { ProductCard } from '@/components/ui/ProductCard'
import { getProducts }  from '@/lib/shopify'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Produtos',
  description: 'Toda a coleção Heiko Sports — t-shirts, hoodies e peças limitadas com estampas japonesas.',
}

const SORT_OPTIONS = [
  { label: 'Mais Recentes',   value: 'CREATED_AT-desc' },
  { label: 'Preço: Menor',    value: 'PRICE-asc' },
  { label: 'Preço: Maior',    value: 'PRICE-desc' },
  { label: 'Mais Vendidos',   value: 'BEST_SELLING-desc' },
  { label: 'Relevância',      value: 'RELEVANCE-desc' },
]

interface PageProps {
  searchParams: Promise<{ sort?: string; q?: string; tag?: string }>
}

export default async function ProductsPage({ searchParams }: PageProps) {
  const params = await searchParams
  const [sortKey = 'CREATED_AT', reverse = 'true'] = (params.sort ?? 'CREATED_AT-desc').split('-')
  const query = params.q
  const tag   = params.tag

  const products = await getProducts({
    first:   24,
    sortKey,
    reverse: reverse === 'desc',
    query:   [query, tag ? `tag:${tag}` : ''].filter(Boolean).join(' ') || undefined,
  }).catch(() => [])

  return (
    <div className="min-h-screen bg-brand-black">
      {/* Hero header */}
      <div className="bg-brand-dark border-b border-brand-border px-6 lg:px-20 py-16">
        <p className="flex items-center gap-2.5 text-brand-red text-[10px] font-bold tracking-[4px] uppercase mb-4">
          <span className="w-5 h-px bg-brand-red" />Catálogo
        </p>
        <h1 className="font-head text-[clamp(48px,6vw,96px)] leading-[0.9] tracking-[1px]">
          TODOS OS<br/>PRODUTOS
          <span className="block font-jp text-brand-muted tracking-[6px] text-[0.5em] mt-2">全商品</span>
        </h1>
      </div>

      <div className="px-6 lg:px-20 py-10">
        {/* Filters bar */}
        <div className="flex items-center justify-between mb-8 flex-wrap gap-4 border-b border-brand-border pb-6">
          <p className="text-[13px] text-brand-muted">
            {products.length} produto{products.length !== 1 ? 's' : ''}
            {query && <span> para "<strong className="text-brand-white">{query}</strong>"</span>}
          </p>
          <div className="flex items-center gap-3">
            <span className="text-[11px] text-brand-muted uppercase tracking-[1px]">Ordenar:</span>
            {/* In a real app, this would be a client component with router.push */}
            <select
              className="bg-brand-card border border-brand-border text-brand-white text-[12px] px-4 py-2 rounded outline-none focus:border-brand-red cursor-pointer"
              defaultValue={params.sort ?? 'CREATED_AT-desc'}
            >
              {SORT_OPTIONS.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Tags filter */}
        <div className="flex gap-2 flex-wrap mb-8">
          {['Todos', 'novo', 'limitado', 'bestseller', 'tshirt', 'hoodie'].map(t => (
            <a
              key={t}
              href={t === 'Todos' ? '/products' : `/products?tag=${t}`}
              className={`px-4 py-2 text-[11px] font-semibold tracking-[1.5px] uppercase border rounded transition-all duration-300 ${
                (t === 'Todos' && !params.tag) || params.tag === t
                  ? 'border-brand-red text-brand-white bg-brand-red/8'
                  : 'border-brand-border text-brand-muted hover:border-brand-red hover:text-brand-white'
              }`}
            >
              {t}
            </a>
          ))}
        </div>

        {/* Grid */}
        {products.length > 0 ? (
          <Suspense fallback={<ProductGridSkeleton />}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product, i) => (
                <ProductCard key={product.id} product={product} priority={i < 4} />
              ))}
            </div>
          </Suspense>
        ) : (
          <div className="flex flex-col items-center justify-center py-32 gap-4 text-center">
            <span className="font-jp text-[80px] text-brand-border font-black leading-none">空</span>
            <p className="font-head text-2xl tracking-[2px] text-brand-muted">NENHUM PRODUTO ENCONTRADO</p>
            <a href="/products" className="text-brand-red text-[13px] underline mt-2">
              Ver todos os produtos
            </a>
          </div>
        )}
      </div>
    </div>
  )
}

function ProductGridSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="bg-brand-card border border-brand-border rounded-md animate-pulse">
          <div className="aspect-square bg-brand-border/30" />
          <div className="p-5 space-y-3">
            <div className="h-2 bg-brand-border/30 rounded w-1/2" />
            <div className="h-4 bg-brand-border/30 rounded w-3/4" />
            <div className="h-3 bg-brand-border/30 rounded w-1/3" />
          </div>
        </div>
      ))}
    </div>
  )
}
