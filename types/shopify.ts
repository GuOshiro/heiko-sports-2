// ============================================================
// Shopify Storefront API — TypeScript Types
// ============================================================

export interface ShopifyMoneyV2 {
  amount: string
  currencyCode: string
}

export interface ShopifyImage {
  id: string
  url: string
  altText: string | null
  width: number
  height: number
}

export interface ShopifyProductOption {
  id: string
  name: string
  values: string[]
}

export interface ShopifyProductVariant {
  id: string
  title: string
  availableForSale: boolean
  selectedOptions: { name: string; value: string }[]
  price: ShopifyMoneyV2
  compareAtPrice: ShopifyMoneyV2 | null
  image: ShopifyImage | null
  quantityAvailable: number
}

export interface ShopifyProduct {
  id: string
  handle: string
  title: string
  description: string
  descriptionHtml: string
  tags: string[]
  availableForSale: boolean
  priceRange: {
    minVariantPrice: ShopifyMoneyV2
    maxVariantPrice: ShopifyMoneyV2
  }
  compareAtPriceRange: {
    minVariantPrice: ShopifyMoneyV2
  }
  images: {
    edges: { node: ShopifyImage }[]
  }
  variants: {
    edges: { node: ShopifyProductVariant }[]
  }
  options: ShopifyProductOption[]
  collections: {
    edges: { node: { handle: string; title: string } }[]
  }
  metafield?: {
    value: string
    key: string
  } | null
}

export interface ShopifyCollection {
  id: string
  handle: string
  title: string
  description: string
  image: ShopifyImage | null
  products: {
    edges: { node: ShopifyProduct }[]
    pageInfo: {
      hasNextPage: boolean
      endCursor: string | null
    }
  }
}

// Cart Types
export interface ShopifyCartLine {
  id: string
  quantity: number
  merchandise: {
    id: string
    title: string
    selectedOptions: { name: string; value: string }[]
    product: {
      id: string
      handle: string
      title: string
      images: { edges: { node: ShopifyImage }[] }
    }
  }
  cost: {
    totalAmount: ShopifyMoneyV2
    subtotalAmount: ShopifyMoneyV2
  }
}

export interface ShopifyCart {
  id: string
  checkoutUrl: string
  totalQuantity: number
  lines: {
    edges: { node: ShopifyCartLine }[]
  }
  cost: {
    subtotalAmount: ShopifyMoneyV2
    totalAmount: ShopifyMoneyV2
    totalTaxAmount: ShopifyMoneyV2 | null
  }
}

// Normalized types (what the app actually uses)
export interface Product {
  id: string
  handle: string
  title: string
  description: string
  descriptionHtml: string
  tags: string[]
  availableForSale: boolean
  price: number
  compareAtPrice: number | null
  currency: string
  images: ShopifyImage[]
  variants: ShopifyProductVariant[]
  options: ShopifyProductOption[]
  featuredImage: ShopifyImage | null
  collections: { handle: string; title: string }[]
}

export interface Collection {
  id: string
  handle: string
  title: string
  description: string
  image: ShopifyImage | null
  products: Product[]
}

export interface CartItem {
  id: string
  lineId: string
  quantity: number
  title: string
  variantTitle: string
  handle: string
  image: ShopifyImage | null
  price: number
  currency: string
  selectedOptions: { name: string; value: string }[]
}

export interface Cart {
  id: string
  checkoutUrl: string
  totalQuantity: number
  items: CartItem[]
  subtotal: number
  total: number
  currency: string
}
