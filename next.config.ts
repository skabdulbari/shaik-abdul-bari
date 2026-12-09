import type { NextConfig } from 'next';

/**
 * GitHub Pages serves this repo at https://skabdulbari.github.io/shaikAbdul/,
 * so every URL needs the "/shaikAbdul" prefix (the "base path") in production.
 * - Local development (npm run dev) runs at http://localhost:3000/ with no prefix.
 * - The GitHub Actions workflow passes PAGES_BASE_PATH automatically, so this
 *   keeps working if you later add a custom domain (it becomes "").
 */
const isProd = process.env.NODE_ENV === 'production';
const basePath = process.env.PAGES_BASE_PATH ?? (isProd ? '/shaikAbdul' : '');

const nextConfig: NextConfig = {
  output: 'export', // build a plain static site into ./out (what GitHub Pages needs)
  basePath,
  trailingSlash: true,
  images: { unoptimized: true }, // GitHub Pages has no server to resize images
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
