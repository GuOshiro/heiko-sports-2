'use client'

import { useEffect } from 'react'
import Image from 'next/image'
import { useCart } from '@/lib/context/CartContext'
import { formatPrice, cn } from '@/lib/utils'

export function CartDrawer() {
  const { cart, isOpen, closeCart, updateItem, removeItem, isLoading } = useCart()

  // Lock scroll when open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  return (
    <>
      {/* Overlay */}
      <div
        className={cn(
          'fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm transition-opacity duration-300',
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        )}
        onClick={closeCart}
      />

      {/* Drawer */}
      <aside
        className={cn(
          'fixed top-0 right-0 bottom-0 z-[70] w-full max-w-[420px] bg-brand-dark border-l border-brand-border flex flex-col',
          'transition-transform duration-400 ease-brand',
          isOpen ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-brand-border">
          <div>
            <h2 className="font-head text-xl tracking-[3px]">CARRINHO</h2>
            {cart && cart.totalQuantity > 0 && (
              <p className="text-[11px] text-brand-muted tracking-[1px] mt-0.5">
                {cart.totalQuantity} {cart.totalQuantity === 1 ? 'item' : 'itens'}
              </p>
            )}
          </div>
          <button
            onClick={closeCart}
            className="w-9 h-9 border border-brand-border rounded flex items-center justify-center text-brand-muted hover:border-brand-red hover:text-brand-red transition-all duration-300"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {!cart || cart.items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center gap-4 text-center">
              <span className="font-jp text-[80px] text-brand-border font-black leading-none">空</span>
              <p className="font-head text-xl tracking-[2px] text-brand-muted">CARRINHO VAZIO</p>
              <p className="text-[13px] text-brand-muted/70">Adicione produtos para começar</p>
              <button
                onClick={closeCart}
                className="mt-4 bg-brand-red text-white px-8 py-3 text-[11px] font-bold tracking-[2px] uppercase rounded hover:bg-[#c01015] transition-colors"
              >
                Ver Produtos
              </button>
            </div>
          ) : (
            <ul className="flex flex-col gap-4">
              {cart.items.map(item => (
                <li
                  key={item.lineId}
                  className="flex gap-4 p-4 bg-brand-card border border-brand-border rounded-md"
                >
                  {/* Image */}
                  <div className="w-16 h-16 bg-brand-dark rounded flex items-center justify-center flex-shrink-0 overflow-hidden">
                    {item.image ? (
                      <Image
                        src={item.image.url}
                        alt={item.image.altText ?? item.title}
                        width={64}
                        height={64}
                        className="object-cover w-full h-full"
                      />
                    ) : (
                      <span className="font-jp text-2xl text-brand-red font-black">闘</span>
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p className="font-head text-[15px] tracking-[1px] truncate">{item.title}</p>
                    {item.variantTitle !== 'Default Title' && (
                      <p className="text-[11px] text-brand-muted mt-0.5">{item.variantTitle}</p>
                    )}
                    <p className="text-[11px] text-brand-muted mt-1">
                      {item.selectedOptions
                        .filter(o => o.name !== 'Title')
                        .map(o => `${o.name}: ${o.value}`)
                        .join(' · ')}
                    </p>

                    {/* Qty controls */}
                    <div className="flex items-center gap-3 mt-3">
                      <div className="flex items-center border border-brand-border rounded">
                        <button
                          onClick={() => item.quantity > 1
                            ? updateItem(item.lineId, item.quantity - 1)
                            : removeItem(item.lineId)
                          }
                          className="w-7 h-7 flex items-center justify-center text-brand-muted hover:text-brand-white transition-colors"
                          disabled={isLoading}
                        >
                          −
                        </button>
                        <span className="w-8 text-center text-[13px] font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => updateItem(item.lineId, item.quantity + 1)}
                          className="w-7 h-7 flex items-center justify-center text-brand-muted hover:text-brand-white transition-colors"
                          disabled={isLoading}
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.lineId)}
                        className="text-[10px] text-brand-red uppercase tracking-[1px] hover:underline"
                        disabled={isLoading}
                      >
                        Remover
                      </button>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="flex-shrink-0 text-right">
                    <p className="font-head text-[17px]">
                      {formatPrice(item.price * item.quantity, item.currency)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {cart && cart.items.length > 0 && (
          <div className="px-6 py-5 border-t border-brand-border space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-[12px] uppercase tracking-[1px] text-brand-muted">Subtotal</span>
              <span className="font-head text-[26px]">
                {formatPrice(cart.subtotal, cart.currency)}
              </span>
            </div>
            <p className="text-[11px] text-brand-muted">Frete calculado no checkout · Parcelamento sem juros</p>
            <a
              href={cart.checkoutUrl}
              className="w-full bg-brand-red text-white py-4 text-[12px] font-bold tracking-[3px] uppercase rounded flex items-center justify-center gap-2 hover:bg-[#c01015] transition-colors duration-300"
            >
              Finalizar Compra
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
            <button
              onClick={closeCart}
              className="w-full py-3 text-[11px] font-semibold tracking-[2px] uppercase text-brand-muted hover:text-brand-white transition-colors"
            >
              Continuar Comprando
            </button>
          </div>
        )}

        {/* Loading overlay */}
        {isLoading && (
          <div className="absolute inset-0 bg-brand-black/50 flex items-center justify-center z-10">
            <div className="w-8 h-8 border-2 border-brand-border border-t-brand-red rounded-full animate-spin" />
          </div>
        )}
      </aside>
    </>
  )
}
