const SITE_ORIGIN = "https://growbrandz.com";
const WORDPRESS_BLOGS =
  "https://lightpink-duck-532990.hostingersite.com/wp-json/growbrandz/v1/blogs";

const STATIC_URLS = [
  { path: "/", priority: "1.0", changefreq: "weekly" },
  { path: "/about", priority: "0.8", changefreq: "monthly" },
  { path: "/our-approach", priority: "0.8", changefreq: "monthly" },
  { path: "/our-process", priority: "0.8", changefreq: "monthly" },
  { path: "/services", priority: "0.9", changefreq: "monthly" },
  { path: "/d2c-performance-marketing", priority: "0.8", changefreq: "monthly" },
  { path: "/d2c-whatsapp-marketing", priority: "0.8", changefreq: "monthly" },
  { path: "/d2c-influencer-marketing", priority: "0.8", changefreq: "monthly" },
  { path: "/ecommerce-marketing-agency", priority: "0.8", changefreq: "monthly" },
  { path: "/ecommerce-website-development", priority: "0.8", changefreq: "monthly" },
  { path: "/shopify-website-development", priority: "0.8", changefreq: "monthly" },
  { path: "/blog", priority: "0.8", changefreq: "weekly" },
  { path: "/contact", priority: "0.7", changefreq: "yearly" },
];

function escapeXml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function buildUrlEntry({ loc, lastmod, changefreq, priority }) {
  const parts = [`    <loc>${escapeXml(loc)}</loc>`];
  if (lastmod) {
    parts.push(`    <lastmod>${escapeXml(lastmod)}</lastmod>`);
  }
  if (priority) {
    parts.push(`    <priority>${escapeXml(priority)}</priority>`);
  }
  if (changefreq) {
    parts.push(`    <changefreq>${escapeXml(changefreq)}</changefreq>`);
  }
  return `  <url>\n${parts.join("\n")}\n  </url>`;
}

async function fetchBlogSlugs() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);

  try {
    const response = await fetch(WORDPRESS_BLOGS, { signal: controller.signal });
    if (!response.ok) return [];
    const payload = await response.json();
    const list = Array.isArray(payload) ? payload : payload?.data || [];
    return list
      .filter((post) => post && typeof post.slug === "string" && post.slug.trim())
      .map((post) => ({
        slug: post.slug.trim(),
        date: typeof post.date === "string" ? post.date.trim() : "",
      }));
  } catch (error) {
    console.error("[Sitemap] Failed to fetch WordPress blogs:", error?.message || error);
    return [];
  } finally {
    clearTimeout(timer);
  }
}

export async function handler() {
  const blogs = await fetchBlogSlugs();

  const staticEntries = STATIC_URLS.map((item) =>
    buildUrlEntry({
      loc: `${SITE_ORIGIN}${item.path}`,
      priority: item.priority,
      changefreq: item.changefreq,
    }),
  );

  const blogEntries = blogs.map((post) =>
    buildUrlEntry({
      loc: `${SITE_ORIGIN}/blog/${encodeURIComponent(post.slug)}`,
      lastmod: post.date || undefined,
      priority: "0.7",
      changefreq: "monthly",
    }),
  );

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...staticEntries,
    ...blogEntries,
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
