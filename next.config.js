/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  optimizeFonts: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  distDir: 'build',
  images: {
    unoptimized: true, // Vercel Image Optimization bondho
    domains: ['admin.grameenkalyan.com', '127.0.0.1', 'admin-grameenkalyan.stitbd.app', 'res.cloudinary.com'],
  },
};

module.exports = nextConfig;