const isStaticExport = process.env.NEXT_STATIC_EXPORT === "true";

const SECURITY_HEADERS = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    root: __dirname,
  },
  productionBrowserSourceMaps: false,
  ...(isStaticExport ? { output: "export", distDir: "out" } : {}),
  trailingSlash: false,
  images: {
    unoptimized: true,
  },
  ...(!isStaticExport
    ? {
        async headers() {
          return [
            {
              source: "/(.*)",
              headers: SECURITY_HEADERS,
            },
          ];
        },
        async redirects() {
          return [
            {
              source: "/frameworks/inspectioniq",
              destination: "/products/inspectioniq",
              statusCode: 301,
            },
            {
              source: "/products",
              destination: "/products/inspectioniq",
              statusCode: 301,
            },
            {
              source: "/impact",
              destination: "/pedigree",
              statusCode: 301,
            },
            {
              source: "/founder-pedigree",
              destination: "/pedigree",
              statusCode: 301,
            },
            {
              source: "/legal",
              destination: "/legal/privacy-notice",
              statusCode: 301,
            },
            {
              source: "/privacy",
              destination: "/legal/privacy-notice",
              statusCode: 301,
            },
          ];
        },
      }
    : {}),
};

module.exports = nextConfig;
