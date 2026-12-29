import { Suspense } from "react";
import { Route, Routes } from "react-router-dom";

import {
  About,
  Blog,
  BlogPost,
  Contact,
  D2cInfluencer,
  D2cPerformance,
  D2cWhatsapp,
  EcommerceMarketing,
  EcommerceWebsite,
  GoogleAdsAgency,
  MetaAdsAgency,
  SocialMediaMarketing,
  PersonalBrandingAgency,
  Home,
  NotFound,
  OurApproach,
  OurProcess,
  Services,
  ShopifyDevelopment,
  Thanks,
} from "./routeModules.js";

function AppRoutes() {
  return (
    <Suspense fallback={null}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/our-approach" element={<OurApproach />} />
        <Route path="/our-process" element={<OurProcess />} />
        <Route path="/services" element={<Services />} />
        <Route
          path="/d2c-performance-marketing"
          element={<D2cPerformance />}
        />
        <Route
          path="/d2c-whatsapp-marketing"
          element={<D2cWhatsapp />}
        />
        <Route
          path="/d2c-influencer-marketing"
          element={<D2cInfluencer />}
        />
        <Route
          path="/ecommerce-marketing-agency"
          element={<EcommerceMarketing />}
        />
        <Route
          path="/ecommerce-website-development"
          element={<EcommerceWebsite />}
        />
        <Route
          path="/shopify-website-development"
          element={<ShopifyDevelopment />}
        />
        <Route path="/google-ads-agency" element={<GoogleAdsAgency />} />
        <Route path="/meta-ads-agency" element={<MetaAdsAgency />} />
        <Route
          path="/social-media-marketing-agency"
          element={<SocialMediaMarketing />}
        />
        <Route
          path="/personal-branding-agency"
          element={<PersonalBrandingAgency />}
        />
        <Route path="/contact" element={<Contact />} />

        <Route path="/thankyou" element={<Thanks />} />

        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}

export default AppRoutes;
