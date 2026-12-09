/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  // Linting runs via `pnpm lint` (ESLint flat config); Next 13's built-in lint only supports .eslintrc.
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
};
