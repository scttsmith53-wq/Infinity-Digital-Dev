/** @type {import('next').NextConfig} */
// www.infinitydigitaldev.com → apex is a 301 in middleware.ts.
// A permanent redirect in this file is a 308, so the host rule lives there.
//
// skipTrailingSlashRedirect lets middleware see /demos/breakthrough-fitness/
// before Next 308s it to the slashless path. middleware.ts sends both demo
// directory URLs to index.html, and restores the trailing-slash 308 for every
// other path. Amplify does not apply a beforeFiles rewrite to public files.
const nextConfig = {
  skipTrailingSlashRedirect: true,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'lh3.googleusercontent.com' },
    ],
  },
}

module.exports = nextConfig
