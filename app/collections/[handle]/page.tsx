import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { ProductCard }           from '@/components/ui/ProductCard'
import { getCollectionByHandle, getCollections } from '@/lib/shopify'

export const revalidate = 60

interface PageProps {
  params: Promise<{ handle: string }>
  searchParams: Promise<{ sort?: string }>
}

export async function generateStaticParams() {
  const collections = await getCollections(20).catch(() => [])
  return collections.map(c => ({ handle: c.handle }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { handle } = await params
  const collection = await getCollectionByHandle(handle).catch(() => null)
  if (!collection) return {}
  return {
    title:       collection.title,
    description: collection.description || `Coleção ${collection.title} — Heiko Sports`,
    openGraph: {
      images: collection.image ? [collection.image.url] : [],
    },
  }
}

export default async function CollectionPage({ params, searchParams }: PageProps) {
  const { handle } = await params
  const { sort }   = await searchParams

  const [sortKey = 'CREATED_AT', reverse = 'desc'] = (sort ?? 'CREATED_AT-desc').split('-')

  const collection = await getCollectionByHandle(handle, {
    first:   24,
    sortKey: sortKey as string,
    reverse: reverse === 'desc',
  }).catch(() => null)

  if (!collection) notFound()

  return (
    <div className="min-h-screen bg-brand-black">
      {/* Collection hero */}
      <div className="relative bg-brand-dark border-b border-brand-border overflow-hidden">
        {collection.image && (
          <Image
            src={collection.image.url}
            alt={collection.image.altText ?? collection.title}
            fill
            className="object-cover opacity-20"
          />
        )}
        <div className="relative z-10 px-6 lg:px-20 py-20">
          <p className="flex items-center gap-2.5 text-brand-red text-[10px] font-bold tracking-[4px] uppercase mb-4">
            <span className="w-5 h-px bg-brand-red" />Coleção
          </p>
          <h1 className="font-head text-[clamp(48px,7vw,100px)] leading-[0.9] tracking-[1px] mb-4">
            {collection.title}
          </h1>
          {collection.description && (
            <p className="text-brand-muted text-[14px] leading-[1.8] max-w-xl">
              {collection.description}
            </p>
          )}
        </div>
      </div>

      <div className="px-6 lg:px-20 py-12">
        {/* Controls */}
        <div className="flex items-center justify-between mb-8 border-b border-brand-border pb-6">
          <p className="text-[13px] text-brand-muted">
            {collection.products.length} produto{collection.products.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Products */}
        {collection.products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {collection.products.map((product, i) => (
              <ProductCard key={product.id} product={product} priority={i < 4} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-32 gap-4 text-center">
            <span className="font-jp text-[80px] text-brand-border font-black leading-none">空</span>
            <p className="font-head text-2xl tracking-[2px] text-brand-muted">EM BREVE</p>
          </div>
        )}
      </div>
    </div>
  )
}
