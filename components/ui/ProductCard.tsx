'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useCart } from '@/lib/context/CartContext'
import { formatPrice, discountPercent, cn } from '@/lib/utils'
import type { Product } from '@/types/shopify'

interface ProductCardProps {
  product: Product
  className?: string
  priority?: boolean
}

export function ProductCard({ product, className, priority = false }: ProductCardProps) {
  const { addItem } = useCart()
  const [isWishlisted, setWishlisted] = useState(false)
  const [hoveredImage, setHoveredImage] = useState(0)
  const [adding, setAdding] = useState(false)

  const secondImage = product.images[1] ?? null
  const firstVariant = product.variants[0]
  const discount = discountPercent(product.price, product.compareAtPrice)

  const isNew = product.tags.includes('new') || product.tags.includes('novo')
  const isLimited = product.tags.includes('limited') || product.tags.includes('limitado')
  const isBestseller = product.tags.includes('bestseller')

  async function handleAddToCart() {
    if (!firstVariant) return
    setAdding(true)
    await addItem(firstVariant.id)
    setAdding(false)
  }

  return (
    <article
      className={cn(
        'group bg-brand-card border border-brand-border rounded-md overflow-hidden',
        'transition-all duration-300 hover:border-brand-mid hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(0,0,0,0.5)]',
        className
      )}
    >
      {/* Image */}
      <Link
        href={`/products/${product.handle}`}
        className="block relative aspect-square overflow-hidden bg-brand-dark"
        onMouseEnter={() => secondImage && setHoveredImage(1)}
        onMouseLeave={() => setHoveredImage(0)}
      >
        {product.featuredImage ? (
          <>
            <Image
              src={product.images[hoveredImage]?.url ?? product.featuredImage.url}
              alt={product.images[hoveredImage]?.altText ?? product.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              priority={priority}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          </>
        ) : (
          // Fallback kanji placeholder
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-brand-dark to-brand-black">
            <span className="font-jp text-[120px] font-black text-brand-border/50 leading-none">闘</span>
          </div>
        )}

        {/* Badge */}
        {(isNew || isLimited || isBestseller || discount > 0) && (
          <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
            {isNew && (
              <span className="bg-brand-red text-white text-[9px] font-bold tracking-[1.5px] uppercase px-2.5 py-1 rounded-[2px]">
                Novo
              </span>
            )}
            {isLimited && (
              <span className="bg-brand-gold text-brand-black text-[9px] font-bold tracking-[1.5px] uppercase px-2.5 py-1 rounded-[2px]">
                Limitado
              </span>
            )}
            {isBestseller && (
              <span className="bg-brand-white text-brand-black text-[9px] font-bold tracking-[1.5px] uppercase px-2.5 py-1 rounded-[2px]">
                Mais Vendido
              </span>
            )}
            {discount > 0 && (
              <span className="bg-brand-red text-white text-[9px] font-bold tracking-[1.5px] px-2.5 py-1 rounded-[2px]">
                -{discount}%
              </span>
            )}
          </div>
        )}

        {/* Quick actions (appear on hover) */}
        <div
          className={cn(
            'absolute bottom-0 left-0 right-0 flex gap-2 p-3',
            'bg-gradient-to-t from-black/90 to-transparent',
            'translate-y-full group-hover:translate-y-0 transition-transform duration-300'
          )}
        >
          <button
            onClick={e => { e.preventDefault(); handleAddToCart() }}
            disabled={!product.availableForSale || adding}
            className={cn(
              'flex-1 text-[11px] font-bold tracking-[2px] uppercase py-3 rounded text-center text-white transition-colors',
              product.availableForSale
                ? 'bg-brand-red hover:bg-[#c01015]'
                : 'bg-brand-mid cursor-not-allowed'
            )}
          >
            {!product.availableForSale ? 'Esgotado' : adding ? '...' : '+ Adicionar'}
          </button>
          <button
            onClick={e => { e.preventDefault(); setWishlisted(w => !w) }}
            className="w-11 h-11 bg-white/10 hover:bg-white/20 rounded flex items-center justify-center transition-colors"
          >
            <svg
              width="16" height="16" viewBox="0 0 24 24"
              fill={isWishlisted ? '#e0151a' : 'none'}
              stroke={isWishlisted ? '#e0151a' : 'white'}
              strokeWidth="1.8"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </button>
        </div>
      </Link>

      {/* Info */}
      <div className="p-5">
        <p className="text-[10px] text-brand-muted tracking-[2px] uppercase mb-1.5">
          {product.collections[0]?.title ?? 'Heiko Sports'}
        </p>
        <Link href={`/products/${product.handle}`}>
          <h3 className="font-head text-[20px] tracking-[1px] hover:text-brand-red transition-colors duration-200">
            {product.title}
          </h3>
        </Link>
        {product.tags.find(t => /[\u3000-\u9fff]/.test(t)) && (
          <p className="font-jp text-[12px] text-brand-muted tracking-[2px] mt-0.5">
            {product.tags.find(t => /[\u3000-\u9fff]/.test(t))}
          </p>
        )}

        <div className="flex items-center justify-between mt-4">
          <div className="flex items-baseline gap-2">
            <span className="font-head text-[22px]">
              {formatPrice(product.price, product.currency)}
            </span>
            {product.compareAtPrice && (
              <span className="text-[12px] text-brand-muted line-through">
                {formatPrice(product.compareAtPrice, product.currency)}
              </span>
            )}
          </div>

          {/* Size dots */}
          <div className="flex gap-1">
            {['P', 'M', 'G', 'GG'].map(size => (
              <span
                key={size}
                className="w-6 h-6 border border-brand-border rounded-[2px] text-[9px] font-semibold flex items-center justify-center text-brand-muted group-hover:border-brand-mid group-hover:text-brand-light transition-all duration-300"
              >
                {size}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}
