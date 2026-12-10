import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // three/examples (jsm) ships untranspiled ESM; let Next handle it.
  transpilePackages: ["three"],
  images: {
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
