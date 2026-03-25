'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useCart } from '@/lib/context/CartContext'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { label: 'Produtos',   href: '/products' },
  { label: 'Coleções',   href: '/collections' },
  { label: 'Lookbook',   href: '/#lookbook' },
  { label: 'Sobre',      href: '/#sobre' },
  { label: 'Heiko Store', href: 'https://www.heiko.store', external: true },
]

export function Navbar() {
  const { cart, toggleCart, isOpen } = useCart()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const itemCount = cart?.totalQuantity ?? 0

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <nav
        className={cn(
          'sticky top-0 z-50 h-[72px] flex items-center justify-between px-6 lg:px-10 transition-all duration-300',
          scrolled
            ? 'bg-brand-black/95 backdrop-blur-xl border-b border-brand-border shadow-lg shadow-black/40'
            : 'bg-brand-black border-b border-brand-border'
        )}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 flex-shrink-0">
          <div className="w-10 h-10 bg-brand-red flex items-center justify-center font-jp text-[18px] font-black text-white">
            闘
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-head text-[22px] tracking-[3px] text-brand-white">
              HEIKO SPORTS
            </span>
            <span className="text-[9px] tracking-[4px] text-brand-muted uppercase mt-[2px]">
              平衡 · Equilíbrio · Force
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <ul className="hidden lg:flex gap-8 list-none">
          {NAV_LINKS.map(link => (
            <li key={link.href}>
              <Link
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                className="text-[12px] font-semibold tracking-[2px] uppercase text-brand-light hover:text-brand-white transition-colors duration-300 relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-brand-red group-hover:w-full transition-all duration-300" />
              </Link>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Search */}
          <Link
            href="/search"
            className="w-10 h-10 hidden sm:flex items-center justify-center rounded text-brand-light hover:text-brand-white hover:bg-brand-border transition-all duration-300"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
          </Link>

          {/* Wishlist */}
          <button className="w-10 h-10 hidden sm:flex items-center justify-center rounded text-brand-light hover:text-brand-white hover:bg-brand-border transition-all duration-300">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </button>

          {/* Cart */}
          <button
            onClick={toggleCart}
            className="w-10 h-10 flex items-center justify-center rounded text-brand-light hover:text-brand-white hover:bg-brand-border transition-all duration-300 relative"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
            {itemCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-brand-red rounded-full text-[9px] font-bold flex items-center justify-center text-white">
                {itemCount > 9 ? '9+' : itemCount}
              </span>
            )}
          </button>

          {/* CTA */}
          <Link
            href="/products"
            className="hidden sm:inline-flex items-center gap-2 bg-brand-red text-white px-5 py-2.5 text-[11px] font-bold tracking-[2px] uppercase rounded hover:bg-[#c01015] transition-colors duration-300"
          >
            Shop Now
          </Link>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden w-10 h-10 flex items-center justify-center text-brand-light"
            onClick={() => setMobileOpen(o => !o)}
          >
            {mobileOpen
              ? <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              : <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
            }
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={cn(
          'lg:hidden fixed inset-0 z-40 bg-brand-black transition-opacity duration-300',
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        )}
        style={{ top: '72px' }}
      >
        <ul className="flex flex-col p-8 gap-6 list-none">
          {NAV_LINKS.map(link => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-head text-3xl tracking-[3px] uppercase text-brand-white block"
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li className="pt-4">
            <Link
              href="/products"
              onClick={() => setMobileOpen(false)}
              className="inline-flex bg-brand-red text-white px-8 py-4 text-[12px] font-bold tracking-[3px] uppercase rounded"
            >
              Shop Now
            </Link>
          </li>
        </ul>
      </div>
    </>
  )
}
