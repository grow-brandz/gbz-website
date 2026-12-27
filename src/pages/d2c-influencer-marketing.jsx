import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Divider from "../components/divider";
import LottieLoop from "../components/lottiecomp";
import ContactFormModal from "../components/contactFormModal";
import GrowthStories from "../components/GrowthStories";
import JaferSection from "../components/JaferSection";
import ServiceFaq from "../components/ServiceFaq";
import { getHomeData } from "../services/api";
import { useSsrPageData } from "../hooks/useSsrPageData";
import { CategoryIcon } from "./d2c-performance-marketing.jsx";
import { getServicePageContent } from "../content/servicePageContent";
import { ServicePageContent } from "../components/ServicePageContent";

const {
  brands,
  reels,
  reasons,
  readiness,
  services,
  steps,
  categories,
  faqs,
  faqTitle,
} = getServicePageContent("d2cInfluencer");

function Highlight({ children }) {
  return (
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
      <span>{children}</span>
    </span>
  );
}

function CreatorReels() {
  const rowRef = useRef(null);

  useEffect(() => {
    const row = rowRef.current;
    if (!row || typeof window === "undefined") return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const videos = [...row.querySelectorAll("video")];

    const start = () => {
      videos.forEach((video) => {
        if (!video.getAttribute("src")) {
          video.src = video.dataset.src;
          video.load();
        }
        if (!reduced) {
          const play = video.play();
          if (play) play.catch(() => {});
        }
      });
    };

    const onScroll = () => {
      const box = row.getBoundingClientRect();
      if (box.top < window.innerHeight + 200 && box.bottom > -200) start();
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="d2cReelRow" ref={rowRef} aria-label="Creator reels">
      {reels.map((reel) => (
        <a
          className="d2cReel"
          key={reel.href}
          href={reel.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={reel.label}
        >
          <video
            data-src={reel.src}
            muted
            loop
            playsInline
            preload="none"
          />
        </a>
      ))}
    </div>
  );
}

function D2cInfluencer() {
  const [formOpen, setFormOpen] = useState(false);
  const homeData = useSsrPageData("/", getHomeData);
  const story = homeData?.our_story;

  return (
    <>
      <ServicePageContent page="d2cInfluencer" />

      <main className="d2cPage">
        <section className="container d2cHero servicesHero commonHero">
          <h1>
            D2C Influencer Marketing Agency With{" "}
            <Highlight>Creators Your Buyers Trust</Highlight>
          </h1>
          <p>
            Not sure which creators are worth your money? GrowBrandz is a D2C
            influencer marketing agency in India that finds the right ones,
            runs the campaign, and shows you which posts led to orders.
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

        <section className="container d2cReels">
          <CreatorReels />
        </section>

        <section className="container d2cReasons">
          <h2>
            Why D2C brands choose us for <span>influencer</span> marketing
          </h2>
          <p className="d2cLead">
            Influencer marketing for D2C brands only works when the creator, the
            product, and the audience match. You have probably seen a post
            collect plenty of likes and very few orders, and this is how
            GrowBrandz avoids that.
          </p>
          <div className="d2cReasonGrid">
            {reasons.map((item, index) => (
              <article key={item.title}>
                <p className="d2cIndex">0{index + 1}</p>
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

        <section className="container d2cReady">
          <h2>Is your brand ready for influencer marketing?</h2>
          <div className="d2cReadyGrid">
            {readiness.map((item, index) => (
              <article key={item.title}>
                <p className="d2cIndex">0{index + 1}</p>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
          <div className="d2cReadyClose">
            <div>
              <p>
                Before you spend on influencers, ask yourself one thing: if a
                thousand new people visited your store tomorrow, would it be
                ready for them? Not sure? We will tell you honestly.
              </p>
              <p>
                Book a call and tell us about your brand. GrowBrandz will say
                whether now is a good time, or what to fix first.
              </p>
            </div>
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
          <h2>What we handle in your influencer campaigns</h2>
          <p className="d2cLead">
            Here is what GrowBrandz handles for you. Our influencer marketing
            services for D2C brands cover everything from the first creator
            search to the final report, so you are not left chasing influencers
            over DMs.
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
              </div>
            </article>
          ))}
          <button
            type="button"
            className="button1"
            onClick={() => setFormOpen(true)}
          >
            Find my ideal influencers
          </button>
        </section>

        <Divider
          bgColor="#FFF2EC"
          fillColor="#6842EF"
          boxStroke="#FFFFFF"
          gridStroke="#000000"
        />

        <section className="container d2cSteps">
          <h2>How an influencer campaign runs with us</h2>
          <p className="d2cLead">From first brief to final report in 5 steps.</p>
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
          <h2>Ready to find which creators could sell your product?</h2>
          <p>
            Tell us what you sell and who buys it, and GrowBrandz will sketch
            out the kind of creators who could work for you. A short call is
            all it takes to get started.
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
          <h2>How creators work for each D2C category</h2>
          <p className="d2cLead">
            Buyers listen to different people in different categories. Someone
            who trusts a fitness creator for supplements may not take skincare
            advice from the same person.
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

export default D2cInfluencer;
