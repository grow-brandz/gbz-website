import { useEffect, useState } from "react";
import ContactFormModal from "../components/contactFormModal";
import Divider from "../components/divider";
import GrowthStories from "../components/GrowthStories";
import JaferSection from "../components/JaferSection";
import ServiceFaq from "../components/ServiceFaq";
import { getHomeData } from "../services/api";
import { useSsrPageData } from "../hooks/useSsrPageData";
import googleAdsEvolutionImage from "../assets/img/google/ai-max-product-feed.png";
import googleAdsFeedImage from "../assets/img/google/ads-inside-ai-answers.png";
import googleAdsReportImage from "../assets/img/google/performance-max-channel-report.png";
import { getServicePageContent } from "../content/servicePageContent";
import { ServicePageContent } from "../components/ServicePageContent";

const {
  campaignServices,
  campaignFits,
  feedServices,
  profitMetrics,
  budgetSteps,
  ownershipPoints,
  agencyOptions,
  d2cCategories,
  faqs,
  faqTitle,
} = getServicePageContent("googleAds");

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
  const homeData = useSsrPageData("/", getHomeData);
  const story = homeData?.our_story;
  useGoogleReveal();

  return (
    <>
      <ServicePageContent page="googleAds" />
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
                Explore our work <span aria-hidden="true">↗</span>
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
            <article className="googleChangeCard">
              <div className="googleChangeCardImage">
                <img
                  src={googleAdsEvolutionImage}
                  alt="Google Shopping ads and sponsored search results built from a product feed"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="googleChangeCardContent">
                <h3>AI Max now builds ads from your product feed</h3>
                <p>
                  AI Max is a setting that lets Google match your ads to more
                  searches and write ad text from your product feed and
                  landing pages. It can bring in new buyers, so D2C brands
                  should set wording limits and keep their feeds accurate.
                </p>
              </div>
            </article>
            <article className="googleChangeCard">
              <div className="googleChangeCardImage">
                <img
                  src={googleAdsFeedImage}
                  alt="Google AI Overview showing sponsored product ads inside the answer"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="googleChangeCardContent">
                <h3>Your ads can now show up inside AI answers</h3>
                <p>
                  Google now shows ads inside AI Overviews and AI Mode, in the
                  places where it has launched them. To be considered,
                  campaigns need to use AI Max, Performance Max, or broad
                  match, and Shopping ads depend on a clean product feed.
                </p>
              </div>
            </article>
            <article className="googleChangeCard">
              <div className="googleChangeCardImage">
                <img
                  src={googleAdsReportImage}
                  alt="Google Ads Performance Max report showing channel spend and search terms"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="googleChangeCardContent">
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
        </section>

        <section className="googleServicesSection" id="google-services" data-google-reveal>
          <div className="container">
            <div className="googleSectionHeader googleServicesHeader">
              <h2>
                <span>Our Google Ads</span>
                <span>management services</span>
                <span>for D2C brands</span>
              </h2>
              <p>
                Our Google Ads management services cover every part of Google
                that a D2C brand can use to find buyers. As a Google advertising
                agency for D2C, we run these ecommerce PPC services as one plan,
                so the campaigns support each other instead of competing for the
                same budget.
              </p>
              <div className="googleServicesActions">
                <button
                  type="button"
                  className="googleAdsButton"
                  onClick={() => setFormOpen(true)}
                >
                  Book a call <span aria-hidden="true">↗</span>
                </button>
              </div>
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
            <h2>
              <span>Google Ads for ecommerce:</span>
              <span>which campaign fits you?</span>
            </h2>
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
              <h2>
                <span>Your product feed is</span>
                <span>now your ad creative</span>
              </h2>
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
              <h2>
                <span>Where your budget</span>
                <span>goes, step by step</span>
              </h2>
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
              <h2>
                <span>Nothing hidden:</span>
                <span>your account, your data,</span>
                <span>your call</span>
              </h2>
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
            <h2>
              <span>Agency, freelancer,</span>
              <span>or in-house:</span>
              <span>which fits you?</span>
            </h2>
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
            <h2>
              <span>How Google Ads changes</span>
              <span>for each D2C category</span>
            </h2>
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

        <GrowthStories />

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

        <ServiceFaq title={faqTitle} items={faqs} />
      </main>
      <ContactFormModal open={formOpen} onClose={() => setFormOpen(false)} />
    </>
  );
}

export default GoogleAdsAgency;
