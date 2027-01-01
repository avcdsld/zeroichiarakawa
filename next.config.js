/** @type {import('next').NextConfig} */
const nextConfig = {
  // 記録に添える写真のぶん。Vercel の関数が受け取れる上限は 4.5MB。
  experimental: { serverActions: { bodySizeLimit: '4.5mb' } },
  async rewrites() {
    return {
      // beforeFiles runs ahead of the /works/[slug] dynamic route, so this
      // self-contained page (public/works/…​.html) wins that path. Unlisted.
      beforeFiles: [
        {
          source: '/works/executed-poetry-js-lounge',
          destination: '/works/executed-poetry-js-lounge.html',
        },
        // Self-contained viewer for the upgradeTo(Leviathan) performance.
        // Short top-level URL for the exhibition booklet's QR code.
        { source: '/leviathan', destination: '/leviathan.html' },
        { source: '/leviathan/about', destination: '/leviathan-about.html' },
        { source: '/leviathan/record', destination: '/leviathan-record.html' },
      ],
      // Clean URLs for self-contained static HTML pieces in public/diary/.
      // The [^.]+ guard skips paths with an extension (e.g. .png) so co-located
      // assets like OG images are served directly.
      afterFiles: [
        { source: '/diary/:slug([^.]+)', destination: '/diary/:slug.html' },
      ],
    };
  },
  async redirects() {
    return [
      // The home page is the works index; /activities was a placeholder whose
      // content the CV covers. Keep the old URLs reachable.
      { source: '/works', destination: '/', permanent: true },
      { source: '/activities', destination: '/cv', permanent: true },
      { source: '/activities/:slug', destination: '/cv', permanent: true },
    ];
  },
};

module.exports = nextConfig;
