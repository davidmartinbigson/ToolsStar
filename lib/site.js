// ── Central site config ──────────────────────────────────────────────────────
// Change SITE_URL to your real domain after deployment (used for SEO,
// canonical URLs, sitemap.xml and Open Graph tags).
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://toolsstars.com";
export const SITE_NAME = "Tools Stars";
export const SITE_TAGLINE = "Free Online Tools That Run in Your Browser";
export const SITE_DESCRIPTION =
  "Tools Stars offers free online tools — video compressor, image compressor, JPG & PNG compressor, AI background remover, AI image enhancer & upscaler, image resizer, converter and more. No sign-up, no uploads: everything runs 100% in your browser.";

// Public support address shown on the Contact page and in the footer.
export const SITE_EMAIL = process.env.NEXT_PUBLIC_SITE_EMAIL || "support@toolsstars.com";

// ── Monetisation & analytics (all optional, all env-driven) ─────────────────
// Nothing renders until the matching variable is set at build time, so the
// site keeps working (and stays free of layout shift) before approval.
export const ADSENSE_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT || ""; // ca-pub-XXXXXXXXXXXXXXXX
export const ADSENSE_PUBLISHER_ID = process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID || ""; // pub-XXXXXXXXXXXXXXXX
export const ADSENSE_SLOT = process.env.NEXT_PUBLIC_ADSENSE_SLOT || ""; // responsive unit slot id
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || ""; // G-XXXXXXXXXX
// Search Console ownership tag (HTML-tag method). Rendered as a meta tag in
// <head> when set; keep the value in the deploy environment, not in the repo.
export const GSC_VERIFICATION = process.env.NEXT_PUBLIC_GSC_VERIFICATION || "";

export const ADS_ENABLED = Boolean(ADSENSE_CLIENT);
export const ANALYTICS_ENABLED = Boolean(GA_ID);
// True when any optional (non-essential) processing exists that needs consent.
export const CONSENT_NEEDED = ADS_ENABLED || ANALYTICS_ENABLED;

// Third-party origins the tools fetch libraries from at runtime.
// Official social profiles — linked from the footer and declared in the
// Organization schema (sameAs) so search engines tie the brand together.
export const FACEBOOK_PAGE = "https://www.facebook.com/toolsstars/";

export const CDN_ORIGINS = ["https://esm.sh", "https://cdn.jsdelivr.net", "https://cdnjs.cloudflare.com", "https://huggingface.co"];
