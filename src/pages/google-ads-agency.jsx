import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import ContactFormModal from "../components/contactFormModal";
import Divider from "../components/divider";
import { PageSeo } from "../components/PageSeo";
import { getHomeData } from "../services/api";
import { useSsrPageData } from "../hooks/useSsrPageData";
import {
  JaferSection,
  StoryShowcase,
} from "./d2c-performance-marketing.jsx";
import googleAdsEvolutionImage from "../assets/img/ecom-hero.png";
import googleAdsFeedImage from "../assets/img/ecommerce/beauty-products.jpg";
import "./google-ads-agency.css";

const PAGE_PATH = "/google-ads-agency";

const campaignServices = [
  {
    title: "Google Search ads",
    text: "Show your D2C brand when shoppers search for your products, your brand name, or a problem you solve. Search ads work well for people who are ready to buy.",
  },
  {
    title: "Google Shopping ads",
    text: "Google product ads show your photo, price, and reviews right in the search results. As a Google Shopping ads agency for D2C brands, we build them on a feed that is checked and approved.",
  },
  {
    title: "Performance Max campaigns",
    text: "One campaign that runs across Search, Shopping, YouTube, Display, and more, using your products and creatives. It is a good fit once you have steady orders and a healthy feed.",
  },
  {
    title: "YouTube and Demand Gen ads",
    text: "Video and image ads for people who have not heard of your brand yet. They help a new D2C brand build demand beyond search.",
  },
  {
    title: "Retargeting for visitors who left",
    text: "Google retargeting ads remind visitors about the product they viewed or the cart they left, with a message that matches where they stopped.",
  },
  {
    title: "Conversion tracking and reporting",
    text: "Your store sales, Google Ads, and Google Analytics are connected, so every order is traced back to the campaign that earned it.",
  },
];

const campaignFits = [
  {
    number: "A",
    title: "Shopping with AI Max: more control",
    text: "Standard Shopping campaigns keep your Shopping data separate, and AI Max adds wider matching and better ad text on top. This suits stores with a focused catalogue that want clear reporting.",
  },
  {
    number: "B",
    title: "Performance Max: more reach",
    text: "Performance Max shows your products across all Google from one campaign. It suits stores with a larger catalogue and steady orders, because the AI needs enough sales data to learn.",
  },
  {
    number: "C",
    title: "Both together: how stores scale",
    text: "Many growing D2C stores run both, with Shopping covering their best sellers and Performance Max reaching new buyers. We decide the split based on your margins and results.",
  },
];

const feedServices = [
  {
    title: "Product titles that match how shoppers search",
    text: "Titles include the words buyers type, such as the product type, size, and main benefit.",
  },
  {
    title: "Details Google's AI can read and trust",
    text: "Complete descriptions and attributes such as colour, material, and size help the AI match your products to the right searches.",
  },
  {
    title: "Disapproved products found and fixed",
    text: "Products that Google rejects for missing details or policy issues are found and fixed, so they can show again.",
  },
  {
    title: "Prices and stock that match your store",
    text: "Your feed stays in sync with your store, so shoppers never click an ad for a price or an item that has changed.",
  },
  {
    title: "Images that win the click",
    text: "Clear, bright product images that stand out in a row of similar results.",
  },
  {
    title: "Merchant Center checked every week",
    text: "Warnings and drops in approved products are reviewed weekly, before they cost you sales.",
  },
];

const profitMetrics = [
  {
    title: "Margins by product",
    text: "Your best sellers and your low-margin products need different ROAS targets, so campaigns are set up around each group.",
  },
  {
    title: "New customers and repeat buyers",
    text: "Reports show how many orders came from new customers, since a new buyer is worth more than a repeat order that would have happened anyway.",
  },
  {
    title: "One report that matches your store",
    text: "Numbers from Google Ads are checked against your store's real orders, so your report has no gaps.",
  },
  {
    title: "Delivered orders, not just placed ones",
    text: "Where possible, orders that come back undelivered are removed from your results, so you see the sales you actually kept.",
  },
];

const budgetSteps = [
  {
    title: "Step 1: Fix tracking and your feed",
    text: "Spending stays low while we connect your tracking, clean your product feed, and set your profit targets. This stage protects you from paying for clicks that cannot be measured.",
  },
  {
    title: "Step 2: Test with small budgets",
    text: "Run a few campaigns side by side with modest budgets, each testing a different audience, product group, or ad. You see which ones bring orders at a cost you can afford.",
  },
  {
    title: "Step 3: Scale only what pays back",
    text: "Budget moves to the campaigns that earn more than they cost, and the weak ones are paused. From here, spending grows in steady steps instead of sudden jumps.",
  },
];

const ownershipPoints = [
  {
    title: "The Google Ads account is in your name",
    text: "Your Google Ads account, Merchant Center, and Analytics are opened under your business. GrowBrandz is added as a manager, so you stay the owner.",
  },
  {
    title: "You see every number, live",
    text: "You get access to a live report and to Google Ads itself, so you can check spend and results at any time.",
  },
  {
    title: "No lock-in contract",
    text: "Our work runs on contract terms, so you can stop if it is not right for you.",
  },
];

const agencyOptions = [
  {
    title: "A freelancer",
    text: "Freelancers cost less and work well for a single task, such as setting up Search ads. The risk is that one person handles strategy, creative, tracking, and the feed, so gaps appear when they are busy or away.",
  },
  {
    title: "An in-house hire",
    text: "A full-time person knows your brand deeply and works only for you. It takes time to hire, and one person rarely covers feeds, creative, tracking, and strategy.",
  },
  {
    title: "A Google Ads company like GrowBrandz",
    text: "A team covers the whole setup, from the feed and tracking to ads and reporting, so work continues when one person is away. It suits D2C brands that want a full set of skills without hiring for each one.",
  },
];

const d2cCategories = [
  {
    title: "FMCG & Consumer Brands",
    text: "Bundles and pack sizes go into the feed, so shoppers can compare options and buy more per order.",
  },
  {
    title: "Food & Beverage",
    text: "Searches spike around festivals and seasons, so campaigns and budgets are planned before each peak.",
  },
  {
    title: "Health & Wellness",
    text: "Google has strict rules on health claims, so ad wording and landing pages are written to follow them.",
  },
  {
    title: "Fashion & Apparel",
    text: "Size, colour, and gender details in the feed decide whether your products show for the right searches.",
  },
  {
    title: "Lifestyle & Consumer Products",
    text: "Higher-priced items need more convincing, so YouTube and retargeting support your Shopping ads.",
  },
];

const faqItems = [
  {
    question: "What does a Google Ads agency do for a D2C brand?",
    answer: "A Google Ads agency for D2C brands plans, runs, and improves the Google campaigns that bring buyers to your store. This includes Search, Shopping, and Performance Max ads, your product feed, tracking, and monthly reports on the orders each campaign earns.",
  },
  {
    question: "How much does a Google Ads agency charge in India?",
    answer: "You pay two things: the ad spend that goes to Google, and the agency's fee. Fees are usually a fixed monthly amount, a share of your ad spend, or a mix of both, and they depend on how many campaigns and how much reporting you need. We give you a written quote after a short call.",
  },
  {
    question: "How much should D2C brands spend on Google Ads?",
    answer: "Spend enough to get steady orders, which is the number of orders you want multiplied by what you can pay for one order. For example, if you can pay Rs 400 per order and want 100 orders, a budget near Rs 40,000 is a sensible start. We work out your own numbers from your margins.",
  },
  {
    question: "Is a Google PPC agency the same as a Google Ads agency?",
    answer: "Yes, they do the same job. PPC means pay-per-click advertising, and Google Ads is Google's PPC platform, which many people still call Google AdWords. A general PPC agency may also run ads on other platforms, while GrowBrandz focuses on Google for this service.",
  },
  {
    question: "What is a good ROAS for a D2C brand?",
    answer: "A good ROAS is one above your break-even point, which is 1 divided by your profit margin. For a product with a 50% margin, break-even is 2, so anything above 2 earns a profit before costs such as shipping, returns, and fees. Your target should be set for each product, not as one number for the whole store.",
  },
  {
    question: "How long does Google Ads take to work?",
    answer: "Search and Shopping ads can bring first orders within a few weeks, while campaigns usually need one to two months of testing before results are steady. Smart bidding needs enough orders to learn, so brands with fewer orders may take longer.",
  },
  {
    question: "Who owns my Google Ads account?",
    answer: "You own it, because your Google Ads account is opened in your business name. With your approval, GrowBrandz is added as a manager, and you can remove access at any time while keeping all your data.",
  },
  {
    question: "Can you run Google Ads for my Shopify store?",
    answer: "Yes, Google Ads for Shopify stores connects your products to Merchant Center, so your Shopping and Performance Max campaigns use your live catalogue. GrowBrandz also builds Shopify stores, so feed and tracking problems can be fixed at the source.",
  },
  {
    question: "How do I choose the best Google Ads agency for D2C?",
    answer: "Look for a Google Ads marketing agency that works with D2C brands, shows real results from stores like yours, gives you your own account, and reports on orders, not just clicks. The best Google Ads agency for you is one that explains its plan in plain words and lets you check every number.",
  },
];

function GoogleChangeIllustration() {
  return (
    <svg
      className="googleAdsIllustration"
      viewBox="0 0 560 440"
      role="img"
      aria-labelledby="google-change-title google-change-desc"
    >
      <title id="google-change-title">Google Ads signals across an AI-powered search page</title>
      <desc id="google-change-desc">
        An illustrated search results page connects product feed details to ad placements and campaign reporting.
      </desc>
      <defs>
        <linearGradient id="changeGlow" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#FFD703" />
          <stop offset="1" stopColor="#ED58DF" />
        </linearGradient>
      </defs>
      <circle cx="426" cy="93" r="52" fill="#ED58DF" />
      <circle cx="90" cy="357" r="36" fill="#FFD703" />
      <path d="M75 64h392a24 24 0 0 1 24 24v244a24 24 0 0 1-24 24H75a24 24 0 0 1-24-24V88a24 24 0 0 1 24-24Z" fill="#FFF2EC" stroke="#2D2323" strokeWidth="4" />
      <path d="M51 111h440" stroke="#2D2323" strokeWidth="3" />
      <circle cx="76" cy="88" r="5" fill="#6842EF" />
      <circle cx="96" cy="88" r="5" fill="#ED58DF" />
      <circle cx="116" cy="88" r="5" fill="#FFD703" />
      <rect x="83" y="136" width="238" height="41" rx="20.5" fill="white" stroke="#6842EF" strokeWidth="3" />
      <circle cx="108" cy="156" r="8" fill="none" stroke="#6842EF" strokeWidth="3" />
      <path d="m114 162 9 9" stroke="#6842EF" strokeWidth="3" strokeLinecap="round" />
      <path d="M143 153h145M143 163h101" stroke="#AAA1B5" strokeWidth="4" strokeLinecap="round" />
      <rect x="83" y="199" width="181" height="104" rx="14" fill="white" />
      <rect x="99" y="215" width="52" height="52" rx="12" fill="#FFD703" />
      <path d="M111 250c8-13 18-21 29-25l5 8-7 17h-27Z" fill="#6842EF" />
      <path d="M165 222h78M165 236h59M99 282h122" stroke="#2D2323" strokeWidth="5" strokeLinecap="round" />
      <rect x="279" y="199" width="207" height="104" rx="14" fill="#6842EF" />
      <text x="298" y="226" fill="#FFD703" fontFamily="Arial, sans-serif" fontSize="13" fontWeight="700" letterSpacing="1.5">AI MAX</text>
      <path d="M299 243h156M299 257h127" stroke="white" strokeWidth="5" strokeLinecap="round" opacity=".8" />
      <path d="M299 279h74" stroke="#FFD703" strokeWidth="5" strokeLinecap="round" />
      <rect x="83" y="316" width="403" height="25" rx="12.5" fill="url(#changeGlow)" />
      <path d="M359 371h112" stroke="#2D2323" strokeWidth="2" strokeDasharray="5 7" />
      <circle cx="392" cy="371" r="7" fill="#6842EF" />
      <circle cx="434" cy="371" r="7" fill="#ED58DF" />
      <circle cx="471" cy="371" r="7" fill="#FFD703" stroke="#2D2323" strokeWidth="2" />
      <path d="m129 340 9 17 18 2-13 12 4 18-18-9-16 9 3-18-13-12 18-2 8-17Z" fill="#FFF2EC" stroke="#2D2323" strokeWidth="3" />
    </svg>
  );
}

function ProductFeedIllustration() {
  return (
    <svg
      className="googleAdsIllustration"
      viewBox="0 0 560 440"
      role="img"
      aria-labelledby="google-feed-title google-feed-desc"
    >
      <title id="google-feed-title">Product feed fields shaping a Shopping ad</title>
      <desc id="google-feed-desc">
        A product catalogue card with image, title, price, and stock details flows into a sample Shopping result.
      </desc>
      <path d="M75 60h274a22 22 0 0 1 22 22v264a22 22 0 0 1-22 22H75a22 22 0 0 1-22-22V82a22 22 0 0 1 22-22Z" fill="#FFF2EC" stroke="#2D2323" strokeWidth="4" />
      <path d="M53 109h318" stroke="#2D2323" strokeWidth="3" />
      <circle cx="77" cy="84" r="5" fill="#6842EF" />
      <circle cx="96" cy="84" r="5" fill="#ED58DF" />
      <text x="83" y="142" fill="#6842EF" fontFamily="Arial, sans-serif" fontSize="13" fontWeight="700" letterSpacing="1.4">MERCHANT CENTER FEED</text>
      <rect x="82" y="163" width="93" height="86" rx="12" fill="#FFD703" />
      <path d="M105 225c6-23 13-38 25-42 14 4 23 19 26 42h-51Z" fill="#ED58DF" stroke="#2D2323" strokeWidth="3" />
      <path d="M117 185c0-7 5-12 13-12s13 5 13 12" fill="none" stroke="#2D2323" strokeWidth="3" />
      <text x="190" y="184" fill="#6F6770" fontFamily="Arial, sans-serif" fontSize="11" fontWeight="700">TITLE</text>
      <path d="M190 198h150M190 210h117" stroke="#2D2323" strokeWidth="4" strokeLinecap="round" />
      <text x="190" y="235" fill="#6F6770" fontFamily="Arial, sans-serif" fontSize="11" fontWeight="700">PRICE + STOCK</text>
      <path d="M190 246h91" stroke="#6842EF" strokeWidth="5" strokeLinecap="round" />
      <path d="M82 271h258M82 289h191M82 307h226M82 325h157" stroke="#AAA1B5" strokeWidth="5" strokeLinecap="round" />
      <path d="M383 216h73" stroke="#6842EF" strokeWidth="4" strokeDasharray="8 8" />
      <path d="m446 204 15 12-15 12" fill="none" stroke="#6842EF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="408" y="88" width="108" height="46" rx="23" fill="#FFD703" stroke="#2D2323" strokeWidth="3" />
      <text x="432" y="116" fill="#2D2323" fontFamily="Arial, sans-serif" fontSize="13" fontWeight="700">CLEAN FEED</text>
      <rect x="398" y="163" width="121" height="194" rx="17" fill="#6842EF" stroke="#2D2323" strokeWidth="4" />
      <rect x="413" y="178" width="91" height="87" rx="11" fill="white" />
      <path d="M435 246c5-22 12-37 23-39 13 2 21 17 24 39h-47Z" fill="#ED58DF" stroke="#2D2323" strokeWidth="2.5" />
      <path d="M447 207c0-7 4-11 11-11s11 4 11 11" fill="none" stroke="#2D2323" strokeWidth="2.5" />
      <text x="414" y="284" fill="#FFD703" fontFamily="Arial, sans-serif" fontSize="10" fontWeight="700">SHOPPING AD</text>
      <path d="M414 298h86M414 310h69" stroke="white" strokeWidth="4" strokeLinecap="round" opacity=".9" />
      <path d="M414 338h52" stroke="#FFD703" strokeWidth="4" strokeLinecap="round" />
      <circle cx="374" cy="359" r="30" fill="#ED58DF" stroke="#2D2323" strokeWidth="3" />
      <path d="m361 359 9 9 18-20" fill="none" stroke="#2D2323" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function GoogleFaqIcon({ active }) {
  return (
    <span className={`faqIcon ${active ? "rotate" : ""}`} aria-hidden="true">
      <svg viewBox="0 0 44 44" fill="none">
        <rect
          width="44"
          height="44"
          rx="22"
          fill={active ? "#6842EF" : "#EFECFD"}
        />
        <path
          d="M16 19L22 25L28 19"
          stroke={active ? "#EFECFD" : "#EC4899"}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

function useGoogleReveal() {
  useEffect(() => {
    const nodes = Array.from(
      document.querySelectorAll(
        ".googleAdsPage .googleReveal, .googleAdsPage [data-google-reveal]"
      )
    );
    if (!nodes.length) return undefined;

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
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
}

function GoogleAdsAgency() {
  const [formOpen, setFormOpen] = useState(false);
  const [activeFaqIndex, setActiveFaqIndex] = useState(null);
  const homeData = useSsrPageData("/", getHomeData);
  const story = homeData?.our_story;
  useGoogleReveal();

  return (
    <>
      <PageSeo
        title="Google Ads Agency for D2C Brands | GrowBrandz"
        description="GrowBrandz is a Google Ads agency for D2C brands in India. We manage Search, Shopping, and Performance Max ads, starting with your product feed."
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
      </Helmet>
      <main className="googleAdsPage">
        <section className="googleAdsHero container">
          <div className="googleAdsHeroCopy">
            <h1>
              Google Ads agency for D2C brands,
              <br />
              from product feed to <span>profit</span>
            </h1>
            <p className="googleAdsLead">
              GrowBrandz is a Google Ads agency for D2C brands in India. We run
              your Search, Shopping, and Performance Max campaigns, fix your
              product feed first, and report what every rupee of ad spend earns.
              Google Ads for D2C brands works best when the feed, the ads, and
              your profit numbers are managed together, and that is how we run
              it.
            </p>
            <div className="googleAdsActions">
              <button
                type="button"
                className="googleAdsButton"
                onClick={() => setFormOpen(true)}
              >
                Book a call <span aria-hidden="true">↗</span>
              </button>
              <a className="googleAdsTextLink" href="#growth-stories">
                Explore our work <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <div className="googleAdsHeroVisual" aria-label="Campaigns connected to product data">
            <div className="heroOrbit heroOrbitOne" />
            <div className="heroOrbit heroOrbitTwo" />
            <div className="googleDashboardWindow" aria-hidden="true">
              <div className="googleDashboardTopbar">
                <span className="googleDashboardBrand"><i /><i /><i /></span>
                <span className="googleDashboardSearch" />
                <span className="googleDashboardAvatar" />
              </div>
              <div className="googleDashboardBody">
                <div className="googleDashboardRail">
                  <i /><i /><i /><i /><i />
                </div>
                <div className="googleDashboardMain">
                  <div className="googleDashboardHeading">
                    <i /><i />
                  </div>
                  <div className="googleDashboardMetrics">
                    <i /><i /><i />
                  </div>
                  <div className="googleDashboardChart">
                    <div className="googleDashboardChartLines"><i /><i /><i /><i /></div>
                    <svg viewBox="0 0 440 150" preserveAspectRatio="none">
                      <path d="M0 119 C38 114 44 79 83 92 S126 109 155 79 201 104 233 62 276 79 305 51 347 70 377 34 412 43 440 15" />
                      <path d="M0 119 C38 114 44 79 83 92 S126 109 155 79 201 104 233 62 276 79 305 51 347 70 377 34 412 43 440 15" />
                    </svg>
                  </div>
                  <div className="googleDashboardBottom">
                    <div className="googleDashboardAd">
                      <i /><span /><span /><span />
                    </div>
                    <div className="googleDashboardDonut"><i /></div>
                    <div className="googleDashboardBars"><i /><i /><i /><i /><i /></div>
                  </div>
                </div>
              </div>
            </div>
            <div className="googleDashboardFloat googleDashboardFloatOne" aria-hidden="true">
              <i /><span /><span />
            </div>
            <div className="googleDashboardFloat googleDashboardFloatTwo" aria-hidden="true">
              <i /><span /><span /><span />
            </div>
          </div>
        </section>

        <section className="googleChangeSection container" id="google-changes" data-google-reveal>
          <div className="googleChangeIntro">
            <h2>What changed in Google Ads in 2027</h2>
            <p>
              Google Ads now uses more AI to decide where your ads show and
              what they say. For D2C brands, three changes matter most.
            </p>
          </div>
          <div className="googleChangeGrid">
            <div className="googleChangeArt">
              <img
                className="googleChangePhoto"
                src={googleAdsEvolutionImage}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
              />
              <GoogleChangeIllustration />
            </div>
            <div className="googleChangePoints">
              <article>
                <span className="googlePointNumber">01</span>
                <div>
                  <h3>AI Max now builds ads from your product feed</h3>
                  <p>
                    AI Max is a setting that lets Google match your ads to more
                    searches and write ad text from your product feed and
                    landing pages. It can bring in new buyers, so D2C brands
                    should set wording limits and keep their feeds accurate.
                  </p>
                </div>
              </article>
              <article>
                <span className="googlePointNumber">02</span>
                <div>
                  <h3>Your ads can now show up inside AI answers</h3>
                  <p>
                    Google now shows ads inside AI Overviews and AI Mode, in the
                    places where it has launched them. To be considered,
                    campaigns need to use AI Max, Performance Max, or broad
                    match, and Shopping ads depend on a clean product feed.
                  </p>
                </div>
              </article>
              <article>
                <span className="googlePointNumber">03</span>
                <div>
                  <h3>Performance Max now shows where your money goes</h3>
                  <p>
                    Performance Max used to be a black box. It now includes
                    channel reports and search term reports, so you can see
                    whether your budget went to Search, Shopping, YouTube, or
                    Display.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="googleServicesSection" id="google-services" data-google-reveal>
          <div className="container">
            <div className="googleSectionHeader">
              <h2>Our Google Ads management services for D2C brands</h2>
              <p>
                Our Google Ads management services cover every part of Google
                that a D2C brand can use to find buyers. As a Google advertising
                agency for D2C, we run these ecommerce PPC services as one plan,
                so the campaigns support each other instead of competing for the
                same budget.
              </p>
            </div>
            <div className="googleServicesGrid">
              {campaignServices.map((service) => (
                <article className="googleServiceCard" key={service.title}>
                  <div className="googleServiceMeta">
                    <span className="googleServiceDot" />
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="googleCampaignSection container" data-google-reveal>
          <div className="googleSectionHeader">
            <h2>Google Ads for ecommerce: which campaign fits you?</h2>
            <p>
              The right campaign depends on your catalogue and your order
              volume. For most D2C ecommerce stores, the choice comes down to
              three setups.
            </p>
          </div>
          <div className="googleCampaignGrid">
            {campaignFits.map((campaign) => (
              <article className="googleCampaignCard" key={campaign.number}>
                <span className="googleCampaignIndex">{campaign.number}</span>
                <h3>{campaign.title}</h3>
                <p>{campaign.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="googleFeedSection" data-google-reveal>
          <div className="container">
            <div className="googleFeedHeader">
              <h2>Your product feed is now your ad creative</h2>
              <p>
                Your product feed is the list of products you send to Google
                Merchant Center, and Google's AI now reads it to write and
                match your ads. A weak feed means weak ads, so we fix the feed
                before raising your budget.
              </p>
            </div>
            <div className="googleFeedGrid">
              <div className="googleFeedChecklist">
                {feedServices.map((service) => (
                  <article key={service.title}>
                    <h3>{service.title}</h3>
                    <p>{service.text}</p>
                  </article>
                ))}
              </div>
              <div className="googleFeedArt">
                <img
                  className="googleFeedPhoto"
                  src={googleAdsFeedImage}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                />
                <ProductFeedIllustration />
              </div>
            </div>
          </div>
        </section>

        <section className="googleProfitSection container" data-google-reveal>
          <div className="googleSectionHeader">
            <h2>Measuring profit, not just ROAS</h2>
            <p>
              ROAS shows how many rupees of sales each rupee of ads brings, but
              it does not show profit. A product with a 40% margin needs a ROAS
              of at least 2.5 to break even, because 1 divided by 0.4 is 2.5.
              That is before costs such as shipping, returns, and payment fees.
            </p>
          </div>
          <div className="googleProfitCards">
            {profitMetrics.map((metric) => (
              <article key={metric.title}>
                <h3>{metric.title}</h3>
                <p>{metric.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="googleBudgetSection" data-google-reveal>
          <div className="container">
            <div className="googleSectionHeader googleReveal">
              <h2>Where your budget goes, step by step</h2>
              <p>
                Your Google Ads budget is released in three stages, so big
                spending only starts once tracking and your feed are working.
              </p>
            </div>
            <div className="googleBudgetGrid">
              {budgetSteps.map((step, index) => (
                <article
                  className={`googleBudgetCard googleReveal googleRevealDelay${index}`}
                  key={step.title}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="googleOwnershipSection" data-google-reveal>
          <div className="container">
            <div className="googleSectionHeader googleReveal">
              <h2>Nothing hidden: your account, your data, your call</h2>
              <p>
                You should be able to leave your Google Ads agency at any time
                and take everything with you. Here is how that works at
                GrowBrandz.
              </p>
            </div>
            <div className="googleOwnershipGrid">
              {ownershipPoints.map((point, index) => (
                <article
                  className={`googleReveal googleRevealDelay${index}`}
                  key={point.title}
                >
                  <h3>{point.title}</h3>
                  <p>{point.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="googleAgencySection container" data-google-reveal>
          <div className="googleSectionHeader">
            <h2>Agency, freelancer, or in-house: which fits you?</h2>
            <p>
              All three can work, and the right one depends on your budget and
              how much you want to manage yourself.
            </p>
          </div>
          <div className="googleAgencyComparison">
            {agencyOptions.map((option, index) => (
              <article
                className={`googleAgencyOption googleAgencyOption${index + 1}`}
                key={option.title}
              >
                <span className="googleAgencyNumber" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{option.title}</h3>
                <p>{option.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="googleAuditSection" data-google-reveal>
          <div className="container googleAuditInner">
            <div>
              <h2>See where your Google Ads budget is leaking</h2>
              <p>
                Send your store link and tell us what you spend on Google Ads
                today. We will check your tracking, product feed, and campaign
                setup, and tell you the first three things to fix.
              </p>
            </div>
            <button type="button" className="googleAdsButton" onClick={() => setFormOpen(true)}>
              Get my free audit
            </button>
          </div>
        </section>

        <section className="googleCategorySection container" data-google-reveal>
          <div className="googleSectionHeader">
            <h2>How Google Ads changes for each D2C category</h2>
            <p>
              Each D2C category behaves differently on Google, so campaigns are
              planned around what your buyers search for and what Google
              allows.
            </p>
          </div>
          <div className="googleCategoryGrid">
            {d2cCategories.map((category, index) => (
              <article key={category.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{category.title}</h3>
                <p>{category.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="container shopStories" id="growth-stories">
          <div className="shopSectionHead">
            <h2>Explore our growth stories</h2>
          </div>
          <StoryShowcase />
        </section>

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

        <section className="homeFAQ">
          <h2>Google Ads questions D2C founders ask</h2>
          <div className="FAQ">
            {faqItems.map((item, index) => {
              const isOpen = activeFaqIndex === index;

              return (
                <div
                  key={item.question}
                  className={`faqItem ${isOpen ? "open" : ""}`}
                >
                  <button
                    type="button"
                    className="faqQuestion"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setActiveFaqIndex(isOpen ? null : index)
                    }
                  >
                    <span>{item.question}</span>
                    <GoogleFaqIcon active={isOpen} />
                  </button>
                  {isOpen && <p className="faqAnswer">{item.answer}</p>}
                </div>
              );
            })}
          </div>
        </section>
      </main>
      <ContactFormModal open={formOpen} onClose={() => setFormOpen(false)} />
    </>
  );
}

export default GoogleAdsAgency;
