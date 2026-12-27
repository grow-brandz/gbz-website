import { Helmet } from "react-helmet-async";
import { PageSeo } from "./PageSeo.jsx";

const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "GrowBrandz",
  alternateName: "GrowBrandz D2C & Ecommerce Marketing Agency",
  url: "https://growbrandz.com",
  logo: "https://ik.imagekit.io/growbrandz/GROW%E2%80%A8BRANDZ.svg",
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-8012005000",
    contactType: "customer service",
    areaServed: "IN",
    availableLanguage: ["en", "Hindi", "Tamil"],
  },
  sameAs: [
    "https://www.linkedin.com/company/growbrandz",
    "https://growbrandz.com",
    "https://www.instagram.com/grow_brandz",
  ],
};

function faqAnswerText(answer) {
  return Array.isArray(answer) ? answer.join(" ") : answer;
}

/**
 * Shared SEO for Services menu pages:
 * title, description, canonical, OG tags, robots, Organization + FAQ schema.
 */
export function ServicePageSeo({
  title,
  description,
  path,
  faqs = [],
  robots = "index, follow",
}) {
  const faqSchema =
    faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faqAnswerText(item.answer),
            },
          })),
        }
      : null;

  return (
    <>
      <PageSeo title={title} description={description} path={path} />
      <Helmet>
        <meta name="robots" content={robots} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(ORGANIZATION_SCHEMA),
          }}
        />
        {faqSchema ? (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
          />
        ) : null}
      </Helmet>
    </>
  );
}
