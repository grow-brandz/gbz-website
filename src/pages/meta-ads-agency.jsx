import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import ContactFormModal from "../components/contactFormModal";
import Divider from "../components/divider";
import GrowthStories from "../components/GrowthStories";
import JaferSection from "../components/JaferSection";
import { PageSeo } from "../components/PageSeo";
import ServiceFaq from "../components/ServiceFaq";
import { useSsrPageData } from "../hooks/useSsrPageData";
import { getHomeData } from "../services/api";
import facebookJewellery from "../assets/img/meta/bangles-display.jpg";
import reelsShopping from "../assets/img/meta/online-bags.jpg";
import storiesLifestyle from "../assets/img/meta/stories-phone.jpg";
import storiesBeauty from "../assets/img/meta/cream-jars.jpg";
import fashionCampaign from "../assets/img/meta/fashion-dress.jpg";
import electronicsProduct from "../assets/img/meta/headphones-dark.jpg";
import advantageStore from "../assets/img/meta/shop-screen.jpg";
import mobileCheckout from "../assets/img/meta/hands-phone-card.jpg";
import agencyTeam from "../assets/img/meta/team-office.jpg";
import productShoot from "../assets/img/meta/studio-setup.jpg";
import creatorFilm from "../assets/img/meta/ugc-unbox.jpg";
import productIdeas from "../assets/img/meta/skincare-flatlay.jpg";
import phoneHook from "../assets/img/meta/cafe-phone-card.jpg";
import humanReview from "../assets/img/meta/team-analytics.jpg";
import freshStudio from "../assets/img/meta/studio-creator.jpg";
import trackingStore from "../assets/img/meta/boutique-laptop.jpg";
import trackingReport from "../assets/img/meta/pie-analytics.jpg";

const PAGE_PATH = "/meta-ads-agency";
const ORG_LOGO = "https://ik.imagekit.io/growbrandz/GROW%E2%80%A8BRANDZ.svg";

function MetaIcon({ children }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function ServiceIcon({ name }) {
  if (name === "prospect") {
    return (
      <MetaIcon>
        <circle cx="12" cy="12" r="7.5" />
        <circle cx="12" cy="12" r="2.6" />
        <path d="M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21" />
      </MetaIcon>
    );
  }
  if (name === "catalogue") {
    return (
      <MetaIcon>
        <rect x="3.4" y="3.4" width="7.2" height="7.2" rx="1.3" />
        <rect x="13.4" y="3.4" width="7.2" height="7.2" rx="1.3" />
        <rect x="3.4" y="13.4" width="7.2" height="7.2" rx="1.3" />
        <rect x="13.4" y="13.4" width="7.2" height="7.2" rx="1.3" />
      </MetaIcon>
    );
  }
  if (name === "retarget") {
    return (
      <MetaIcon>
        <path d="M4.2 12a7.8 7.8 0 0 1 13.2-5.6" />
        <path d="M19.8 12a7.8 7.8 0 0 1-13.2 5.6" />
        <path d="M17.2 3.6V7.2h-3.6" />
        <path d="M6.8 20.4V16.8h3.6" />
      </MetaIcon>
    );
  }
  if (name === "reels") {
    return (
      <MetaIcon>
        <rect x="7" y="3" width="10" height="18" rx="2.4" />
        <path d="M10.6 9.8 15.2 12.6 10.6 15.4z" />
      </MetaIcon>
    );
  }
  if (name === "creator") {
    return (
      <MetaIcon>
        <circle cx="10" cy="8.2" r="3" />
        <path d="M4.6 19c.6-3.1 2.7-4.6 5.4-4.6s4.8 1.5 5.4 4.6" />
        <path d="M17.2 8.2h3.2M18.8 6.6v3.2" />
      </MetaIcon>
    );
  }
  return (
    <MetaIcon>
      <path d="M4 19V10" />
      <path d="M10 19V5.5" />
      <path d="M16 19v-6.5" />
      <path d="M3 19h18" />
    </MetaIcon>
  );
}

function PlanIcon({ name }) {
  if (name === "whatsapp") {
    return (
      <MetaIcon>
        <path d="M5.2 18.4 4 20.6l2.4-.8A8 8 0 1 0 5.2 18.4z" />
        <path d="M9 10.2c.4 1.6 2.2 3.4 3.8 3.8" />
      </MetaIcon>
    );
  }
  if (name === "regional") {
    return (
      <MetaIcon>
        <circle cx="12" cy="12" r="8" />
        <path d="M4 12h16" />
        <path d="M12 4c2.2 2.4 3.3 5.1 3.3 8s-1.1 5.6-3.3 8c-2.2-2.4-3.3-5.1-3.3-8S9.8 6.4 12 4z" />
      </MetaIcon>
    );
  }
  if (name === "festive") {
    return (
      <MetaIcon>
        <rect x="4" y="5.2" width="16" height="14.4" rx="2" />
        <path d="M4 9.4h16" />
        <path d="M8.2 3.6v3.2M15.8 3.6v3.2" />
      </MetaIcon>
    );
  }
  if (name === "owner") {
    return (
      <MetaIcon>
        <circle cx="12" cy="8" r="3.1" />
        <path d="M5.4 19c.7-3.2 3.1-4.8 6.6-4.8s5.9 1.6 6.6 4.8" />
      </MetaIcon>
    );
  }
  if (name === "data") {
    return (
      <MetaIcon>
        <path d="M12 3.6 19 6.4v5.4c0 4.1-2.8 6.8-7 8.4-4.2-1.6-7-4.3-7-8.4V6.4L12 3.6z" />
        <path d="M9.2 12.1 11.2 14l3.8-4" />
      </MetaIcon>
    );
  }
  if (name === "view") {
    return (
      <MetaIcon>
        <path d="M3.4 12s3.2-5.4 8.6-5.4S20.6 12 20.6 12s-3.2 5.4-8.6 5.4S3.4 12 3.4 12z" />
        <circle cx="12" cy="12" r="2.3" />
      </MetaIcon>
    );
  }
  if (name === "fmcg") {
    return (
      <MetaIcon>
        <path d="M4.4 8.2 12 4.4l7.6 3.8v7.6L12 19.6 4.4 15.8V8.2z" />
        <path d="M12 12.2V19.6M4.4 8.2 12 12.2l7.6-4" />
      </MetaIcon>
    );
  }
  if (name === "food") {
    return (
      <MetaIcon>
        <path d="M7 4.2v7.2c0 1.4 1.1 2.4 2.4 2.4V20" />
        <path d="M9.4 4.2v5.2" />
        <path d="M16.6 4.2c1.8 1.8 1.8 5.4 0 7.2V20" />
      </MetaIcon>
    );
  }
  if (name === "health") {
    return (
      <MetaIcon>
        <path d="M12 19.4S5 14.8 5 10.2A3.8 3.8 0 0 1 12 8a3.8 3.8 0 0 1 7 2.2c0 4.6-7 9.2-7 9.2z" />
      </MetaIcon>
    );
  }
  if (name === "fashion") {
    return (
      <MetaIcon>
        <path d="M8.2 5.2 12 7.4l3.8-2.2 3.4 2.4-2 2.2v9.4H6.8V9.8L4.8 7.6z" />
      </MetaIcon>
    );
  }
  if (name === "lifestyle") {
    return (
      <MetaIcon>
        <path d="M5 10.2h14v8.4H5z" />
        <path d="M8.2 10.2V8.4A3.8 3.8 0 0 1 12 4.6a3.8 3.8 0 0 1 3.8 3.8v1.8" />
        <path d="M12 10.2v8.4" />
      </MetaIcon>
    );
  }
  return (
    <MetaIcon>
      <rect x="7" y="3" width="10" height="18" rx="2.4" />
      <path d="M10.6 9.8 15.2 12.6 10.6 15.4z" />
    </MetaIcon>
  );
}

const targetingChanges = [
  {
    label: "Reads the ad",
    title: "Meta now finds buyers by reading your ads",
    text: "Meta's delivery system looks at your images, videos, and words to decide who is likely to buy. An ad that speaks clearly to one type of buyer reaches that buyer, so every ad needs a clear message.",
    image: fashionCampaign,
    alt: "Fashion campaign creative used for Meta ads targeting",
    position: "center 18%",
  },
  {
    label: "Needs variety",
    title: "Fewer ad sets, more different ads",
    text: "Detailed audience stacks matter less now, so accounts run fewer and broader ad sets. What matters is having ads with different ideas, because Meta treats near-identical ads as one.",
    image: electronicsProduct,
    alt: "Distinct electronics product shot representing different Meta ad ideas",
  },
  {
    label: "Advantage+",
    title: "Advantage+ is now the default setup",
    text: "New sales campaigns start with Advantage+ switched on, and the old Advantage+ Shopping campaigns are now part of Advantage+ Sales. It works well when tracking and creative are strong, so those two decide your results.",
    image: advantageStore,
    alt: "Ecommerce storefront prepared for Advantage+ sales campaigns",
    position: "center 12%",
  },
];

const managementServices = [
  {
    icon: "prospect",
    title: "Prospecting for new customers",
    text: "Reach people who have not bought from you yet, using ads that give them a clear reason to try your product.",
  },
  {
    icon: "catalogue",
    title: "Catalogue ads for every product",
    text: "Dynamic ads pull products from your catalogue and show each shopper the items they are most likely to want.",
  },
  {
    icon: "retarget",
    title: "Retargeting visitors and buyers",
    text: "Bring back people who viewed a product, added it to their cart, or bought before, with a message that fits where they are.",
  },
  {
    icon: "reels",
    title: "Reels and video ads",
    text: "Short vertical videos made for the way people scroll on Instagram and Facebook, with the product shown in the first few seconds.",
  },
  {
    icon: "creator",
    title: "Creator and partnership ads",
    text: "Run ads through a creator's own account so the ad looks like a recommendation. This works together with our D2C influencer marketing.",
    link: {
      to: "/d2c-influencer-marketing",
      label: "Explore influencer marketing",
    },
  },
  {
    icon: "tracking",
    title: "Conversion tracking and reporting",
    text: "Pixel and Conversions API events are checked so every order is counted once and traced to the ad that brought it.",
  },
];

const agencyRoles = [
  {
    mark: "Goal",
    title: "We set the goal and budget",
    text: "Meta works toward the goal you give it. We choose one that matches your profit, such as purchases or purchase value, and set a budget the system can learn from.",
  },
  {
    mark: "Ads",
    title: "We supply ads worth showing",
    text: "The AI can only pick from the ads you provide, so we bring different ideas, formats, and hooks for each type of buyer.",
  },
  {
    mark: "Data",
    title: "We fix the data it learns from",
    text: "Meta learns from the orders you report, so we check that your tracking is complete and accurate.",
  },
  {
    mark: "Profit",
    title: "We judge results on profit",
    text: "Meta's own numbers show Meta's view of your sales, so we compare them with your margins and your store's sales before deciding where money goes.",
  },
];

const creativeFrames = [
  {
    title: "Product photos and short videos",
    text: "Clean product shots and short clips made for phones, including model shoots when the product needs them.",
    image: productShoot,
    alt: "Product photography setup used for Meta ad creative",
  },
  {
    title: "Creator and UGC-style ads",
    text: "Real-looking videos from creators and customers, which often feel more trustworthy than polished studio ads.",
    image: creatorFilm,
    alt: "Creator filming a product video for Instagram and Facebook ads",
  },
  {
    title: "Different ideas, not small tweaks",
    text: "Each batch covers different problems, benefits, and buyer types, because changing only a colour or a headline counts as the same ad.",
    image: productIdeas,
    alt: "Skincare product set used to plan different Meta ad ideas",
  },
  {
    title: "A hook for each type of buyer",
    text: "The first few seconds are written for one specific person, so Meta can match the ad to the right audience.",
    image: phoneHook,
    alt: "Shopper checking a phone and card for a phone-first shopping journey",
    position: "center 30%",
  },
  {
    title: "AI tools with a human check",
    text: "AI helps us make variations faster, and a person checks every claim, price, and offer before an ad goes live.",
    image: humanReview,
    alt: "Team reviewing campaign ads on a laptop before publishing",
  },
  {
    title: "Fresh ads before old ones tire",
    text: "New ads are added on a regular schedule, so results do not drop when people have seen the same ad too often.",
    image: freshStudio,
    alt: "Creator filming new campaign creative in a studio",
    position: "left center",
  },
];

const trackingSteps = [
  {
    title: "Conversions API set up properly",
    text: "Orders are sent from your store's server to Meta, so ad blockers and browser settings do not hide your sales.",
  },
  {
    title: "Pixel and server events matched",
    text: "Browser and server events are matched, so Meta can connect each order to the right person.",
  },
  {
    title: "Each order counted once",
    text: "Duplicate events are removed, so one purchase is never counted twice, which would make results look better than they are.",
  },
  {
    title: "Profit checked beyond Meta's ROAS",
    text: "Your margins and your store's own sales are the final check, not only the numbers inside Ads Manager.",
  },
];

const indiaPlans = [
  {
    icon: "reels",
    title: "Reels and Stories first",
    text: "Ads are made in vertical video for Reels and Stories, so they fit the way people scroll on a phone.",
  },
  {
    icon: "whatsapp",
    title: "Click-to-WhatsApp for quick questions",
    text: "Shoppers can tap an ad and start a WhatsApp chat to ask about size, price, or delivery. This connects to our D2C WhatsApp marketing.",
    link: {
      to: "/d2c-whatsapp-marketing",
      label: "Explore WhatsApp marketing",
    },
  },
  {
    icon: "regional",
    title: "Regional language ads",
    text: "Ads in Hindi, Tamil, and other regional languages reach shoppers in Tier 2 and Tier 3 cities, where much of D2C growth is coming from.",
  },
  {
    icon: "festive",
    title: "Festive peaks planned early",
    text: "Diwali and big sale days bring more competition for the same shoppers, so ads, offers, and budgets are prepared well before the rush.",
  },
];

const ownershipPoints = [
  {
    icon: "owner",
    title: "Your business portfolio is in your name",
    text: "Your Meta Business portfolio, ad account, and Pixel are set up under your business. GrowBrandz is added as a partner with your approval, so you stay the owner.",
  },
  {
    icon: "data",
    title: "Your audiences and data stay with you",
    text: "Customer lists, custom audiences, and ad history belong to you, so you could hand the account to anyone and lose nothing.",
  },
  {
    icon: "view",
    title: "You see every ad and every rupee",
    text: "You get view access to Ads Manager and a clear report, so you can check what is running and what it costs at any time.",
  },
];

const d2cCategories = [
  {
    icon: "fmcg",
    title: "FMCG & Consumer Brands",
    text: "Bundles and refill reminders work well in catalogue ads and retargeting for products that people buy again and again.",
  },
  {
    icon: "food",
    title: "Food & Beverage",
    text: "Short taste, recipe, and unboxing videos show the product in use, and festive offers are planned early.",
  },
  {
    icon: "health",
    title: "Health & Wellness",
    text: "Meta has strict rules on health claims and before-and-after images, so ads are written to follow them.",
  },
  {
    icon: "fashion",
    title: "Fashion & Apparel",
    text: "Try-on videos, styling Reels, and catalogue ads by size and colour help shoppers picture the product.",
  },
  {
    icon: "lifestyle",
    title: "Lifestyle & Consumer Products",
    text: "Gifting and everyday-use creative, with collection ads that let shoppers browse several products at once.",
  },
];

const faqItems = [
  {
    question: "Is a Facebook ads agency the same as a Meta ads agency?",
    answer:
      "Yes, they do the same job. Meta is the company that owns Facebook and Instagram, and its ads run on both from one platform. A Meta advertising agency, a Facebook ads agency, and Facebook advertising agencies or companies all describe the same work, and Instagram ads sit in the same account.",
  },
  {
    question: "How much should D2C brands spend on Meta ads?",
    answer:
      "Spend enough to get steady purchases, because Meta's system learns best with around 50 orders a week. Multiply the orders you want by what you can pay for one order. For example, if you can pay ₹300 per order and want 200 orders a month, a budget near ₹60,000 a month is a sensible start.",
  },
  {
    question: "Why does my Meta ROAS not match my store sales?",
    answer:
      "Meta's ROAS only counts what Meta can see and credits to its own ads, so it often differs from your store's real sales. The gap comes from attribution windows, missing tracking, and sales that came through other channels. We compare both sets of numbers and decide using your store's own sales.",
  },
  {
    question: "How many different ads does my store need each month?",
    answer:
      "Aim for different ideas, not more copies of one idea. Meta groups near-identical ads together, so a new crop or headline counts as the same ad. A handful of fresh concepts each month, each aimed at a different type of buyer, works better than many small variations.",
  },
  {
    question: "How long do Meta ads take to work?",
    answer:
      "Most D2C accounts need a few weeks of testing before results settle, because Meta needs time and orders to learn. Early signs often show in the first couple of weeks, and steady results usually follow after one to two months.",
  },
  {
    question: "Who owns my Meta ad account?",
    answer:
      "You own it, because your Meta Business portfolio, ad account, and Pixel are set up under your business. GrowBrandz is added as a partner with your approval, and you can remove access at any time and keep your data.",
  },
  {
    question: "How do I choose the best Facebook ads agency for D2C?",
    answer:
      "Look for a Facebook ads agency that works with D2C brands, makes its own creative, shows real results from stores like yours, and lets you own your ad account. The best Facebook ads agency for you is one that explains how it uses Advantage+ and creative testing in plain words.",
  },
  {
    question: "Can you run Meta ads and Google Ads together for my store?",
    answer:
      "Yes, they work well together, because Meta ads find new buyers by showing them your product, while Google ads catch people who are already searching for it. Running both from one plan lets your budget move to whichever is paying back.",
  },
];

const META_IMAGE_HOSTS =
  ".metaFeedCard, .metaPhone, .metaStoryPhone, .metaStoryStill, .metaTargetingMedia, .metaServicesVisual, .metaAgencyVisual, .metaCreativeFrame, .metaTrackingVisual";

function useMetaImageSizes() {
  useEffect(() => {
    const page = document.querySelector(".metaAdsPage");
    if (!page) return undefined;

    const images = Array.from(
      page.querySelectorAll(
        ".metaAdsHero img, .metaTargetingMedia img, .metaServicesVisual img, .metaAgencyVisual img, .metaCreativeFrame img, .metaTrackingVisual img"
      )
    );

    const place = (img) => {
      if (!img.naturalWidth) return;
      const host = img.closest(META_IMAGE_HOSTS) || img.parentElement;
      if (!host) return;
      if (getComputedStyle(host).position === "static") {
        host.style.position = "relative";
      }

      let label = host.querySelector(
        `:scope > .metaImageSize[data-for="${img.alt}"]`
      );
      if (!label) {
        label = document.createElement("span");
        label.className = "metaImageSize";
        label.dataset.for = img.alt;
        host.appendChild(label);
      }

      label.textContent = `${img.naturalWidth} × ${img.naturalHeight}`;
      if (host.classList.contains("metaTrackingVisual")) {
        label.style.top = `${img.offsetTop + 8}px`;
        label.style.left = `${img.offsetLeft + 8}px`;
        label.style.right = "auto";
      }
    };

    const onLoad = (event) => place(event.currentTarget);
    images.forEach((img) => {
      if (img.complete) place(img);
      else img.addEventListener("load", onLoad);
    });

    return () => {
      images.forEach((img) => img.removeEventListener("load", onLoad));
      page.querySelectorAll(".metaImageSize").forEach((node) => node.remove());
    };
  }, []);
}

function useMetaReveal() {
  useEffect(() => {
    const nodes = Array.from(
      document.querySelectorAll(".metaAdsPage [data-meta-reveal]")
    );
    if (!nodes.length) return undefined;

    const page = document.querySelector(".metaAdsPage");
    page?.classList.add("metaRevealReady");

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      nodes.forEach((node) => node.classList.add("isVisible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("isVisible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -4% 0px" }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
}

function MetaAdsAgency() {
  const [formOpen, setFormOpen] = useState(false);
  const homeData = useSsrPageData("/", getHomeData);
  const story = homeData?.our_story;
  useMetaReveal();
  useMetaImageSizes();

  return (
    <>
      <PageSeo
        title="Meta Ads Agency for D2C Brands | GrowBrandz"
        description="GrowBrandz is a Meta ads agency for D2C brands in India. We make the creative, run Facebook and Instagram ads, and track every order."
        path={PAGE_PATH}
      />
      <Helmet>
        <meta name="robots" content="index, follow" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "GrowBrandz",
            alternateName: "GrowBrandz D2C & Ecommerce Marketing Agency",
            url: "https://growbrandz.com/",
            logo: ORG_LOGO,
            contactPoint: {
              "@type": "ContactPoint",
              telephone: "+91-8012005000",
              contactType: "customer service",
              areaServed: "IN",
              availableLanguage: ["en", "Hindi", "Tamil"],
            },
            sameAs: [
              "https://www.linkedin.com/company/growbrandz/",
              "https://growbrandz.com/",
              "https://www.instagram.com/grow_brandz/",
            ],
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqItems.map((item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
              },
            })),
          })}
        </script>
      </Helmet>

      <main className="metaAdsPage">
        <section className="metaAdsHero">
          <div className="container metaAdsHeroInner">
            <div className="metaAdsHeroCopy">
              <h1>
                Meta ads agency for D2C brands, where{" "}
                <span>creative does the targeting</span>
              </h1>
              <p className="metaAdsLead">
                GrowBrandz is a Meta ads agency for D2C brands in India. We make
                your ad creative, run your Facebook and Instagram campaigns, and
                trace every order back to the ad that earned it. Meta ads for
                D2C brands now depend on creative more than on targeting, which
                is why one team handles both.
              </p>
              <div className="metaAdsActions">
                <button
                  type="button"
                  className="metaAdsButton"
                  onClick={() => setFormOpen(true)}
                >
                  Book a call <span aria-hidden="true">↗</span>
                </button>
                <a className="metaAdsTextLink" href="#growth-stories">
                  Explore our work <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>

            <div
              className="metaAdsHeroVisual"
              aria-label="Facebook and Instagram ad previews"
            >
              <div className="metaHeroStage" aria-hidden="true" />
              <div className="metaFeedCard">
                <div className="metaFeedTop">
                  <span className="metaFeedAvatar" />
                  <span>
                    <b>GrowBrandz</b>
                    <small>Sponsored · Facebook</small>
                  </span>
                </div>
                <img
                  src={facebookJewellery}
                  alt="Gold jewellery campaign shown in a Facebook feed ad preview"
                />
                <div className="metaFeedCaption" aria-hidden="true">
                  <i />
                  <i />
                </div>
              </div>

              <div className="metaPhone">
                <div className="metaPhoneNotch" aria-hidden="true" />
                <img
                  src={reelsShopping}
                  alt="Online shopping creative shown as an Instagram Reels ad"
                />
                <div className="metaPhoneUi">
                  <span>Reels</span>
                  <div className="metaPhoneActions" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </div>
                </div>
              </div>

              <div className="metaStoryPhone">
                <img
                  src={storiesLifestyle}
                  alt="Shopper using a phone, shown as an Instagram Stories preview"
                />
              </div>
              <div className="metaStoryStill">
                <img
                  src={storiesBeauty}
                  alt="Beauty cream campaign creative prepared for Instagram Stories ads"
                />
              </div>

              <div className="metaStoryChip">
                <span aria-hidden="true" />
                Instagram Stories
              </div>
            </div>
          </div>
        </section>

        <section className="metaTargetingSection" data-meta-reveal>
          <div className="container">
            <div className="metaTargetingHead">
              <h2>Creative is the new targeting</h2>
              <p>
                Meta's AI now decides who sees your ads, and it does that mostly
                by reading the ads themselves. For D2C brands, three changes in
                2026 matter most.
              </p>
            </div>
            <div className="metaTargetingEditorial">
              {targetingChanges.map((item, index) => (
                <article
                  className={`metaTargetingItem ${index === 1 ? "isReverse" : ""}`}
                  key={item.title}
                >
                  <div className="metaTargetingMedia">
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      style={item.position ? { objectPosition: item.position } : undefined}
                    />
                    <span className="metaTargetingTag">{item.label}</span>
                  </div>
                  <div className="metaTargetingCopy">
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="metaServicesSection" data-meta-reveal>
          <div className="container metaServicesLayout">
            <div className="metaServicesIntro">
              <h2>Our Meta ads management services for D2C brands</h2>
              <p>
                Our Meta ads management covers Facebook, Instagram, and Reels
                from one account, so your budget moves to whatever is working.
                As a Facebook ads agency for D2C brands, we also connect each ad
                to your store and your tracking.
              </p>
              <div className="metaServicesVisual">
                <img
                  src={mobileCheckout}
                  alt="Mobile shopping checkout connected to Meta catalogue ads"
                  loading="lazy"
                />
              </div>
            </div>
            <div>
              <div className="metaServicesList">
                {managementServices.map((service) => (
                  <article key={service.title}>
                    <span className="metaServiceMark">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <div>
                      <h3>{service.title}</h3>
                      <p>{service.text}</p>
                      {service.link ? (
                        <Link className="metaAdsInlineLink" to={service.link.to}>
                          {service.link.label} <span aria-hidden="true">↗</span>
                        </Link>
                      ) : null}
                    </div>
                  </article>
                ))}
              </div>
              <button
                type="button"
                className="metaAdsButton metaServicesCta"
                onClick={() => setFormOpen(true)}
              >
                Book a call <span aria-hidden="true">↗</span>
              </button>
            </div>
          </div>
        </section>

        <section className="metaAgencySection" data-meta-reveal>
          <div className="container metaAgencyLayout">
            <div className="metaAgencyVisual">
              <img
                src={agencyTeam}
                alt="GrowBrandz team reviewing Meta ads goals, creative, and results"
                loading="lazy"
              />
            </div>
            <div>
              <div className="metaSectionIntro metaAgencyIntro">
                <h2>If Meta's AI runs the ads, what does an agency do?</h2>
                <p>
                  Advantage+ handles a lot of the delivery, but it still needs
                  people to give it the right goal, creative, and data. That is
                  where a Meta ads agency like GrowBrandz earns its place.
                </p>
              </div>
              <div className="metaAgencyRail">
                {agencyRoles.map((role) => (
                  <article key={role.title}>
                    <span className="metaAgencyMark">{role.mark}</span>
                    <div>
                      <h3>{role.title}</h3>
                      <p>{role.text}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="metaCreativeSection" data-meta-reveal>
          <div className="container">
            <div className="metaSectionIntro">
              <h2>How we make and test your ad creative</h2>
              <p>
                Because creative now does the targeting, GrowBrandz makes the
                ads and runs them in the same team. That means faster tests and
                ads built around what the data says.
              </p>
            </div>
            <div className="metaCreativeShowcase">
              <article className="metaCreativeLead">
                <div className="metaCreativeFrame">
                  <img
                    src={creativeFrames[0].image}
                    alt={creativeFrames[0].alt}
                    loading="lazy"
                  />
                </div>
                <h3>{creativeFrames[0].title}</h3>
                <p>{creativeFrames[0].text}</p>
              </article>
              <article className="metaCreativePortrait">
                <div className="metaCreativeFrame">
                  <img
                    src={creativeFrames[1].image}
                    alt={creativeFrames[1].alt}
                    loading="lazy"
                  />
                </div>
                <h3>{creativeFrames[1].title}</h3>
                <p>{creativeFrames[1].text}</p>
              </article>
              <div className="metaCreativeRail">
                {creativeFrames.slice(2).map((frame) => (
                  <article className="metaCreativeTile" key={frame.title}>
                    <div className="metaCreativeFrame">
                      <img
                        src={frame.image}
                        alt={frame.alt}
                        loading="lazy"
                        style={frame.position ? { objectPosition: frame.position } : undefined}
                      />
                    </div>
                    <div>
                      <h3>{frame.title}</h3>
                      <p>{frame.text}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="metaTrackingSection" data-meta-reveal>
          <div className="container metaTrackingLayout">
            <div className="metaTrackingIntro">
              <h2>Meta ads for ecommerce: tracking Meta can trust</h2>
              <p>
                Meta's AI learns from the orders it can see, so missing data
                leads to poor decisions. Strong tracking is the base of every
                successful ecommerce Meta ads account.
              </p>
              <div className="metaTrackingVisual">
                <img
                  className="metaTrackingDesktop"
                  src={trackingStore}
                  alt="Online shopper checking a store, used to match Meta ads with real orders"
                  loading="lazy"
                />
                <img
                  className="metaTrackingReport"
                  src={trackingReport}
                  alt="Campaign charts used to check Meta ads against store sales"
                  loading="lazy"
                />
              </div>
            </div>
            <ol className="metaTrackingFlow">
              {trackingSteps.map((step) => (
                <li key={step.title}>
                  <span className="metaTrackingMark">
                    <MetaIcon>
                      <path d="M5 12.4 9.4 16.8 19 7.2" />
                    </MetaIcon>
                  </span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="metaIndiaSection" data-meta-reveal>
          <div className="container">
            <div className="metaSectionIntro">
              <h2>Meta ads that fit how India shops</h2>
              <p>
                Meta ads work differently for Indian D2C brands, so the plan is
                built around how your buyers actually shop.
              </p>
            </div>
            <div className="metaIndiaGrid">
              {indiaPlans.map((item) => (
                <article key={item.title}>
                  <span className="metaPlanMark">
                    <PlanIcon name={item.icon} />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  {item.link ? (
                    <Link className="metaAdsInlineLink" to={item.link.to}>
                      {item.link.label} <span aria-hidden="true">↗</span>
                    </Link>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="metaOwnershipSection" data-meta-reveal>
          <div className="container">
            <div className="metaSectionIntro">
              <h2>Your ad account stays yours, always</h2>
              <p>
                Some agencies run ads from their own accounts, which can leave
                you with no history when you part ways. Here is how it works at
                GrowBrandz.
              </p>
            </div>
            <div className="metaOwnershipGrid">
              {ownershipPoints.map((item) => (
                <article key={item.title}>
                  <span className="metaPlanMark">
                    <PlanIcon name={item.icon} />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="metaAuditSection" data-meta-reveal>
          <div className="container metaAuditInner">
            <div>
              <h2>See what is holding your Meta ads back</h2>
              <p>
                Share your store link and a screenshot of your last month in
                Ads Manager. We will check your tracking, creative mix, and
                account setup, and tell you the first three things to fix.
              </p>
            </div>
            <button
              type="button"
              className="metaAdsButton"
              onClick={() => setFormOpen(true)}
            >
              Get my free audit <span aria-hidden="true">↗</span>
            </button>
          </div>
        </section>

        <section className="metaCategorySection" data-meta-reveal>
          <div className="container">
            <div className="metaSectionIntro">
              <h2>How Meta ads change for each D2C category</h2>
              <p>
                Buyers in each category respond to different ads, so creative
                and campaigns are planned around yours.
              </p>
            </div>
            <div className="metaCategoryGrid">
              {d2cCategories.map((category) => (
                <article key={category.title}>
                  <span className="metaPlanMark">
                    <PlanIcon name={category.icon} />
                  </span>
                  <h3>{category.title}</h3>
                  <p>{category.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <GrowthStories title="Explore our growth stories" lead="" />

        <Divider
          bgColor="#FFD703"
          fillColor="#FFF2EC"
          boxStroke="#000000"
          gridStroke="#FFFFFF"
        />

        <JaferSection story={story} onBook={() => setFormOpen(true)} />

        <Divider
          bgColor="#EC4899"
          fillColor="#FFD703"
          boxStroke="#000000"
          gridStroke="#000000"
        />

        <ServiceFaq
          title="Meta ads questions D2C founders ask"
          items={faqItems}
        />
      </main>

      <ContactFormModal open={formOpen} onClose={() => setFormOpen(false)} />
    </>
  );
}

export default MetaAdsAgency;
