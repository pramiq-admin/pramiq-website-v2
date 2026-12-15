const isStaticExport = process.env.NEXT_STATIC_EXPORT === "true";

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
