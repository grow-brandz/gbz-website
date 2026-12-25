import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ContactFormModal from "../components/contactFormModal";
import GrowthStories from "../components/GrowthStories";
import JaferSection from "../components/JaferSection";
import ServiceFaq from "../components/ServiceFaq";
import { getHomeData } from "../services/api";
import { useSsrPageData } from "../hooks/useSsrPageData";
import Divider from "../components/divider";
import ewdHeroDesktop from "../assets/img/ecommerce/ewd-hero-desktop.jpg";
import ewdHeroPhone from "../assets/img/ecommerce/ewd-hero-phone.jpg";
import beautyProducts from "../assets/img/ecommerce/beauty-products.jpg";
import fashionRack from "../assets/img/ecommerce/fashion-rack.jpg";
import electronics from "../assets/img/ecommerce/electronics.jpg";
import platformChoice from "../assets/img/ecommerce/ewd-platform-choice.jpg";
import { getServicePageContent } from "../content/servicePageContent";
import { ServicePageContent } from "../components/ServicePageContent";

const {
  clientBrands,
  includes,
  services,
  reasons,
  platforms,
  phases,
  categories,
  faqs,
  integrationPartners,
  faqTitle,
} = getServicePageContent("ecommerceWebsite");

function Icon({ children }) {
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

function useEwdReveal() {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll(".ewdPage .ewdReveal"));
    if (!nodes.length) return undefined;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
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
      { threshold: 0.14, rootMargin: "0px 0px -8% 0px" }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
}

function EcommerceWebsite() {
  const [formOpen, setFormOpen] = useState(false);
  const homeData = useSsrPageData("/", getHomeData);
  const story = homeData?.our_story;
  const openForm = () => setFormOpen(true);
  useEwdReveal();

  return (
    <>
      <ServicePageContent page="ecommerceWebsite" />

      <main className="ewdPage">
        <section className="container ewdHero">
          <div className="ewdHeroGrid">
            <div className="ewdHeroCopy">
              <h1 className="ewdHeroTitle">
                <span>Ecommerce Website Development</span>
                <span>Company in India for</span>
                <span className="ewdMark">Stores Built to Sell</span>
              </h1>
              <p className="ewdHeroLead">
                <span>GrowBrandz is an ecommerce website development company</span>
                <span>
                  in India. We design and build stores with the checkout,
                </span>
                <span>
                  speed, and tracking that an Indian brand needs from day one.
                </span>
              </p>
              <div className="ewdHeroActions">
                <button type="button" className="button1" onClick={openForm}>
                  Book a call
                </button>
                <Link className="button2" to={{ hash: "#growth-stories" }}>
                  Explore our work
                </Link>
              </div>
            </div>

            <div className="ewdHeroStage" aria-hidden="false">
              <figure className="ewdHeroDesktop">
                <img
                  src={ewdHeroDesktop}
                  alt="Desktop ecommerce website mockup showing fashion, beauty, and lifestyle product collections"
                  width={960}
                  height={540}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                />
              </figure>
              <figure className="ewdHeroPhone">
                <img
                  src={ewdHeroPhone}
                  alt="Smartphone shopping app showing a multi-category ecommerce storefront"
                  width={360}
                  height={640}
                  loading="eager"
                  decoding="async"
                />
              </figure>
              <figure className="ewdHeroProduct">
                <img
                  src={beautyProducts}
                  alt="Premium beauty product photography"
                  width={420}
                  height={420}
                  loading="eager"
                  decoding="async"
                />
              </figure>
            </div>
          </div>
          <div className="d2cBrandMarquee" style={{ margin: "2rem auto 0" }}>
            <div className="d2cBrandTrack">
              {[0, 1].map((copy) => (
                <ul className="d2cBrands" key={copy} aria-hidden={copy === 1}>
                  {clientBrands.map((brand) => (
                    <li key={`${brand.name}-${copy}`}>
                      <img
                        src={brand.logo}
                        alt={copy === 0 ? `${brand.name} logo` : ""}
                      />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </section>

        <section className="ewdCaps">
          <div className="container">
            <div className="ewdCapsHead ewdReveal">
              <h2>What our ecommerce website development includes</h2>
              <p className="ewdLead">
                Ecommerce website development is everything that goes into
                building an online store that people can find, trust, and buy
                from. Most projects are made up of four parts.
              </p>
            </div>
            <div className="ewdCapsMosaic">
              {includes.map((item, index) => (
                <article
                  key={item.title}
                  className={`ewdCap ${item.tone} ${item.image ? "hasMedia" : ""} ewdReveal ewdDelay${index % 3}`.trim()}
                >
                  {item.image ? (
                    <div className="ewdCapShot" aria-hidden="true">
                      <img src={item.image} alt="" loading="lazy" decoding="async" />
                    </div>
                  ) : null}
                  <div className="ewdCapBody">
                    <span className="ewdCapIcon">{item.icon}</span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="ewdServices">
          <div className="container">
            <div className="ewdServicesHead ewdReveal">
              <h2>Our ecommerce website development services</h2>
              <p className="ewdLead">
                Whether you are starting fresh or fixing a store you already
                have, these are the ecommerce website development services
                GrowBrandz offers.
              </p>
            </div>
            <div className="ewdServiceRows">
              {services.map((service, index) => (
                <article
                  key={service.title}
                  className={`ewdServiceRow ewdReveal ewdDelay${index % 3}`}
                >
                  <span>{service.icon}</span>
                  <div>
                    <h3>{service.title}</h3>
                    <p>{service.text}</p>
                  </div>
                </article>
              ))}
            </div>
            <div className="ewdServicesCta ewdReveal">
              <div className="ewdServicesCtaCopy">
                <h3>Starting fresh or fixing a store you already have?</h3>
                <p>
                  Tell us what you need, and we will share the right next step
                  for your ecommerce store.
                </p>
              </div>
              <button type="button" className="button1" onClick={openForm}>
                Book a call
              </button>
            </div>
          </div>
        </section>

        <section className="ewdWhy">
          <div className="container ewdWhyInner">
            <div className="ewdWhySticky ewdReveal">
              <h2>Why GrowBrandz stands out from other ecommerce website companies</h2>
              <p className="ewdLead">
                Every ecommerce website development agency says it has an expert
                team and delivers on time. Here is what is actually different
                about working with GrowBrandz.
              </p>
              <div className="ewdWhyCollage">
                <figure>
                  <img
                    src={fashionRack}
                    alt="Fashion products styled for an online store"
                    width={480}
                    height={640}
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
                <figure>
                  <img
                    src={beautyProducts}
                    alt="Beauty product flat lay for ecommerce"
                    width={320}
                    height={320}
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
                <figure>
                  <img
                    src={electronics}
                    alt="Electronics product showcase"
                    width={320}
                    height={320}
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
              </div>
            </div>
            <div className="ewdWhyList">
              {reasons.map((item, index) => (
                <article
                  key={item.title}
                  className={`ewdWhyItem ewdReveal ewdDelay${index % 3}`}
                >
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="container ewdTech">
          <div className="ewdSectionHead ewdReveal">
            <h2>Which platform fits your store?</h2>
            <p className="ewdLead">
              The right platform depends on your products, your team, and how
              fast you want to grow. Here is a plain guide to the three common
              routes.
            </p>
          </div>
          <div className="ewdPlatforms">
            {platforms.map((item, index) => (
              <article
                key={item.title}
                className={`ewdPlatform ewdReveal ewdDelay${index % 3}`}
              >
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="ewdFinal">
          <div className="container ewdFinalInner ewdReveal">
            <div>
              <h2>Not sure which to pick?</h2>
              <p>
                Tell us what you sell, whether you have a store today, and when
                you would like to launch. GrowBrandz will reply with the
                platform we would suggest, the pages your store needs and a
                realistic timeline.
              </p>
              <button type="button" className="button2" onClick={openForm}>
                Book a call
              </button>
            </div>
            <figure className="ewdFinalArt">
              <img
                src={platformChoice}
                alt="Two people reviewing an ecommerce store design on a laptop"
                width={720}
                height={540}
                loading="lazy"
                decoding="async"
              />
            </figure>
          </div>
        </section>

        <section className="ewdProcess">
          <div className="container">
            <div className="ewdProcessHead ewdReveal">
              <h2>From first call to launch day</h2>
              <p className="ewdLead">
                Most stores launch in about six weeks, though the exact time
                depends on how many products and features you need. Here is how
                it usually goes.
              </p>
            </div>
            <ol className="ewdJourney">
              {phases.map((step, index) => (
                <li
                  key={step.title}
                  className={`ewdJourneyItem ewdReveal ewdDelay${index % 3}`}
                >
                  <div className="ewdJourneyMark" aria-hidden="true">
                    <span>Weeks</span>
                    <strong>{step.range}</strong>
                  </div>
                  <div className="ewdJourneyCopy">
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="ewdTools">
          <div className="container">
            <div className="ewdToolsFrame">
              <div className="ewdToolsVisual">
                <div className="ewdToolsFlow" aria-hidden="true">
                  <span className="ewdToolsStep">
                    <Icon>
                      <path d="M6 8h12l1 12H5L6 8z" />
                      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
                    </Icon>
                  </span>
                  <span className="ewdToolsWire" />
                  <span className="ewdToolsStep isAccent">
                    <Icon>
                      <rect x="3" y="6" width="18" height="12" rx="2" />
                      <path d="M3 10h18" />
                      <path d="M7 14h4" />
                    </Icon>
                  </span>
                  <span className="ewdToolsWire" />
                  <span className="ewdToolsStep isPink">
                    <Icon>
                      <path d="M3 7h11v9H3z" />
                      <path d="M14 10h4l3 3v3h-7z" />
                      <circle cx="7.5" cy="18" r="1.6" />
                      <circle cx="17.5" cy="18" r="1.6" />
                    </Icon>
                  </span>
                </div>
                <div className="ewdToolsDock">
                  {integrationPartners.map((partner) => (
                    <div key={partner.name} className="ewdToolsLogo">
                      <img src={partner.logo} alt={partner.name} loading="lazy" />
                    </div>
                  ))}
                </div>
              </div>
              <div className="ewdToolsCopy">
                <h2>Connected to the payment and shipping tools you already use</h2>
                <button type="button" className="button1" onClick={openForm}>
                  Book a call
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="container ewdTech">
          <div className="ewdSectionHead ewdReveal">
            <h2>Stores built for your category</h2>
            <p className="ewdLead">
              Shoppers in different categories look for different things, so
              each store is planned around what your buyers need.
            </p>
          </div>
          <div className="ewdCats">
            {categories.map((item, index) => (
              <article
                key={item.title}
                className={`ewdCat ewdReveal ewdDelay${index % 3}`}
              >
                <h3>{item.title}</h3>
                <p>{item.text}</p>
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

export default EcommerceWebsite;
