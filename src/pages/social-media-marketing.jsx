import { useState } from "react";
import ContactFormModal from "../components/contactFormModal";
import Divider from "../components/divider";
import GrowthStories from "../components/GrowthStories";
import JaferSection from "../components/JaferSection";
import ServiceFaq from "../components/ServiceFaq";
import { getHomeData } from "../services/api";
import { useSsrPageData } from "../hooks/useSsrPageData";
import { getServicePageContent } from "../content/servicePageContent";
import { ServicePageContent } from "../components/ServicePageContent";
import socialHero from "../assets/img/social/social-hero-content.jpg";
import socialCampaign from "../assets/img/social/social-campaign-table.jpg";
import socialStrategy from "../assets/img/social/social-brand-strategy.jpg";

const {
  heroTitle,
  heroLead,
  reasonsTitle,
  reasonsLead,
  reasons,
  servicesTitle,
  servicesLead,
  services,
  mixTitle,
  mixLead,
  contentMix,
  sellTitle,
  sellLead,
  sellPoints,
  metricsTitle,
  metricsLead,
  metrics,
  auditTitle,
  auditLead,
  categoriesTitle,
  categoriesLead,
  categories,
  faqs,
  faqTitle,
} = getServicePageContent("socialMedia");

function SocialIcon({ children }) {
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

const reasonIcons = [
  <SocialIcon key="photo">
    <rect x="3.5" y="5" width="17" height="14" rx="2.2" />
    <circle cx="9" cy="10" r="1.6" />
    <path d="M4.2 16.2 8.6 12l3.1 3.1 2.4-2.4 5.7 5.5" />
  </SocialIcon>,
  <SocialIcon key="link">
    <path d="M9.2 14.8 7.6 16.4a3.2 3.2 0 0 1-4.5-4.5l2.3-2.3a3.2 3.2 0 0 1 4.5 0" />
    <path d="M14.8 9.2 16.4 7.6a3.2 3.2 0 0 1 4.5 4.5l-2.3 2.3a3.2 3.2 0 0 1-4.5 0" />
    <path d="M9.5 14.5 14.5 9.5" />
  </SocialIcon>,
  <SocialIcon key="buyer">
    <circle cx="12" cy="8" r="3.1" />
    <path d="M5.4 19.2c.8-3.2 3.3-5 6.6-5s5.8 1.8 6.6 5" />
  </SocialIcon>,
];

const serviceIcons = [
  <SocialIcon key="strategy">
    <path d="M8 4.5h8.2A1.8 1.8 0 0 1 18 6.3v13.2H8A1.8 1.8 0 0 1 6.2 17.7V6.3A1.8 1.8 0 0 1 8 4.5Z" />
    <path d="M9.4 9h5.4M9.4 12.2h5.4M9.4 15.4h3.4" />
  </SocialIcon>,
  <SocialIcon key="reels">
    <rect x="7" y="3.4" width="10" height="17.2" rx="2.2" />
    <path d="M10.6 9.6 15 12l-4.4 2.4z" />
  </SocialIcon>,
  <SocialIcon key="creators">
    <circle cx="9" cy="8.2" r="2.5" />
    <circle cx="16.2" cy="9.2" r="2.1" />
    <path d="M4.4 18.6c.6-2.7 2.5-4.2 4.6-4.2s4 1.5 4.6 4.2" />
    <path d="M13.6 18.6c.4-1.8 1.6-2.9 3.1-2.9 1.4 0 2.6 1 3.1 2.9" />
  </SocialIcon>,
  <SocialIcon key="replies">
    <path d="M5 6.2h14A1.8 1.8 0 0 1 20.8 8v7.2A1.8 1.8 0 0 1 19 17H9.2L5 20.2V8A1.8 1.8 0 0 1 6.8 6.2Z" />
  </SocialIcon>,
  <SocialIcon key="shops">
    <path d="M6.2 8.2h11.6l-.8 10.4H7z" />
    <path d="M9 8.2V6.8A3 3 0 0 1 12 3.8a3 3 0 0 1 3 3v1.4" />
  </SocialIcon>,
  <SocialIcon key="report">
    <path d="M4.5 19.2h15" />
    <path d="M7.2 19.2V11" />
    <path d="M12 19.2V6.4" />
    <path d="M16.8 19.2v-5.4" />
  </SocialIcon>,
];

const mixIcons = [
  <SocialIcon key="discover">
    <circle cx="11" cy="11" r="6.2" />
    <path d="M16 16.2 20.2 20.4" />
  </SocialIcon>,
  <SocialIcon key="trust">
    <path d="M12 3.6 19.2 6.4v5.3c0 4.4-3 7.4-7.2 8.7-4.2-1.3-7.2-4.3-7.2-8.7V6.4L12 3.6Z" />
    <path d="M9.2 12.1 11.1 14l3.8-4.1" />
  </SocialIcon>,
  <SocialIcon key="decide">
    <path d="M6.2 8.2h11.6l-.8 10.4H7z" />
    <path d="M9 8.2V6.8A3 3 0 0 1 12 3.8a3 3 0 0 1 3 3v1.4" />
    <path d="M9.4 13.4 11.2 15.2 14.8 11.4" />
  </SocialIcon>,
  <SocialIcon key="return">
    <path d="M7.2 8.4H4.6V5.8" />
    <path d="M4.8 8.2A7.4 7.4 0 1 1 5.6 16" />
    <path d="M16.8 15.6h2.6v2.6" />
    <path d="M19.2 15.8A7.4 7.4 0 1 1 18.4 8" />
  </SocialIcon>,
];

const categoryIcons = [
  <SocialIcon key="fmcg">
    <path d="M4.6 8.2 12 4.4l7.4 3.8v8.2L12 20.2 4.6 16.4V8.2Z" />
    <path d="M12 12.2V20.2M4.6 8.2 12 12.2l7.4-4" />
  </SocialIcon>,
  <SocialIcon key="food">
    <path d="M8 4.4v6.2a2.2 2.2 0 0 0 4.4 0V4.4" />
    <path d="M10.2 10.6V19.6" />
    <path d="M16.4 4.4v15.2" />
    <path d="M16.4 4.4c1.8.4 2.8 1.8 2.8 3.6 0 1.6-.8 2.8-2.8 3.2" />
  </SocialIcon>,
  <SocialIcon key="health">
    <path d="M12 19.4s-6.8-4.1-6.8-8.6A3.7 3.7 0 0 1 12 8.2a3.7 3.7 0 0 1 6.8 2.6c0 4.5-6.8 8.6-6.8 8.6Z" />
  </SocialIcon>,
  <SocialIcon key="fashion">
    <path d="M9.2 5.2 12 7.4l2.8-2.2 3.8 2.2-1.8 2.4v9.4H7.2V9.8L5.4 7.4 9.2 5.2Z" />
  </SocialIcon>,
  <SocialIcon key="lifestyle">
    <path d="M4.6 11.2 12 4.8l7.4 6.4" />
    <path d="M7 10.4V19.2h10V10.4" />
    <path d="M10.2 19.2v-4.4h3.6v4.4" />
  </SocialIcon>,
];

function SocialMediaMarketing() {
  const [formOpen, setFormOpen] = useState(false);
  const homeData = useSsrPageData("/", getHomeData);
  const story = homeData?.our_story;
  const openForm = () => setFormOpen(true);

  return (
    <>
      <ServicePageContent page="socialMedia" />

      <main className="socialPage">
        <section className="container socialHero">
          <div className="socialHeroCopy">
            <h1>{heroTitle}</h1>
            <p className="socialLead">{heroLead}</p>
            <div className="socialActions">
              <button type="button" className="socialButton" onClick={openForm}>
                Book a call <span aria-hidden="true">↗</span>
              </button>
              <a className="socialTextLink" href="#growth-stories">
                Explore our work <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <figure className="socialHeroVisual">
            <img
              src={socialHero}
              alt="A woman looking at her phone beside a jar of cream on a wooden table"
              width="720"
              height="960"
              decoding="async"
              fetchPriority="high"
            />
          </figure>
        </section>

        <section className="socialRecall">
          <div className="container">
            <div className="socialSectionHead">
              <h2>{reasonsTitle}</h2>
              <p>{reasonsLead}</p>
            </div>
            <div className="socialRecallBoards">
              {reasons.map((item, index) => (
                <article key={item.title}>
                  <span>{reasonIcons[index]}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="socialWork">
          <div className="container">
            <div className="socialSectionHead">
              <h2>{servicesTitle}</h2>
              <p>{servicesLead}</p>
            </div>
            <ol className="socialWorkGrid">
              {services.map((item, index) => (
                <li key={item.title}>
                  <span>{serviceIcons[index]}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="socialWorkAction">
              <button type="button" className="socialButton" onClick={openForm}>
                Book a call <span aria-hidden="true">↗</span>
              </button>
            </div>
          </div>
        </section>

        <section className="socialCampaign">
          <div className="container">
            <div className="socialSectionHead">
              <h2>{mixTitle}</h2>
              <p>{mixLead}</p>
            </div>
            <div className="socialCampaignInner">
              <figure className="socialCampaignVisual">
                <img
                  src={socialCampaign}
                  alt="A phone, storyboard prints, and product samples laid out for a social media campaign"
                  width="1280"
                  height="720"
                  loading="lazy"
                  decoding="async"
                />
              </figure>
              <ol className="socialMixList">
                {contentMix.map((item, index) => (
                  <li key={item.title}>
                    <span>{mixIcons[index]}</span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="socialSell">
          <div className="container">
            <div className="socialSectionHead">
              <h2>{sellTitle}</h2>
              <p>{sellLead}</p>
            </div>
            <div className="socialSellList">
              {sellPoints.map((item, index) => (
                <article key={item.title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="container socialStrategy">
          <div className="socialStrategyCopy">
            <h2>{metricsTitle}</h2>
            <p>{metricsLead}</p>
            <div className="socialMetricList">
              {metrics.map((item) => (
                <article key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
          <figure className="socialStrategyVisual">
            <img
              src={socialStrategy}
              alt="A founder reviewing social content on a laptop and phone beside a brand moodboard"
              width="960"
              height="720"
              loading="lazy"
              decoding="async"
            />
          </figure>
        </section>

        <section className="socialAudit">
          <div className="container socialAuditInner">
            <div>
              <h2>{auditTitle}</h2>
              <p>{auditLead}</p>
            </div>
            <button type="button" className="socialButton" onClick={openForm}>
              Get my free audit <span aria-hidden="true">↗</span>
            </button>
          </div>
        </section>

        <section className="container socialCategories">
          <div className="socialSectionHead">
            <h2>{categoriesTitle}</h2>
            <p>{categoriesLead}</p>
          </div>
          <div className="socialCategoryList">
            {categories.map((item, index) => (
              <article key={item.title}>
                <span>{categoryIcons[index]}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <GrowthStories title="Explore our growth stories" />

        <Divider
          bgColor="#FFD703"
          fillColor="#FFF2EC"
          boxStroke="#000000"
          gridStroke="#FFFFFF"
        />

        <JaferSection story={story} onBook={openForm} />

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

export default SocialMediaMarketing;
