/** @type {import('next').NextConfig} */
// www.infinitydigitaldev.com → apex is a 301 in middleware.ts.
// A permanent redirect in this file is a 308, so the host rule lives there.
//
// The default trailing-slash redirect 308s /demos/breakthrough-fitness/ to the
// slashless path. From that URL the demo's relative assets (styles.css,
// images/hero.jpg, shop.html) resolve under /demos/ instead of the demo folder.
// skipTrailingSlashRedirect turns that redirect off. middleware.ts puts it back
// for every path except the demo directory, and redirects the slashless demo
// URL to the trailing-slash one. This rewrite then serves index.html there, so
// the browser URL still ends with / and those relative paths resolve.
const nextConfig = {
  skipTrailingSlashRedirect: true,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'lh3.googleusercontent.com' },
    ],
  },
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: '/demos/breakthrough-fitness',
          destination: '/demos/breakthrough-fitness/index.html',
        },
      ],
    }
  },
}

module.exports = nextConfig
