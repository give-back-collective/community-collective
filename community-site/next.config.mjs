/**
 * Static export for GitHub Pages (spec §11, §13: no backend, no accounts).
 *
 * On GitHub Pages this is a *project* site served under /community-collective,
 * so basePath/assetPrefix must match the repo name in production. Locally we
 * default to root ('') so `next dev` and previews work at localhost:3000.
 * The Pages workflow sets NEXT_PUBLIC_BASE_PATH=/community-collective.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath,
  assetPrefix: basePath || undefined,
  images: { unoptimized: true },
  trailingSlash: true,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
