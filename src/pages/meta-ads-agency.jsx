import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ContactFormModal from "../components/contactFormModal";
import Divider from "../components/divider";
import GrowthStories from "../components/GrowthStories";
import JaferSection from "../components/JaferSection";
import ServiceFaq from "../components/ServiceFaq";
import { useSsrPageData } from "../hooks/useSsrPageData";
import { getHomeData } from "../services/api";
import facebookJewellery from "../assets/img/meta/bangles-display.jpg";
import reelsShopping from "../assets/img/meta/online-bags.jpg";
import storiesLifestyle from "../assets/img/meta/stories-phone.jpg";
import storiesBeauty from "../assets/img/meta/cream-jars.jpg";
import { getServicePageContent } from "../content/servicePageContent";
import { ServicePageContent } from "../components/ServicePageContent";

const {
  targetingChanges,
  managementServices,
  agencyRoles,
  creativeFrames,
  trackingSteps,
  indiaPlans,
  ownershipPoints,
  d2cCategories,
  faqs,
  faqTitle,
} = getServicePageContent("metaAds");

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

  return (
    <>
      <ServicePageContent page="metaAds" />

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
          <div className="container">
            <div className="metaServicesMast">
              <h2>
                Our Meta ads management services for{" "}
                <span>D2C brands</span>
              </h2>
              <p>
                Our Meta ads management covers Facebook, Instagram, and Reels
                from one account, so your budget moves to whatever is working.
                As a Facebook ads agency for D2C brands, we also connect each ad
                to your store and your tracking.
              </p>
            </div>
            <div className="metaServicesIndex">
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
        </section>

        <section className="metaAgencySection" data-meta-reveal>
          <div className="container metaAgencySplit">
            <div className="metaAgencyIntro">
              <h2>
                If Meta's AI runs the ads,{" "}
                <span>what does an agency do?</span>
              </h2>
              <p>
                Advantage+ handles a lot of the delivery, but it still needs
                people to give it the right goal, creative, and data. That is
                where a Meta ads agency like GrowBrandz earns its place.
              </p>
              <div className="metaAgencyOrnament" aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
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
        </section>

        <section className="metaCreativeSection" data-meta-reveal>
          <div className="container">
            <div className="metaCreativeIntro">
              <h2>How we make and test your ad creative</h2>
              <p>
                Because creative now does the targeting, GrowBrandz makes the
                ads and runs them in the same team. That means faster tests and
                ads built around what the data says.
              </p>
            </div>
            <ol className="metaCreativeProcess">
              {creativeFrames.map((frame, index) => (
                <li key={frame.title}>
                  <div className="metaCreativeNode" aria-hidden="true">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <i className={`metaCreativeMotif is${index + 1}`} />
                  </div>
                  <div>
                    <h3>{frame.title}</h3>
                    <p>{frame.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="metaTrackingSection" data-meta-reveal>
          <div className="container metaTrackingLayout">
            <div className="metaTrackingIntro">
              <h2>
                Meta ads for ecommerce:{" "}
                <span>tracking Meta can trust</span>
              </h2>
              <p>
                Meta's AI learns from the orders it can see, so missing data
                leads to poor decisions. Strong tracking is the base of every
                successful ecommerce Meta ads account.
              </p>
              <div className="metaTrackingViz" aria-hidden="true">
                <div className="metaTrackLanes">
                  <span className="metaTrackLane isPixel">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="metaTrackLane isCapi">
                    <i />
                    <i />
                    <i />
                  </span>
                </div>
                <div className="metaTrackMerge">
                  <i />
                </div>
                <div className="metaTrackBars">
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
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

        <ServiceFaq title={faqTitle} items={faqs} />
      </main>

      <ContactFormModal open={formOpen} onClose={() => setFormOpen(false)} />
    </>
  );
}

export default MetaAdsAgency;
