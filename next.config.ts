import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'img.clerk.com',
      },
      {
        protocol: 'https',
        hostname: 'images.clerk.dev',
      },
      {
        protocol: "https",
        hostname: "cbflljeoiezwandhjqyw.supabase.co",
        port: "",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },

};

export default nextConfig;
