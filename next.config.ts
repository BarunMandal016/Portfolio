import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  experimental: {
    // shadcn imports from the "radix-ui" barrel; this bundles only the primitives actually used
    optimizePackageImports: ["radix-ui"],
  },
  distDir:"dist"
}

export default nextConfig
