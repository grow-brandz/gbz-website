import { useState } from "react";
import { Link } from "react-router-dom";
import Divider from "../components/divider";
import LottieLoop from "../components/lottiecomp";
import ContactFormModal from "../components/contactFormModal";
import GrowthStories from "../components/GrowthStories";
import JaferSection from "../components/JaferSection";
import ServiceFaq from "../components/ServiceFaq";
import { getHomeData } from "../services/api";
import { useSsrPageData } from "../hooks/useSsrPageData";
import { getServicePageContent } from "../content/servicePageContent";
import { ServicePageContent } from "../components/ServicePageContent";

const {
  reasons,
  stats,
  services,
  steps,
  categories,
  brands,
  faqs,
  faqTitle,
} = getServicePageContent("d2cPerformance");

export function CategoryIcon({ name }) {
  const props = {
    viewBox: "0 0 24 24",
    fill: "none",
    "aria-hidden": true,
  };

  if (name === "bag") {
    return (
      <svg {...props}>
        <path d="M6.5 8.5h11l-.8 10.2a1.5 1.5 0 0 1-1.5 1.3H8.8a1.5 1.5 0 0 1-1.5-1.3L6.5 8.5Z" stroke="currentColor" strokeWidth="1.8" />
        <path d="M9 8.5V7a3 3 0 0 1 6 0v1.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }

  if (name === "cup") {
    return (
      <svg {...props}>
        <path d="M7 8.5h8.2v5.2a3.4 3.4 0 0 1-3.4 3.4H10A3 3 0 0 1 7 14.1V8.5Z" stroke="currentColor" strokeWidth="1.8" />
        <path d="M15.2 10H17a2 2 0 0 1 0 4h-1.6M8 20.5h8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }

  if (name === "heart") {
    return (
      <svg {...props}>
        <path d="M12 19.2s-6.2-3.8-6.2-8.1A3.4 3.4 0 0 1 12 8.6a3.4 3.4 0 0 1 6.2 2.5c0 4.3-6.2 8.1-6.2 8.1Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    );
  }

  if (name === "hanger") {
    return (
      <svg {...props}>
        <path d="M12 7.2a1.6 1.6 0 1 0-1.5-2.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M12 7.2 4.8 13.2a1.6 1.6 0 0 0 1 2.8h12.4a1.6 1.6 0 0 0 1-2.8L12 7.2Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    );
  }

  return (
    <svg {...props}>
      <path d="M12 3.8 13.2 8l4.3 1.2L13.2 10.4 12 14.6 10.8 10.4 6.5 9.2 10.8 8 12 3.8Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M17.2 14.2 17.8 16l1.8.6-1.8.6-.6 1.8-.6-1.8-1.8-.6 1.8-.6.6-1.8Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

function D2cPerformance() {
  const [formOpen, setFormOpen] = useState(false);
  const homeData = useSsrPageData("/", getHomeData);
  const story = homeData?.our_story;

  return (
    <>
      <ServicePageContent page="d2cPerformance" />

      <main className="d2cPage">
        <section className="container d2cHero servicesHero commonHero">
          <h1>
            D2C Performance Marketing Agency That{" "}
            <span className="word">
              <svg
                className="highlight-shape"
                width="680"
                height="125"
                viewBox="0 0 680 125"
                preserveAspectRatio="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M0 30.8266L680 0V115.176L340 120.542L0 125V30.8266Z"
                  fill="#EC4899"
                />
              </svg>
              <span>Turns Ad Spend Into Sales</span>
            </span>
          </h1>
          <p>
            GrowBrandz is the best D2C performance marketing agency for product
            brands. We find the right buyers, fix what stops them from ordering,
            and show you every sale in plain words.
          </p>
          <div className="d2cHeroActions">
            <button
              type="button"
              className="button1"
              onClick={() => setFormOpen(true)}
            >
              Book a call
            </button>
            <Link className="button2" to={{ hash: "#growth-stories" }}>
              Explore our work
            </Link>
          </div>
          <div className="d2cBrandMarquee">
            <div className="d2cBrandTrack">
              {[0, 1].map((copy) => (
                <ul className="d2cBrands" key={copy} aria-hidden={copy === 1}>
                  {brands.map((brand) => (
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
          <LottieLoop
            src={() => import("../assets/lotties/services-hero.json")}
            className="commonHeroFloat servicesHeroFloat"
          />
        </section>

        <section className="container d2cReasons">
          <h2>
            Why D2C brands <span>choose</span> GrowBrandz
          </h2>
          <p className="d2cLead">
            You've built a product people want. Now you need marketing that
            turns that demand into consistent sales without eating into your
            margins.
          </p>
          <div className="d2cReasonGrid">
            {reasons.map((item, index) => (
              <article key={item.title}>
                <p>0{index + 1}</p>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <Divider
          bgColor="#FFF2EC"
          fillColor="#6842EF"
          boxStroke="#FFFFFF"
          gridStroke="#000000"
        />

        <section className="container d2cNeed">
          <h2>Why D2C brands need performance marketing</h2>
          <div className="d2cStats">
            {stats.map((item) => (
              <article key={item.figure}>
                <p className="d2cFigure">{item.figure}</p>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
          <p>
            India's D2C market is expanding rapidly, creating new opportunities
            for brands to reach customers and scale their businesses. But with
            increasing competition and changing consumer behavior, sustainable
            growth requires more than just visibility. Performance marketing
            helps D2C brands reach the right audience, optimize ad spend, and
            turn marketing efforts into measurable sales.
          </p>
          <div className="d2cCtaLine">
            <h3>Ready to turn these growth opportunities into sales?</h3>
            <button
              type="button"
              className="button1"
              onClick={() => setFormOpen(true)}
            >
              Let's talk
            </button>
          </div>
        </section>

        <section className="container d2cServices">
          <h2>Our D2C performance marketing services</h2>
          <p className="d2cLead">
            GrowBrandz's D2C performance marketing covers every step that takes
            a shopper from first view to repeat order.
          </p>
          {services.map((service, index) => (
            <article className="d2cService" key={service.title}>
              <div>
                <p className="d2cIndex">0{index + 1}</p>
                <h3>{service.title}</h3>
              </div>
              <div>
                <p>{service.text}</p>
                <ul>
                  {service.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                {service.to ? (
                  <Link className="d2cExploreSoon" to={service.to}>
                    {service.button}
                  </Link>
                ) : (
                  <span className="d2cExploreSoon">
                    {service.button}
                    <span className="soonBadge">Coming soon</span>
                  </span>
                )}
              </div>
            </article>
          ))}
        </section>

        <Divider
          bgColor="#FFF2EC"
          fillColor="#6842EF"
          boxStroke="#FFFFFF"
          gridStroke="#000000"
        />

        <section className="container d2cSteps">
          <h2>How GrowBrandz helps your D2C brand grow</h2>
          <p className="d2cLead">From first call to steady sales in 5 steps.</p>
          <ol>
            {steps.map((step, index) => (
              <li key={step.title}>
                <p className="d2cIndex">0{index + 1}</p>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="container d2cCall">
          <h2>Ready to find what is slowing your D2C sales?</h2>
          <p>
            Book a 30-minute call. Bring your store link and ad numbers. We
            will tell you what we would fix first.
          </p>
          <button
            type="button"
            className="button1"
            onClick={() => setFormOpen(true)}
          >
            Book a call
          </button>
        </section>

        <section className="container d2cCategories">
          <h2>Our D2C brand marketing for every category</h2>
          <p className="d2cLead">
            We understand that every category has different buyers, buying
            habits, and growth challenges. Our performance marketing approach
            adapts to what works for your category.
          </p>
          <div className="d2cCategoryGrid">
            {categories.map((item) => (
              <article key={item.title}>
                <span className="d2cCategoryIcon">
                  <CategoryIcon name={item.icon} />
                </span>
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

export default D2cPerformance;
