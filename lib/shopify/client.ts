// ============================================================
// Shopify Storefront API — HTTP Client
// ============================================================
import {
  ShopifyProduct,
  ShopifyCollection,
  ShopifyCart,
  Product,
  Collection,
  Cart,
  CartItem,
} from '@/types/shopify'

import {
  GET_PRODUCTS_QUERY,
  GET_PRODUCT_BY_HANDLE_QUERY,
  GET_COLLECTION_BY_HANDLE_QUERY,
  GET_COLLECTIONS_QUERY,
  CREATE_CART_MUTATION,
  ADD_TO_CART_MUTATION,
  UPDATE_CART_MUTATION,
  REMOVE_FROM_CART_MUTATION,
  GET_CART_QUERY,
  SEARCH_QUERY,
  PREDICTIVE_SEARCH_QUERY,
} from './queries'

// ── Config ────────────────────────────────────────────────────
const SHOPIFY_STORE_DOMAIN   = process.env.SHOPIFY_STORE_DOMAIN!
const SHOPIFY_STOREFRONT_TOKEN = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN!
const SHOPIFY_API_VERSION    = process.env.SHOPIFY_API_VERSION ?? '2024-07'

const endpoint = `https://${SHOPIFY_STORE_DOMAIN}/api/${SHOPIFY_API_VERSION}/graphql.json`

// ── Core Fetcher ──────────────────────────────────────────────
interface ShopifyResponse<T> {
  data: T
  errors?: { message: string; locations?: unknown }[]
}

async function shopifyFetch<T>(
  query: string,
  variables: Record<string, unknown> = {},
  // Pass cache options per-call
  cache: RequestCache = 'force-cache',
  tags: string[] = []
): Promise<T> {
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type':                   'application/json',
      'X-Shopify-Storefront-Access-Token': SHOPIFY_STOREFRONT_TOKEN,
    },
    body: JSON.stringify({ query, variables }),
    cache,
    next: tags.length ? { tags } : undefined,
  })

  if (!res.ok) {
    throw new Error(`Shopify API error: ${res.status} ${res.statusText}`)
  }

  const json: ShopifyResponse<T> = await res.json()

  if (json.errors?.length) {
    throw new Error(json.errors.map(e => e.message).join('\n'))
  }

  return json.data
}

// ── Normalizers ───────────────────────────────────────────────
function normalizeProduct(raw: ShopifyProduct): Product {
  const images = raw.images.edges.map(e => e.node)
  const variants = raw.variants.edges.map(e => e.node)
  const minPrice = parseFloat(raw.priceRange.minVariantPrice.amount)
  const compareAt = raw.compareAtPriceRange?.minVariantPrice?.amount
    ? parseFloat(raw.compareAtPriceRange.minVariantPrice.amount)
    : null

  return {
    id:              raw.id,
    handle:          raw.handle,
    title:           raw.title,
    description:     raw.description,
    descriptionHtml: raw.descriptionHtml,
    tags:            raw.tags,
    availableForSale: raw.availableForSale,
    price:           minPrice,
    compareAtPrice:  compareAt && compareAt > minPrice ? compareAt : null,
    currency:        raw.priceRange.minVariantPrice.currencyCode,
    images,
    variants,
    options:         raw.options,
    featuredImage:   images[0] ?? null,
    collections:     raw.collections.edges.map(e => e.node),
  }
}

function normalizeCollection(raw: ShopifyCollection): Collection {
  return {
    id:          raw.id,
    handle:      raw.handle,
    title:       raw.title,
    description: raw.description,
    image:       raw.image,
    products:    raw.products.edges.map(e => normalizeProduct(e.node)),
  }
}

function normalizeCart(raw: ShopifyCart): Cart {
  const items: CartItem[] = raw.lines.edges.map(({ node }) => {
    const variant = node.merchandise
    const image = variant.product.images.edges[0]?.node ?? null
    return {
      id:             variant.id,
      lineId:         node.id,
      quantity:       node.quantity,
      title:          variant.product.title,
      variantTitle:   variant.title,
      handle:         variant.product.handle,
      image,
      price:          parseFloat(node.cost.subtotalAmount.amount) / node.quantity,
      currency:       node.cost.subtotalAmount.currencyCode,
      selectedOptions: variant.selectedOptions,
    }
  })

  return {
    id:            raw.id,
    checkoutUrl:   raw.checkoutUrl,
    totalQuantity: raw.totalQuantity,
    items,
    subtotal: parseFloat(raw.cost.subtotalAmount.amount),
    total:    parseFloat(raw.cost.totalAmount.amount),
    currency: raw.cost.totalAmount.currencyCode,
  }
}

// ── Products ──────────────────────────────────────────────────
export async function getProducts(options: {
  first?: number
  after?: string
  sortKey?: string
  reverse?: boolean
  query?: string
} = {}): Promise<Product[]> {
  const data = await shopifyFetch<{
    products: { edges: { node: ShopifyProduct }[] }
  }>(
    GET_PRODUCTS_QUERY,
    { first: options.first ?? 12, ...options },
    'force-cache',
    ['products']
  )
  return data.products.edges.map(e => normalizeProduct(e.node))
}

export async function getProductByHandle(handle: string): Promise<Product | null> {
  const data = await shopifyFetch<{ product: ShopifyProduct | null }>(
    GET_PRODUCT_BY_HANDLE_QUERY,
    { handle },
    'force-cache',
    [`product-${handle}`]
  )
  return data.product ? normalizeProduct(data.product) : null
}

// ── Collections ───────────────────────────────────────────────
export async function getCollections(first = 10): Promise<Collection[]> {
  const data = await shopifyFetch<{
    collections: { edges: { node: ShopifyCollection }[] }
  }>(
    GET_COLLECTIONS_QUERY,
    { first },
    'force-cache',
    ['collections']
  )
  return data.collections.edges.map(e => normalizeCollection(e.node))
}

export async function getCollectionByHandle(
  handle: string,
  options: { first?: number; after?: string; sortKey?: string; reverse?: boolean } = {}
): Promise<Collection | null> {
  const data = await shopifyFetch<{ collection: ShopifyCollection | null }>(
    GET_COLLECTION_BY_HANDLE_QUERY,
    { handle, first: options.first ?? 12, ...options },
    'force-cache',
    [`collection-${handle}`]
  )
  return data.collection ? normalizeCollection(data.collection) : null
}

// ── Cart ──────────────────────────────────────────────────────
export async function createCart(lines: { merchandiseId: string; quantity: number }[] = []): Promise<Cart> {
  const data = await shopifyFetch<{
    cartCreate: { cart: ShopifyCart; userErrors: { field: string; message: string }[] }
  }>(CREATE_CART_MUTATION, { lines }, 'no-store')

  if (data.cartCreate.userErrors.length) {
    throw new Error(data.cartCreate.userErrors.map(e => e.message).join('\n'))
  }
  return normalizeCart(data.cartCreate.cart)
}

export async function addToCart(
  cartId: string,
  lines: { merchandiseId: string; quantity: number }[]
): Promise<Cart> {
  const data = await shopifyFetch<{
    cartLinesAdd: { cart: ShopifyCart; userErrors: { field: string; message: string }[] }
  }>(ADD_TO_CART_MUTATION, { cartId, lines }, 'no-store')

  if (data.cartLinesAdd.userErrors.length) {
    throw new Error(data.cartLinesAdd.userErrors.map(e => e.message).join('\n'))
  }
  return normalizeCart(data.cartLinesAdd.cart)
}

export async function updateCartLine(
  cartId: string,
  lines: { id: string; quantity: number }[]
): Promise<Cart> {
  const data = await shopifyFetch<{
    cartLinesUpdate: { cart: ShopifyCart; userErrors: { field: string; message: string }[] }
  }>(UPDATE_CART_MUTATION, { cartId, lines }, 'no-store')

  if (data.cartLinesUpdate.userErrors.length) {
    throw new Error(data.cartLinesUpdate.userErrors.map(e => e.message).join('\n'))
  }
  return normalizeCart(data.cartLinesUpdate.cart)
}

export async function removeFromCart(cartId: string, lineIds: string[]): Promise<Cart> {
  const data = await shopifyFetch<{
    cartLinesRemove: { cart: ShopifyCart; userErrors: { field: string; message: string }[] }
  }>(REMOVE_FROM_CART_MUTATION, { cartId, lineIds }, 'no-store')

  if (data.cartLinesRemove.userErrors.length) {
    throw new Error(data.cartLinesRemove.userErrors.map(e => e.message).join('\n'))
  }
  return normalizeCart(data.cartLinesRemove.cart)
}

export async function getCart(cartId: string): Promise<Cart | null> {
  const data = await shopifyFetch<{ cart: ShopifyCart | null }>(
    GET_CART_QUERY,
    { cartId },
    'no-store'
  )
  return data.cart ? normalizeCart(data.cart) : null
}

// ── Search ────────────────────────────────────────────────────
export async function searchProducts(query: string, first = 12): Promise<Product[]> {
  const data = await shopifyFetch<{
    search: { edges: { node: ShopifyProduct }[] }
  }>(SEARCH_QUERY, { query, first }, 'no-store')
  return data.search.edges.map(e => normalizeProduct(e.node))
}

export async function predictiveSearch(query: string): Promise<{
  products: Product[]
  collections: Collection[]
}> {
  const data = await shopifyFetch<{
    predictiveSearch: {
      products: ShopifyProduct[]
      collections: ShopifyCollection[]
    }
  }>(PREDICTIVE_SEARCH_QUERY, { query }, 'no-store')

  return {
    products:    data.predictiveSearch.products.map(normalizeProduct),
    collections: data.predictiveSearch.collections.map(normalizeCollection),
  }
}
