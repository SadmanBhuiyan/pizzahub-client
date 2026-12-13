/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "i.ibb.co" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "plus.unsplash.com" },
      { protocol: "http", hostname: "localhost" },
    ],
  },
  // Keep one canonical production host so auth cookies and CORS stay consistent.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "pizzahub-teal.vercel.app" }],
        destination: "https://pizzahub-sadman17.vercel.app/:path*",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
