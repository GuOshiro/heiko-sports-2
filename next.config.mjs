/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      // Shopify CDN
      {
        protocol: 'https',
        hostname: 'cdn.shopify.com',
        pathname: '/s/files/**',
      },
      // Shopify Store
      {
        protocol: 'https',
        hostname: '*.myshopify.com',
      },
      // Vercel Blob (optional)
      {
        protocol: 'https',
        hostname: '*.public.blob.vercel-storage.com',
      },
    ],
  },
  // Enable React strict mode for better DX
  reactStrictMode: true,
  // Logging for fetches in dev
  logging: {
    fetches: {
      fullUrl: process.env.NODE_ENV === 'development',
    },
  },
}

export default nextConfig
