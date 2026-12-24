// Single source of truth for the site's public URL.
// When the new domain is live, set NEXT_PUBLIC_SITE_URL in Vercel (Production)
// to e.g. https://yourdomain.com and redeploy. Nothing else needs editing.
const FALLBACK_URL = "https://waqaszafar.vercel.app";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || FALLBACK_URL).replace(/\/+$/, "");
