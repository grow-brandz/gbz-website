import { Route, Routes } from "react-router-dom";

import Home from "./pages/home.jsx";
import About from "./pages/about.jsx";
import Contact from "./pages/contact.jsx";
import OurApproach from "./pages/our-approach.jsx";
import OurProcess from "./pages/our-process.jsx";
import Services from "./pages/services.jsx";
import Blog from "./pages/blog.jsx";
import BlogPost from "./pages/blog-post.jsx";
import D2cPerformance from "./pages/d2c-performance-marketing.jsx";
import D2cWhatsapp from "./pages/d2c-whatsapp-marketing.jsx";
import D2cInfluencer from "./pages/d2c-influencer-marketing.jsx";
import EcommerceMarketing from "./pages/ecommerce-marketing.jsx";
import EcommerceWebsite from "./pages/ecommerce-website-development.jsx";
import ShopifyDevelopment from "./pages/shopify-website-development.jsx";
import GoogleAdsAgency from "./pages/google-ads-agency.jsx";
import Thanks from "./components/thanks.jsx";
import NotFound from "./components/404.jsx";

function AppRoutes() {
  return (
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
      <Route path="/contact" element={<Contact />} />

      <Route path="/thankyou" element={<Thanks />} />

      {/* Blogs */}
      <Route path="/blog" element={<Blog />} />
      <Route path="/blog/:slug" element={<BlogPost />} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRoutes;