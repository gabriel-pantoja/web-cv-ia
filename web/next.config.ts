import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  images: { unoptimized: true },
  // Sem isto, um package-lock.json fora do repositório confunde a detecção da raiz.
  turbopack: { root: import.meta.dirname },
};

export default nextConfig;
