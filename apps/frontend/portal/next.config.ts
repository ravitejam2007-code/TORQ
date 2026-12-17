import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@torq/config', '@torq/contracts', '@torq/shared'],
};

export default nextConfig;
