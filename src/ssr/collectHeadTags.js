const SEO_META_RE =
  /<meta\b[^>]*(?:name|property)=["'](?:description|robots|og:[^"']+|twitter:[^"']+)["'][^>]*\/?>/gi;
const DOCUMENT_TITLE_RE = /<title>([\s\S]*?)<\/title>/i;
const CANONICAL_RE = /<link\b[^>]*\brel=["']canonical["'][^>]*\/?>/gi;
const JSON_LD_RE =
  /<script\b[^>]*\btype=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi;

function helmetHead(helmet) {
  return [
    helmet?.title?.toString() || "",
    helmet?.meta?.toString() || "",
    helmet?.link?.toString() || "",
    helmet?.script?.toString() || "",
  ]
    .join("\n")
    .trim();
}

function collectMatches(html, pattern) {
  return html.match(pattern) || [];
}

/**
 * React 19 + react-helmet-async 3 render title/meta/link into the app HTML
 * instead of filling helmet context. Copy those tags into <head> for view-source.
 * Keep the body tags so client hydration still matches.
 * SVG <title id="..."> nodes are ignored.
 */
export function collectHeadTags(appHtml = "", helmet = null) {
  const fromHelmet = helmetHead(helmet);
  if (fromHelmet) {
    return { head: fromHelmet, html: appHtml };
  }

  const titleMatch = appHtml.match(DOCUMENT_TITLE_RE);
  const collected = [
    ...(titleMatch ? [titleMatch[0]] : []),
    ...collectMatches(appHtml, SEO_META_RE),
    ...collectMatches(appHtml, CANONICAL_RE),
    ...collectMatches(appHtml, JSON_LD_RE),
  ];

  return {
    head: collected.join("\n"),
    html: appHtml,
  };
}
