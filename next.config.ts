import type { NextConfig } from "next";
import { OLD_REDIRECTS } from "./src/constants/oldUrls";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // three/examples (jsm) ships untranspiled ESM; let Next handle it.
  transpilePackages: ["three"],
  // Every address of the old site leads to its new page.
  async redirects() {
    return OLD_REDIRECTS;
  },
  // Static 3D assets and images: cached for a day, then served from cache while a fresh
  // copy is fetched in the background for up to a week. (Not content-hashed, so a long
  // "immutable" cache would keep showing an old model after it is replaced.)
  async headers() {
    const cache = [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }];
    return ["/models/:path*", "/draco/:path*", "/images/:path*", "/hdr/:path*"].map((source) => ({ source, headers: cache }));
  },
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2592000,
    // Sadguruji's portrait is served from skvna.org until a high-res original is supplied.
    remotePatterns: [{ protocol: "https", hostname: "www.skvna.org", pathname: "/assets/site/images/**" }],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
      // GLSL shader sources are imported as strings (see src/types/glsl.d.ts).
      "*.{glsl,vert,frag}": {
        loaders: ["raw-loader"],
        as: "*.js",
      },
    },
  },
};

export default nextConfig;
