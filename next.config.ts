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
  // Lesson addresses are now /en/learn/<kit>/<theme>/<mission>, e.g.
  // /en/learn/cairo-robot-v1/intro/e1-hello-robot. These rules send old
  // links, such as bookmarks, to the new address. They are temporary
  // redirects (permanent: false), so browsers don't remember them forever
  // while the addresses may still change.
  async redirects() {
    return [
      // The first addresses had only the pathway: /en/learn/intro/...
      {
        source: "/:locale(en|ar)/learn/intro/:path*",
        destination: "/:locale/learn/cairo-robot-v1/intro/:path*",
        permanent: false,
      },
      // Then the kit without the theme: /en/learn/cairo-robot-v1/e1-hello-robot/...
      // Only mission ids (e1-..., d1-..., i1-...) match, never theme ids.
      {
        source: "/:locale(en|ar)/learn/cairo-robot-v1/:project([edi]\\d+-[a-z0-9-]+)/:path*",
        destination: "/:locale/learn/cairo-robot-v1/intro/:project/:path*",
        permanent: false,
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
