import { ServicePageSeo } from "./ServicePageSeo";
import { getServicePageContent } from "../content/servicePageContent";

export function ServicePageContent({ page }) {
  const content = getServicePageContent(page);

  return (
    <ServicePageSeo
      title={content.seo.title}
      description={content.seo.description}
      path={content.path}
      faqs={content.faqs}
    />
  );
}
