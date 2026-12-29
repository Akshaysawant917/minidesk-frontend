/** @type {import('next').NextConfig} */
const nextConfig = {
  // In local development, forward /api calls to the backend.
  async rewrites() {
    if (process.env.NODE_ENV !== "development") return [];

    return [
      {
        source: "/api/:path*",
        destination: "http://localhost:4000/api/:path*",
      },
    ];
  },
};

export default nextConfig;
