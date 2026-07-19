import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "media-assets.swiggy.com",
      },
    ],
  },

  async redirects() {
    return [
      {
        source: "/register",
        destination: "/signup",
        permanent: true, // Tells browsers and search engines this is a permanent redirect
      },
      {
        source: "/login",
        destination: "/signin",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
