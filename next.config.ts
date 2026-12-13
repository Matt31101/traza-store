import type { NextConfig } from "next";

/** Export estático para GitHub Pages: `STATIC_EXPORT=1 npm run build:pages`. */
const isStaticExport = process.env.STATIC_EXPORT === "1";
const pagesBasePath = "/traza-store";

const serverConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [390, 640, 768, 1024, 1280, 1536],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        source: "/fonts/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

const staticConfig: NextConfig = {
  output: "export",
  basePath: pagesBasePath,
  trailingSlash: true,
  images: { loader: "custom", loaderFile: "./src/lib/image-loader.ts" },
  env: {
    NEXT_PUBLIC_STATIC_DEMO: "true",
    NEXT_PUBLIC_SITE_URL: "https://matt31101.github.io",
    NEXT_PUBLIC_BASE_PATH: pagesBasePath,
  },
};

const nextConfig: NextConfig = {
  // Evita que Next tome C:\Users\Usuario como raíz por el lockfile suelto.
  outputFileTracingRoot: process.cwd(),
  poweredByHeader: false,
  reactStrictMode: true,
  ...(isStaticExport ? staticConfig : serverConfig),
};

export default nextConfig;
