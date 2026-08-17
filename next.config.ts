import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  // The platform Preview serves this app under a path prefix on the tenant's
  // own domain; the sandbox exports EZY_BASE_PATH so assets and routes line up.
  basePath: process.env.EZY_BASE_PATH || undefined,

  // The Preview's browser origin (the platform proxy) differs from the dev
  // server host (sandbox ingress). '*' is not a valid value — list the real
  // hosts the dev server may be reached through.
  allowedDevOrigins: ['127.0.0.1', 'localhost', '*.e2b.app'],
};

export default nextConfig;
