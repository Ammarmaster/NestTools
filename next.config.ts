import type { NextConfig } from "next";

// Full static export for Cloudflare Pages.
// Redirects and response headers live in public/_redirects and public/_headers,
// because `redirects()` / `headers()` are not supported with `output: 'export'`.
const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
