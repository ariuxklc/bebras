import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Data is dynamic by default; opt into caching with "use cache".
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  // Type-check <Link href> and router.push() against real routes.
  typedRoutes: true,
  poweredByHeader: false,
  experimental: {
    // The project lives in a OneDrive folder. A restored dev cache served an
    // old stylesheet (grade colours missing), so `next dev` compiles fresh on
    // every start. The site is small enough that this costs a few seconds.
    turbopackFileSystemCacheForDev: false,
  },
  turbopack: {
    // Pin the project root so a stray lockfile in a parent folder isn't used.
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
