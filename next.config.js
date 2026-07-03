/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "whitecollarrealty.com",
        pathname: "/admin/assets/**",
      },
    ],
  },
};

module.exports = nextConfig;
