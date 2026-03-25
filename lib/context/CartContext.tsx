'use client'

// ============================================================
// Cart Context — Shopify Cart API + Zustand
// ============================================================
import { createContext, useContext, useEffect, useState, useCallback, ReactNode } from 'react'
import toast from 'react-hot-toast'
import type { Cart, CartItem } from '@/types/shopify'
import {
  createCart,
  addToCart,
  updateCartLine,
  removeFromCart,
  getCart,
} from '@/lib/shopify/client'

// ── State ─────────────────────────────────────────────────────
interface CartState {
  cart: Cart | null
  isLoading: boolean
  isOpen: boolean
  openCart: () => void
  closeCart: () => void
  toggleCart: () => void
  addItem: (merchandiseId: string, quantity?: number) => Promise<void>
  updateItem: (lineId: string, quantity: number) => Promise<void>
  removeItem: (lineId: string) => Promise<void>
}

const CartContext = createContext<CartState | null>(null)

const CART_ID_KEY = 'heiko-sports-cart-id'

// ── Provider ──────────────────────────────────────────────────
export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart]       = useState<Cart | null>(null)
  const [isLoading, setLoading] = useState(false)
  const [isOpen, setOpen]     = useState(false)

  // Restore cart from localStorage on mount
  useEffect(() => {
    const savedId = localStorage.getItem(CART_ID_KEY)
    if (!savedId) return

    getCart(savedId)
      .then(c => c && setCart(c))
      .catch(() => localStorage.removeItem(CART_ID_KEY))
  }, [])

  const saveCartId = (id: string) => localStorage.setItem(CART_ID_KEY, id)

  // ── Add Item ─────────────────────────────────────────────────
  const addItem = useCallback(async (merchandiseId: string, quantity = 1) => {
    setLoading(true)
    try {
      let updatedCart: Cart

      if (!cart) {
        updatedCart = await createCart([{ merchandiseId, quantity }])
        saveCartId(updatedCart.id)
      } else {
        updatedCart = await addToCart(cart.id, [{ merchandiseId, quantity }])
      }

      setCart(updatedCart)
      setOpen(true)
      toast.success('Adicionado ao carrinho!')
    } catch (err) {
      console.error(err)
      toast.error('Erro ao adicionar. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }, [cart])

  // ── Update Item ───────────────────────────────────────────────
  const updateItem = useCallback(async (lineId: string, quantity: number) => {
    if (!cart) return
    setLoading(true)
    try {
      const updatedCart = await updateCartLine(cart.id, [{ id: lineId, quantity }])
      setCart(updatedCart)
    } catch (err) {
      console.error(err)
      toast.error('Erro ao atualizar carrinho.')
    } finally {
      setLoading(false)
    }
  }, [cart])

  // ── Remove Item ───────────────────────────────────────────────
  const removeItem = useCallback(async (lineId: string) => {
    if (!cart) return
    setLoading(true)
    try {
      const updatedCart = await removeFromCart(cart.id, [lineId])
      setCart(updatedCart)
      toast.success('Item removido.')
    } catch (err) {
      console.error(err)
      toast.error('Erro ao remover item.')
    } finally {
      setLoading(false)
    }
  }, [cart])

  return (
    <CartContext.Provider value={{
      cart,
      isLoading,
      isOpen,
      openCart:   () => setOpen(true),
      closeCart:  () => setOpen(false),
      toggleCart: () => setOpen(o => !o),
      addItem,
      updateItem,
      removeItem,
    }}>
      {children}
    </CartContext.Provider>
  )
}

// ── Hook ───────────────────────────────────────────────────────
export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>')
  return ctx
}
