const SITE_ORIGIN = "https://growbrandz.com";

const URL_PATHS = [
  "/",
  "/about",
  "/our-approach",
  "/our-process",
  "/services",
  "/contact",
  "/blog",
  "/d2c-performance-marketing",
  "/d2c-whatsapp-marketing",
  "/d2c-influencer-marketing",
  "/ecommerce-marketing-agency",
  "/ecommerce-website-development",
  "/shopify-website-development",
  "/google-ads-agency",
  "/meta-ads-agency",
  "/social-media-marketing-agency",
  "/personal-branding-agency",
];

export async function handler() {
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...URL_PATHS.map(
      (path) => `  <url>\n    <loc>${SITE_ORIGIN}${path}</loc>\n  </url>`,
    ),
    "</urlset>",
    "",
  ].join("\n");

  return {
    statusCode: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
    body: xml,
  };
}
