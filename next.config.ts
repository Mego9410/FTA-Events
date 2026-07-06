import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "static.wixstatic.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/buyersmasterclass/masterclass-directors",
        destination: "/buyersmasterclass/directors",
        permanent: true,
      },
      {
        source: "/book-now-1",
        destination: "/sellers-seminar/book-now",
        permanent: true,
      },
      {
        source: "/about",
        destination: "/buyersmasterclass/about",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
