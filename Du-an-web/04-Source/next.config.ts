import type { NextConfig } from "next";

const CANONICAL_ORIGIN = "https://mekongsling.com";

// Baseline security headers for every response. Kept deliberately light (no
// strict CSP) so the hero video, Google Maps embed and Decap CMS keep working.
const SECURITY_HEADERS = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
];

const NOINDEX = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];

const nextConfig: NextConfig = {
  images: {
    // Allow the higher quality used by the certificate lightbox (default is [75]).
    qualities: [75, 92],
  },
  // Serve the Decap CMS admin (public/admin/index.html) at the clean /admin URL.
  async rewrites() {
    return [{ source: "/admin", destination: "/admin/index.html" }];
  },
  async headers() {
    return [
      { source: "/:path*", headers: SECURITY_HEADERS },
      { source: "/admin", headers: NOINDEX },
      { source: "/admin/:path*", headers: NOINDEX },
      { source: "/api/:path*", headers: NOINDEX },
    ];
  },
  // A full copy of the site on *.vercel.app looks like a cloned/phishing site to
  // web-filter vendors (FortiGuard). Send every production *.vercel.app alias to
  // the real domain. Preview deployments (VERCEL_ENV=preview) are untouched.
  // CMS login (OAuth) runs on mekongsling.com itself — see admin/config.yml base_url.
  async redirects() {
    if (process.env.VERCEL_ENV !== "production") return [];
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "(?<sub>.+)\\.vercel\\.app" }],
        destination: `${CANONICAL_ORIGIN}/:path*`,
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
