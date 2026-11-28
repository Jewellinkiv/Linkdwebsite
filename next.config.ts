import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Marketing assets are optimized before publication. Serve them directly on
  // Pages, without requiring an Images binding from the previous hosting provider.
  images: { unoptimized: true },
};

export default nextConfig;
