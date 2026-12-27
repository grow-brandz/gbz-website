import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ContactFormModal from "../components/contactFormModal";
import GrowthStories from "../components/GrowthStories";
import JaferSection from "../components/JaferSection";
import ServiceFaq from "../components/ServiceFaq";
import { getHomeData } from "../services/api";
import { useSsrPageData } from "../hooks/useSsrPageData";
import Divider from "../components/divider";
import shopPhoneStore from "../assets/img/shopify/shop-phone-store.jpg";
import shopDesktopStore from "../assets/img/shopify/shop-desktop-store.jpg";
import beautyProducts from "../assets/img/shopify/beauty-products.jpg";
import lifestyleShop from "../assets/img/shopify/lifestyle-shop.jpg";
import shopAfterLaunch from "../assets/img/shopify/shop-after-launch.jpg";
import { getServicePageContent } from "../content/servicePageContent";
import { ServicePageContent } from "../components/ServicePageContent";

const {
  clientBrands,
  storeTypes,
  indiaSetup,
  services,
  team,
  migration,
  afterLaunch,
  faqs,
  faqTitle,
} = getServicePageContent("shopifyWebsite");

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

function useShopReveal() {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll(".shopPage .shopReveal"));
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
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
}

function ShopifyDevelopment() {
  const [formOpen, setFormOpen] = useState(false);
  const homeData = useSsrPageData("/", getHomeData);
  const story = homeData?.our_story;
  const openForm = () => setFormOpen(true);
  useShopReveal();

  return (
    <>
      <ServicePageContent page="shopifyWebsite" />

      <main className="shopPage">
        <section className="container shopHero">
          <div className="shopHeroGlow" aria-hidden="true" />
          <div className="shopHeroCopy shopReveal">
            <h1 className="shopHeroTitle">
              <span>Shopify Website Development</span>
              <span>Built for</span>
              <span className="shopMark">UPI, COD, and Mobile Shoppers</span>
            </h1>
            <p className="shopHeroLead">
              <span>
                GrowBrandz is a Shopify website development agency in India.
              </span>
              <span>
                We design and build Shopify stores that match how Indian
              </span>
              <span>
                customers browse, shop, and pay. From your first store to a
              </span>
              <span>
                complete redesign, we help you create an online store that is
              </span>
              <span>easy to use and ready to grow.</span>
            </p>
            <div className="shopHeroActions">
              <button type="button" className="button1" onClick={openForm}>
                Book a call
              </button>
              <Link className="button2" to={{ hash: "#growth-stories" }}>
                Explore our work
              </Link>
            </div>
          </div>

          <div className="shopHeroVisual shopReveal shopRevealDelay1">
            <span className="shopBlob one" aria-hidden="true" />
            <span className="shopBlob two" aria-hidden="true" />
            <figure className="shopHeroDesktop">
              <img
                src={shopDesktopStore}
                alt="Desktop Shopify storefront preview with fashion and beauty products"
                width={960}
                height={540}
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
            </figure>
            <figure className="shopHeroPhone">
              <img
                src={shopPhoneStore}
                alt="Smartphone showing a modern online shopping store"
                width={360}
                height={640}
                loading="eager"
                decoding="async"
              />
            </figure>
            <figure className="shopHeroProduct">
              <img
                src={beautyProducts}
                alt="Premium beauty product photography for an ecommerce brand"
                width={420}
                height={420}
                loading="lazy"
                decoding="async"
              />
            </figure>
          </div>
          <div className="d2cBrandMarquee" style={{ gridColumn: "1 / -1", margin: "1.5rem auto 0" }}>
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

        <section className="shopTypes">
          <div className="container">
            <div className="shopSectionHead shopReveal">
              <h2>What type of Shopify store does your business need?</h2>
              <p className="shopLead">
                Not every business needs a fully custom Shopify store. The right
                approach depends on your products, features, budget, and
                business goals. Here are four ways we can build your store.
              </p>
            </div>
            <div className="shopTypeRow">
              {storeTypes.map((item, index) => (
                <article
                  key={item.title}
                  className={`shopType shopReveal shopRevealDelay${index % 3}`}
                >
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <div className="shopTypeTimeline">
                    <span>Typical timeline:</span>
                    <strong>{item.timeline}</strong>
                  </div>
                </article>
              ))}
            </div>
            <div className="shopServiceCta shopReveal">
              <div>
                <h3>Not sure which option is right for your business?</h3>
                <p>
                  Share your requirements, and we will recommend a practical
                  approach that fits your needs.
                </p>
              </div>
              <button type="button" className="button1" onClick={openForm}>
                Book a call
              </button>
            </div>
          </div>
        </section>

        <section className="shopWhy">
          <div className="container">
            <div className="shopSectionHead shopReveal">
              <h2>Shopify stores designed for the way Indian customers shop</h2>
              <p className="shopLead">
                Indian customers have different payment and delivery
                preferences. Your store should support these needs from the
                beginning. We configure your Shopify store with the right
                payment, checkout, tax, and shipping features.
              </p>
            </div>
            <div className="shopWhyInner">
              <figure className="shopWhyVisual shopReveal">
                <img
                  src={lifestyleShop}
                  alt="Shopper browsing fashion products in a modern retail experience"
                  width={520}
                  height={520}
                  loading="lazy"
                  decoding="async"
                />
              </figure>
              <div className="shopWhyGrid">
                {indiaSetup.map((item, index) => (
                  <article
                    key={item.title}
                    className={`shopWhyCard shopReveal shopRevealDelay${index % 3}`}
                  >
                    <span>{item.icon}</span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="container shopServices">
          <div className="shopServicesHead shopSectionHead shopReveal">
            <h2>Our Shopify website development and design services</h2>
            <p className="shopLead">
              Whether you are starting a new online store or improving an
              existing one, our Shopify website development services cover the
              complete process.
            </p>
          </div>
          <div className="shopServiceBoard">
            {services.map((service, index) => (
              <article
                key={service.title}
                className={`shopService ${service.tone} shopReveal shopRevealDelay${index % 3}`.trim()}
              >
                <span className="shopServiceIcon">{service.icon}</span>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </article>
            ))}
            <div className="shopServiceBtnCell shopReveal">
              <button type="button" className="button1" onClick={openForm}>
                Book a call
              </button>
            </div>
          </div>
        </section>

        <section className="shopTeam">
          <div className="container">
            <div className="shopSectionHead shopReveal">
              <h2>Meet the team behind your Shopify store</h2>
              <p className="shopLead">
                A successful Shopify project needs more than someone who can
                design a website or write code. You need a team that understands
                the complete shopping experience.
              </p>
              <p className="shopLead">
                At GrowBrandz, different specialists work together to take your
                store from idea to launch.
              </p>
            </div>
            <div className="shopTeamGrid">
              {team.map((item, index) => (
                <article
                  key={item.title}
                  className={`shopTeamCard shopReveal shopRevealDelay${index % 3}`}
                >
                  <span>{item.icon}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <JaferSection story={story} onBook={openForm} />

        <section className="container shopMigrate">
          <div className="shopSectionHead shopReveal">
            <h2>Moving your existing store to Shopify? We make the transition easier</h2>
            <p className="shopLead">
              Changing your ecommerce platform can feel risky, especially when
              you already have customers and search traffic. We plan the
              migration carefully to minimise disruption.
            </p>
          </div>
          <div className="shopMigrateGrid">
            {migration.map((item, index) => (
              <article
                key={item.title}
                className={`shopMigrateCard shopReveal shopRevealDelay${index % 3}`}
              >
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="shopProcess">
          <div className="container">
            <div className="shopSectionHead shopReveal">
              <h2>What happens after your Shopify store launches?</h2>
              <p className="shopLead">
                Launching your store is only the beginning. We also help you
                monitor its performance during the first 30 days.
              </p>
            </div>
            <div className="shopAfterBoard shopReveal">
              <figure className="shopAfterVisual">
                <img
                  src={shopAfterLaunch}
                  alt="Team reviewing Shopify store performance after launch"
                  width={720}
                  height={720}
                  loading="lazy"
                  decoding="async"
                />
              </figure>
              <div className="shopAfter">
                {afterLaunch.map((item, index) => (
                  <article
                    key={item.title}
                    className={`shopReveal shopRevealDelay${index % 3}`}
                  >
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="shopTools">
          <div className="container shopToolsInner">
            <div className="shopToolsCopy">
              <h2>Connect your Shopify store with the tools you already use</h2>
              <p>
                Your online store should work smoothly with the tools that
                support your business operations. We integrate suitable Shopify
                apps and platforms for payments, shipping, customer reviews,
                email marketing, and more.
              </p>
              <button type="button" className="button1" onClick={openForm}>
                Book a call
              </button>
            </div>
            <div className="shopToolsVisual" aria-hidden="true">
              <div className="shopToolsHub">
                <svg
                  className="shopToolsLinks"
                  viewBox="0 0 420 320"
                  fill="none"
                >
                  <circle
                    cx="210"
                    cy="160"
                    r="118"
                    stroke="rgba(255,255,255,0.16)"
                    strokeWidth="1.5"
                    strokeDasharray="6 6"
                  />
                  <circle
                    cx="210"
                    cy="160"
                    r="74"
                    stroke="rgba(255,215,3,0.28)"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M84 82 L210 160 M336 82 L210 160 M62 168 L210 160 M358 168 L210 160 M108 258 L210 160 M312 258 L210 160"
                    stroke="rgba(255,255,255,0.18)"
                    strokeWidth="1.5"
                    strokeDasharray="4 6"
                  />
                </svg>

                <div className="shopToolsCenter">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 8h12l1 12H5L6 8z" />
                    <path d="M9 8V6a3 3 0 0 1 6 0v2" />
                    <path d="M9.5 13.5 11.2 15l3.5-3.5" />
                  </svg>
                </div>

                <div className="shopToolsNode n1">
                  <Icon>
                    <rect x="3" y="6" width="18" height="12" rx="2" />
                    <path d="M3 10h18" />
                  </Icon>
                </div>
                <div className="shopToolsNode n2">
                  <Icon>
                    <path d="M3 7h11v9H3z" />
                    <path d="M14 10h4l3 3v3h-7z" />
                    <circle cx="7.5" cy="18" r="1.6" />
                    <circle cx="17.5" cy="18" r="1.6" />
                  </Icon>
                </div>
                <div className="shopToolsNode n3">
                  <Icon>
                    <path d="m12 3.5 2.5 5 5.5.8-4 3.9.9 5.5L12 16l-4.9 2.7.9-5.5-4-3.9 5.5-.8 2.5-5z" />
                  </Icon>
                </div>
                <div className="shopToolsNode n4">
                  <Icon>
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </Icon>
                </div>
                <div className="shopToolsNode n5">
                  <Icon>
                    <path d="M4 19h16" />
                    <path d="M7 15v-4" />
                    <path d="M12 15V8" />
                    <path d="M17 15v-6" />
                  </Icon>
                </div>
                <div className="shopToolsNode n6">
                  <Icon>
                    <path d="M12 22v-5" />
                    <path d="M9 8V2" />
                    <path d="M15 8V2" />
                    <path d="M18 8v4a6 6 0 0 1-12 0V8z" />
                  </Icon>
                </div>
              </div>
            </div>
          </div>
        </section>

        <GrowthStories />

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

export default ShopifyDevelopment;
