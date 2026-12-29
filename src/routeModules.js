import React, { lazy } from "react";
import { normalizePath } from "./ssr/getServerData.js";

function lazyRoute(loader) {
  let Resolved = null;
  let pending = null;

  const preload = () => {
    if (!pending) {
      pending = loader().then((mod) => {
        Resolved = mod.default;
        return mod;
      });
    }
    return pending;
  };

  const Lazy = lazy(preload);

  function LazyRoute(props) {
    if (Resolved) {
      return React.createElement(Resolved, props);
    }
    return React.createElement(Lazy, props);
  }

  LazyRoute.preload = preload;
  return LazyRoute;
}

export const Home = lazyRoute(() => import("./pages/home.jsx"));
export const About = lazyRoute(() => import("./pages/about.jsx"));
export const Contact = lazyRoute(() => import("./pages/contact.jsx"));
export const OurApproach = lazyRoute(() => import("./pages/our-approach.jsx"));
export const OurProcess = lazyRoute(() => import("./pages/our-process.jsx"));
export const Services = lazyRoute(() => import("./pages/services.jsx"));
export const Blog = lazyRoute(() => import("./pages/blog.jsx"));
export const BlogPost = lazyRoute(() => import("./pages/blog-post.jsx"));
export const D2cPerformance = lazyRoute(() =>
  import("./pages/d2c-performance-marketing.jsx")
);
export const D2cWhatsapp = lazyRoute(() =>
  import("./pages/d2c-whatsapp-marketing.jsx")
);
export const D2cInfluencer = lazyRoute(() =>
  import("./pages/d2c-influencer-marketing.jsx")
);
export const EcommerceMarketing = lazyRoute(() =>
  import("./pages/ecommerce-marketing.jsx")
);
export const EcommerceWebsite = lazyRoute(() =>
  import("./pages/ecommerce-website-development.jsx")
);
export const ShopifyDevelopment = lazyRoute(() =>
  import("./pages/shopify-website-development.jsx")
);
export const GoogleAdsAgency = lazyRoute(() =>
  import("./pages/google-ads-agency.jsx")
);
export const MetaAdsAgency = lazyRoute(() =>
  import("./pages/meta-ads-agency.jsx")
);
export const SocialMediaMarketing = lazyRoute(() =>
  import("./pages/social-media-marketing.jsx")
);
export const PersonalBrandingAgency = lazyRoute(() =>
  import("./pages/personal-branding-agency.jsx")
);
export const Thanks = lazyRoute(() => import("./components/thanks.jsx"));
export const NotFound = lazyRoute(() => import("./components/404.jsx"));

const EXACT_ROUTES = {
  "/": Home,
  "/about": About,
  "/our-approach": OurApproach,
  "/our-process": OurProcess,
  "/services": Services,
  "/d2c-performance-marketing": D2cPerformance,
  "/d2c-whatsapp-marketing": D2cWhatsapp,
  "/d2c-influencer-marketing": D2cInfluencer,
  "/ecommerce-marketing-agency": EcommerceMarketing,
  "/ecommerce-website-development": EcommerceWebsite,
  "/shopify-website-development": ShopifyDevelopment,
  "/google-ads-agency": GoogleAdsAgency,
  "/meta-ads-agency": MetaAdsAgency,
  "/social-media-marketing-agency": SocialMediaMarketing,
  "/personal-branding-agency": PersonalBrandingAgency,
  "/contact": Contact,
  "/thankyou": Thanks,
  "/blog": Blog,
};

export function resolveRouteComponent(url = "/") {
  const path = normalizePath(url);
  if (EXACT_ROUTES[path]) return EXACT_ROUTES[path];
  if (path.startsWith("/blog/") && path.length > "/blog/".length) {
    return BlogPost;
  }
  return NotFound;
}

export function isNotFoundRoute(url = "/") {
  return resolveRouteComponent(url) === NotFound;
}

export async function preloadRoute(url = "/") {
  const Component = resolveRouteComponent(url);
  if (Component?.preload) {
    await Component.preload();
  }
}
