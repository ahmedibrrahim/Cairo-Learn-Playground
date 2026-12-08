import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // Lesson pictures are read from content/ by src/app/content-files.
  // Make sure those files are included when the site is deployed.
  outputFileTracingIncludes: {
    "/content-files/[...path]": ["./content/**/images/**"],
  },
  partialPrefetching: true,
  // Lesson addresses used to start with the pathway (/en/learn/intro/...).
  // They now start with the kit (/en/learn/cairo-robot-v1/...). This sends
  // old links, such as bookmarks, to the new address.
  async redirects() {
    return [
      {
        source: "/:locale(en|ar)/learn/intro/:path*",
        destination: "/:locale/learn/cairo-robot-v1/:path*",
        permanent: true,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

// Connects next-intl to Next.js. It finds src/i18n/request.ts automatically.
const withNextIntl = createNextIntlPlugin();

export default withNextIntl(nextConfig);
