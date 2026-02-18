import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'api.qrserver.com',
      },
      {
        protocol: 'https',
        hostname: 's2.coinmarketcap.com',
        pathname: '/static/img/coins/64x64/**', // optional but recommended
      },
      {
        protocol: 'https',
        hostname: 'apis.openseacap.com',
      },
            {
        protocol: 'http',
        hostname: 'localhost',
        port: '5000', // required for localhost with port
      }
    ]
  }
};

export default nextConfig;
