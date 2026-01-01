/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'prod.spline.design',
      },
      {
        protocol: 'https',
        hostname: '**.gnews.io',
      },
      {
        protocol: 'https',
        hostname: '**.googleusercontent.com',
      }
    ],
  },
  // Disable TypeScript errors during build for demo
  typescript: {
    ignoreBuildErrors: true,
  },
  // Disable ESLint during build for demo
  eslint: {
    ignoreDuringBuilds: true,
  }
}

module.exports = nextConfig