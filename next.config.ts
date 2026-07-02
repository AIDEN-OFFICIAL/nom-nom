import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  async redirects() {
    return [
      {
        source: '/register',
        destination: '/signup',
        permanent: true, // Tells browsers and search engines this is a permanent redirect
      },
      {
        source: '/login',
        destination: '/signin',
        permanent: true,
      },
    ]
  },
};

export default nextConfig;
