/** @type {import('next').NextConfig} */
const isDev = process.env.NODE_ENV === "development";

const nextConfig = {
  // The site is deployed to GitHub Pages as a static export.
  output: "export",
  // Emit `/path/index.html` files so GitHub Pages serves clean URLs and
  // `public/admin/index.html` is reachable at `/admin/`.
  trailingSlash: true,
  images: {
    // Required for static export; also keeps existing Tina media working.
    unoptimized: true,
    domains: ["assets.tina.io"],
  },
  // The static export emits public/admin/index.html, which GitHub Pages serves
  // at /admin/. Next's dev server needs these rewrites to do the same. They are
  // omitted for production builds because static export ignores rewrites.
  ...(isDev
    ? {
        async rewrites() {
          return [
            { source: "/admin", destination: "/admin/index.html" },
            { source: "/admin/", destination: "/admin/index.html" },
          ];
        },
      }
    : {}),
};

module.exports = nextConfig;
