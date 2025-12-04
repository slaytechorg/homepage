import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cloudflare Pages uses Next.js' default output
  // Do NOT set output: 'export' - that disables API routes
  
  // Optional: Skip static validation of env vars during build
  // This allows build to succeed even if NEXT_PUBLIC_* vars aren't set at build time
  experimental: {
    // Disable static page generation optimization for API routes
    // This is now handled by route segment config (runtime/dynamic exports)
  }
};

export default nextConfig;
