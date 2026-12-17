/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,

  // Enable experimental optimisations
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },

  // Compression
  compress: true,

  // Better error messages in production
  productionBrowserSourceMaps: false,
};

export default nextConfig;