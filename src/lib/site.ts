/**
 * The public address of the site, used in the sitemap and in link previews.
 * Vercel fills in its own address. With a custom domain, set
 * NEXT_PUBLIC_SITE_URL in the Vercel settings (for example https://name.com).
 */
const vercelAddress = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (vercelAddress ? `https://${vercelAddress}` : "http://localhost:3000");
