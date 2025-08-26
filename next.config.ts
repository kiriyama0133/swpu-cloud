import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // / 重定向到 /home
  async redirects() {
    return [
      {
        source: '/',
        destination: '/home',
        permanent: true,
      },
    ]
  },
};

export default nextConfig;
