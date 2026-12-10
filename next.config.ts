import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Kept empty on purpose: other files may read this value for image and file links.
  env: { NEXT_PUBLIC_BASE_PATH: '' },
};

export default nextConfig;