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
  // Every Vercel deployment gets its own *.vercel.app URL, and signing in from
  // one of those used to fail with "Invalid origin", so send them all to the
  // canonical host.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "^(?!pizzahub-sadman17\\.vercel\\.app$).+\\.vercel\\.app$",
          },
        ],
        destination: "https://pizzahub-sadman17.vercel.app/:path*",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
