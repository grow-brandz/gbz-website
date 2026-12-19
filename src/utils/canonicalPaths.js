const CANONICAL_PATHS = {
  "/blog/how-can-d2c-brands-increase-average-order-value-without-discounts-2":
    "/blog/how-can-d2c-brands-increase-average-order-value-without-discounts",
  "/blog/how-do-successful-d2c-brands-build-strong-online-communities-2":
    "/blog/how-do-successful-d2c-brands-build-strong-online-communities",
  "/blog/what-is-customer-lifetime-value-and-why-does-it-matter-for-d2c-brands-2":
    "/blog/what-is-customer-lifetime-value-and-why-does-it-matter-for-d2c-brands",
  "/blog/how-can-ecommerce-brands-improve-website-conversion-rates-2":
    "/blog/how-can-ecommerce-brands-improve-website-conversion-rates",
  "/blog/what-is-the-best-seo-strategy-for-ecommerce-websites-in-2026-2":
    "/blog/what-is-the-best-seo-strategy-for-ecommerce-websites-in-2026",
  "/blog/steps-to-increase-conversion-rates-on-a-d2c-website-2":
    "/blog/steps-to-increase-conversion-rates-on-a-d2c-website",
  "/blog/what-is-performance-marketing-and-how-does-it-work-2":
    "/blog/what-is-performance-marketing-and-how-does-it-work",
  "/blog/how-to-build-a-customer-journey-map-for-better-conversions-2":
    "/blog/how-to-build-a-customer-journey-map-for-better-conversions",
  "/blog/how-to-use-personalization-in-marketing-to-increase-sales-2":
    "/blog/how-to-use-personalization-in-marketing-to-increase-sales",
  "/blog/how-to-improve-landing-page-conversion-rate-for-online-brands-2":
    "/blog/how-to-improve-landing-page-conversion-rate-for-online-brands",
  "/blog/shopify-website-development": "/shopify-website-development",
  "/blog/ecommerce-performance-marketing": "/ecommerce-marketing-agency",
  "/blog/ecommerce-seo-services": "/ecommerce-marketing-agency",
};

export function getCanonicalPath(pathname) {
  return CANONICAL_PATHS[pathname] || pathname;
}
