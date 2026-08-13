import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  // The Preview's browser origin (the platform proxy) differs from the dev
  // server host (sandbox ingress). '*' is not a valid value — list the real
  // hosts the dev server may be reached through.
  allowedDevOrigins: ['127.0.0.1', 'localhost', '*.e2b.app'],
};

export default nextConfig;
