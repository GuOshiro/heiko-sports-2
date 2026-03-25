'use client'

// NOTE: This is a Client Component because of useCart + useState for variant selection.
// In production you can split: server component fetches product, client component handles UI.

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useCart } from '@/lib/context/CartContext'
import { formatPrice, cn } from '@/lib/utils'
import type { Product, ShopifyProductVariant } from '@/types/shopify'

// ── The page is rendered as a Server Component wrapper that
//    passes product data to this client component. ──────────

interface ProductDetailProps {
  product: Product
}

export function ProductDetail({ product }: ProductDetailProps) {
  const { addItem } = useCart()
  const [selectedVariant, setSelectedVariant] = useState<ShopifyProductVariant>(
    product.variants[0]
  )
  const [selectedImage, setSelectedImage]     = useState(0)
  const [adding, setAdding]                   = useState(false)
  const [quantity, setQuantity]               = useState(1)

  // Build selected options map
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>(
    Object.fromEntries(
      product.variants[0]?.selectedOptions.map(o => [o.name, o.value]) ?? []
    )
  )

  function handleOptionChange(name: string, value: string) {
    const newOptions = { ...selectedOptions, [name]: value }
    setSelectedOptions(newOptions)

    // Find matching variant
    const match = product.variants.find(v =>
      v.selectedOptions.every(o => newOptions[o.name] === o.value)
    )
    if (match) setSelectedVariant(match)
  }

  async function handleAddToCart() {
    setAdding(true)
    await addItem(selectedVariant.id, quantity)
    setAdding(false)
  }

  const discount = selectedVariant.compareAtPrice
    ? Math.round((1 - parseFloat(selectedVariant.price.amount) / parseFloat(selectedVariant.compareAtPrice.amount)) * 100)
    : 0

  return (
    <div className="min-h-screen bg-brand-black">
      {/* Breadcrumb */}
      <div className="px-6 lg:px-20 py-5 border-b border-brand-border">
        <nav className="flex gap-2 text-[12px] text-brand-muted">
          <Link href="/" className="hover:text-brand-white transition-colors">Início</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-brand-white transition-colors">Produtos</Link>
          <span>/</span>
          <span className="text-brand-white">{product.title}</span>
        </nav>
      </div>

      <div className="px-6 lg:px-20 py-12 grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Images */}
        <div className="space-y-3">
          {/* Main image */}
          <div className="relative aspect-square bg-brand-dark rounded-md overflow-hidden">
            {product.images[selectedImage] ? (
              <Image
                src={product.images[selectedImage].url}
                alt={product.images[selectedImage].altText ?? product.title}
                fill
                className="object-contain p-8"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-jp text-[160px] font-black text-brand-border/30 leading-none">闘</span>
              </div>
            )}

            {discount > 0 && (
              <span className="absolute top-4 left-4 bg-brand-red text-white text-[11px] font-bold tracking-[1px] px-3 py-1.5 rounded-[2px]">
                -{discount}%
              </span>
            )}
          </div>

          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-1">
              {product.images.map((img, i) => (
                <button
                  key={img.id}
                  onClick={() => setSelectedImage(i)}
                  className={cn(
                    'relative w-20 h-20 flex-shrink-0 rounded bg-brand-dark border transition-all duration-200 overflow-hidden',
                    i === selectedImage ? 'border-brand-red' : 'border-brand-border hover:border-brand-mid'
                  )}
                >
                  <Image
                    src={img.url}
                    alt={img.altText ?? `View ${i + 1}`}
                    fill
                    className="object-contain p-2"
                    sizes="80px"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product info */}
        <div className="lg:py-4">
          {/* Tags */}
          <div className="flex gap-2 mb-4 flex-wrap">
            {product.tags.includes('novo') && (
              <span className="bg-brand-red text-white text-[9px] font-bold tracking-[1.5px] uppercase px-2.5 py-1 rounded-[2px]">Novo</span>
            )}
            {product.tags.includes('limitado') && (
              <span className="bg-brand-gold text-brand-black text-[9px] font-bold tracking-[1.5px] uppercase px-2.5 py-1 rounded-[2px]">Limitado</span>
            )}
            {product.collections[0] && (
              <Link
                href={`/collections/${product.collections[0].handle}`}
                className="bg-brand-card border border-brand-border text-brand-muted text-[9px] font-bold tracking-[1.5px] uppercase px-2.5 py-1 rounded-[2px] hover:border-brand-mid hover:text-brand-light transition-all"
              >
                {product.collections[0].title}
              </Link>
            )}
          </div>

          <h1 className="font-head text-[clamp(36px,4vw,56px)] leading-[0.95] tracking-[1px] mb-2">
            {product.title}
          </h1>

          {/* Price */}
          <div className="flex items-baseline gap-3 mb-8">
            <span className="font-head text-[32px]">
              {formatPrice(parseFloat(selectedVariant.price.amount), selectedVariant.price.currencyCode)}
            </span>
            {selectedVariant.compareAtPrice && (
              <span className="text-[16px] text-brand-muted line-through">
                {formatPrice(parseFloat(selectedVariant.compareAtPrice.amount), selectedVariant.compareAtPrice.currencyCode)}
              </span>
            )}
          </div>

          {/* Options (Size, Color, etc.) */}
          {product.options
            .filter(opt => opt.name !== 'Title')
            .map(opt => (
              <div key={opt.id} className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[12px] font-semibold uppercase tracking-[2px]">{opt.name}</span>
                  <span className="text-[12px] text-brand-muted">{selectedOptions[opt.name]}</span>
                </div>
                <div className="flex gap-2 flex-wrap">
                  {opt.values.map(val => {
                    const variantForOption = product.variants.find(v =>
                      v.selectedOptions.find(o => o.name === opt.name && o.value === val)
                    )
                    const available = variantForOption?.availableForSale ?? false
                    const selected  = selectedOptions[opt.name] === val

                    return (
                      <button
                        key={val}
                        onClick={() => available && handleOptionChange(opt.name, val)}
                        disabled={!available}
                        className={cn(
                          'min-w-[48px] h-10 px-3 border rounded text-[12px] font-semibold transition-all duration-200',
                          selected
                            ? 'border-brand-red text-brand-white bg-brand-red/10'
                            : available
                            ? 'border-brand-border text-brand-light hover:border-brand-mid'
                            : 'border-brand-border/40 text-brand-muted/40 cursor-not-allowed line-through'
                        )}
                      >
                        {val}
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}

          {/* Quantity */}
          <div className="mb-6">
            <span className="text-[12px] font-semibold uppercase tracking-[2px] block mb-3">Quantidade</span>
            <div className="flex items-center border border-brand-border rounded w-fit">
              <button
                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                className="w-10 h-10 flex items-center justify-center text-brand-muted hover:text-brand-white transition-colors"
              >
                −
              </button>
              <span className="w-10 text-center font-semibold">{quantity}</span>
              <button
                onClick={() => setQuantity(q => q + 1)}
                className="w-10 h-10 flex items-center justify-center text-brand-muted hover:text-brand-white transition-colors"
              >
                +
              </button>
            </div>
          </div>

          {/* Add to cart */}
          <div className="flex gap-3 mb-8">
            <button
              onClick={handleAddToCart}
              disabled={!selectedVariant.availableForSale || adding}
              className={cn(
                'flex-1 py-4 text-[12px] font-bold tracking-[3px] uppercase rounded transition-all duration-300',
                selectedVariant.availableForSale
                  ? 'bg-brand-red text-white hover:bg-[#c01015] hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(224,21,26,0.35)]'
                  : 'bg-brand-border text-brand-muted cursor-not-allowed'
              )}
            >
              {!selectedVariant.availableForSale ? 'Esgotado' : adding ? 'Adicionando...' : 'Adicionar ao Carrinho'}
            </button>
            <button className="w-14 h-14 border border-brand-border rounded flex items-center justify-center text-brand-muted hover:border-brand-red hover:text-brand-red transition-all duration-300">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            </button>
          </div>

          {/* Checkout direct link */}
          <a
            href={`https://${process.env.NEXT_PUBLIC_SHOPIFY_DOMAIN}/cart/add?id=${selectedVariant.id}&quantity=${quantity}`}
            className="w-full border border-brand-border py-4 text-[12px] font-bold tracking-[3px] uppercase rounded flex items-center justify-center hover:border-brand-white transition-colors mb-8"
          >
            Comprar Agora
          </a>

          {/* Description */}
          {product.descriptionHtml && (
            <div
              className="prose prose-invert prose-sm max-w-none text-brand-muted border-t border-brand-border pt-6"
              dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
            />
          )}

          {/* Tags display */}
          {product.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-6 pt-6 border-t border-brand-border">
              {product.tags.map(tag => (
                <Link
                  key={tag}
                  href={`/products?tag=${tag}`}
                  className="text-[10px] text-brand-muted border border-brand-border px-2.5 py-1 rounded hover:text-brand-white hover:border-brand-mid transition-all"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// ── Default export: Server Component wrapper ───────────────
// app/products/[handle]/page.tsx server component part
import { getProductByHandle, getProducts } from '@/lib/shopify'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'

interface PageProps {
  params: Promise<{ handle: string }>
}

export async function generateStaticParams() {
  const products = await getProducts({ first: 50 }).catch(() => [])
  return products.map(p => ({ handle: p.handle }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { handle } = await params
  const product = await getProductByHandle(handle).catch(() => null)
  if (!product) return {}
  return {
    title:       product.title,
    description: product.description.slice(0, 160),
    openGraph: {
      images: product.featuredImage ? [product.featuredImage.url] : [],
    },
  }
}

export default async function ProductPage({ params }: PageProps) {
  const { handle } = await params
  const product = await getProductByHandle(handle).catch(() => null)
  if (!product) notFound()
  return <ProductDetail product={product} />
}
