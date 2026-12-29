import { useRef, useState } from "react";
import ContactFormModal from "../components/contactFormModal";
import Divider from "../components/divider";
import GrowthStories from "../components/GrowthStories";
import JaferSection from "../components/JaferSection";
import ServiceFaq from "../components/ServiceFaq";
import { getHomeData } from "../services/api";
import { useSsrPageData } from "../hooks/useSsrPageData";
import { getServicePageContent } from "../content/servicePageContent";
import { ServicePageContent } from "../components/ServicePageContent";
import personalHero from "../assets/img/personal/personal-hero-identity.jpg";
import personalContent from "../assets/img/personal/personal-content-creation.jpg";
import personalLeadership from "../assets/img/personal/personal-leadership-stage.jpg";

const {
  heroTitle,
  heroLead,
  reasonsTitle,
  reasonsLead,
  reasons,
  servicesTitle,
  servicesLead,
  services,
  audiencesTitle,
  audiencesLead,
  audiences,
  platformsTitle,
  platformsLead,
  platforms,
  stepsTitle,
  stepsLead,
  steps,
  outcomesTitle,
  outcomesLead,
  outcomes,
  chooseTitle,
  chooseLead,
  choosePoints,
  ctaTitle,
  ctaLead,
  ctaSupport,
  faqs,
  faqTitle,
} = getServicePageContent("personalBranding");

function PersonalIcon({ children }) {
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
  <PersonalIcon key="person">
    <circle cx="12" cy="8" r="3.1" />
    <path d="M5.4 19.2c.8-3.2 3.3-5 6.6-5s5.8 1.8 6.6 5" />
  </PersonalIcon>,
  <PersonalIcon key="knowledge">
    <path d="M5 6.4h9.4A2.2 2.2 0 0 1 16.6 8.6V19H7.2A2.2 2.2 0 0 1 5 16.8V6.4Z" />
    <path d="M16.6 8.8H19a1.6 1.6 0 0 1 1.6 1.6V18" />
    <path d="M8.2 10.2h5.2M8.2 13.2h5.2M8.2 16.2h3.2" />
  </PersonalIcon>,
  <PersonalIcon key="trust">
    <path d="M12 3.6 19.2 6.4v5.3c0 4.4-3 7.4-7.2 8.7-4.2-1.3-7.2-4.3-7.2-8.7V6.4L12 3.6Z" />
    <path d="M9.2 12.1 11.1 14l3.8-4.1" />
  </PersonalIcon>,
  <PersonalIcon key="opportunity">
    <path d="M4.8 16.8 9.4 12l3.1 3.1 6.7-7.3" />
    <path d="M14.6 7.8h4.6v4.6" />
  </PersonalIcon>,
];

const serviceIcons = [
  <PersonalIcon key="strategy">
    <circle cx="12" cy="12" r="7.4" />
    <circle cx="12" cy="12" r="2.2" />
    <path d="M12 4.6v2.2M12 17.2v2.2M4.6 12h2.2M17.2 12h2.2" />
  </PersonalIcon>,
  <PersonalIcon key="linkedin">
    <rect x="4.4" y="4.4" width="15.2" height="15.2" rx="2.4" />
    <path d="M8.2 10.4v5.4M8.2 8.1v.2M11.4 15.8v-3.3c0-1.3.8-2.1 1.9-2.1s1.9.8 1.9 2.1v3.3" />
  </PersonalIcon>,
  <PersonalIcon key="content">
    <rect x="4.2" y="5.2" width="15.6" height="13.6" rx="2" />
    <path d="M8 3.8v2.8M16 3.8v2.8M4.2 9.4h15.6" />
  </PersonalIcon>,
  <PersonalIcon key="story">
    <path d="M6.2 5.2h8.4A2.2 2.2 0 0 1 16.8 7.4V19l-3.2-1.8L10.4 19V7.4A2.2 2.2 0 0 0 8.2 5.2H6.2A1.8 1.8 0 0 0 4.4 7v10.4" />
  </PersonalIcon>,
  <PersonalIcon key="reels">
    <rect x="7" y="3.4" width="10" height="17.2" rx="2.2" />
    <path d="M10.6 9.6 15 12l-4.4 2.4z" />
  </PersonalIcon>,
  <PersonalIcon key="youtube">
    <rect x="3.4" y="6.2" width="17.2" height="11.6" rx="2.4" />
    <path d="M10.4 9.6 15.2 12l-4.8 2.4z" />
  </PersonalIcon>,
  <PersonalIcon key="podcast">
    <rect x="9.2" y="3.8" width="5.6" height="9.2" rx="2.8" />
    <path d="M6.6 11.4a5.4 5.4 0 0 0 10.8 0M12 16.8v3.2M9.2 20h5.6" />
  </PersonalIcon>,
  <PersonalIcon key="photo">
    <path d="M4.4 8.2h3.1l1.3-2h6.4l1.3 2H19.6A1.6 1.6 0 0 1 21.2 9.8v8A1.6 1.6 0 0 1 19.6 19.4H4.4A1.6 1.6 0 0 1 2.8 17.8v-8A1.6 1.6 0 0 1 4.4 8.2Z" />
    <circle cx="12" cy="13.4" r="3" />
  </PersonalIcon>,
  <PersonalIcon key="social">
    <circle cx="7.2" cy="12" r="2.2" />
    <circle cx="16.6" cy="7.2" r="2.2" />
    <circle cx="16.6" cy="16.8" r="2.2" />
    <path d="M9.2 11.1 14.6 8.2M9.2 12.9l5.4 2.9" />
  </PersonalIcon>,
  <PersonalIcon key="pr">
    <path d="M4.6 10.2v3.6h2.6l5.4 3.4V6.8L7.2 10.2H4.6Z" />
    <path d="M16.2 9.2a3.4 3.4 0 0 1 0 5.6M18.4 7.2a6 6 0 0 1 0 9.6" />
  </PersonalIcon>,
  <PersonalIcon key="website">
    <rect x="3.4" y="5" width="17.2" height="14" rx="2" />
    <path d="M3.4 9h17.2M8 5v4" />
  </PersonalIcon>,
];

const audienceIcons = [
  <PersonalIcon key="founders">
    <path d="M4.8 19.2V9.4L12 4.8l7.2 4.6v9.8" />
    <path d="M9.4 19.2v-5.2h5.2v5.2" />
  </PersonalIcon>,
  <PersonalIcon key="ceos">
    <rect x="3.8" y="8.2" width="16.4" height="11" rx="1.8" />
    <path d="M8.4 8.2V6.6A1.8 1.8 0 0 1 10.2 4.8h3.6A1.8 1.8 0 0 1 15.6 6.6v1.6" />
  </PersonalIcon>,
  <PersonalIcon key="d2c">
    <path d="M6.2 8.2h11.6l-.8 10.4H7z" />
    <path d="M9 8.2V6.8A3 3 0 0 1 12 3.8a3 3 0 0 1 3 3v1.4" />
  </PersonalIcon>,
  <PersonalIcon key="startup">
    <path d="M12 3.8c2.8 2.4 4.4 5.4 4.4 8.4 0 2.2-1.8 4-4.4 4s-4.4-1.8-4.4-4c0-3 1.6-6 4.4-8.4Z" />
    <path d="M9.4 16.8 8 20.2M14.6 16.8 16 20.2M12 16.2v4.4" />
  </PersonalIcon>,
  <PersonalIcon key="experts">
    <circle cx="12" cy="8" r="3" />
    <path d="M5.6 19.2c.8-3.1 3.2-4.8 6.4-4.8s5.6 1.7 6.4 4.8" />
    <path d="M17.6 6.4h2.6M18.9 5.1v2.6" />
  </PersonalIcon>,
];

const platformIcons = [
  <PersonalIcon key="linkedin">
    <rect x="4.4" y="4.4" width="15.2" height="15.2" rx="2.4" />
    <path d="M8.2 10.4v5.4M8.2 8.1v.2M11.4 15.8v-3.3c0-1.3.8-2.1 1.9-2.1s1.9.8 1.9 2.1v3.3" />
  </PersonalIcon>,
  <PersonalIcon key="instagram">
    <rect x="4.2" y="4.2" width="15.6" height="15.6" rx="4.2" />
    <circle cx="12" cy="12" r="3.4" />
    <circle cx="16.5" cy="7.5" r="0.8" />
  </PersonalIcon>,
  <PersonalIcon key="youtube">
    <rect x="3.4" y="6.2" width="17.2" height="11.6" rx="2.4" />
    <path d="M10.4 9.6 15.2 12l-4.8 2.4z" />
  </PersonalIcon>,
  <PersonalIcon key="x">
    <path d="M5.2 5.2 18.8 18.8M18.8 5.2 5.2 18.8" />
  </PersonalIcon>,
  <PersonalIcon key="podcast">
    <rect x="9.2" y="3.8" width="5.6" height="9.2" rx="2.8" />
    <path d="M6.6 11.4a5.4 5.4 0 0 0 10.8 0M12 16.8v3.2M9.2 20h5.6" />
  </PersonalIcon>,
];

const chooseIcons = [
  <PersonalIcon key="strategy">
    <circle cx="12" cy="12" r="8.2" />
    <path d="M12 7.2v2.2M12 14.6v2.2M7.2 12h2.2M14.6 12h2.2" />
    <circle cx="12" cy="12" r="1.5" />
  </PersonalIcon>,
  <PersonalIcon key="team">
    <circle cx="8.4" cy="8.4" r="2.4" />
    <circle cx="15.8" cy="8.8" r="2.1" />
    <path d="M3.8 18.4c.6-2.8 2.6-4.3 4.6-4.3s4 1.5 4.6 4.3" />
    <path d="M13.4 14.6c1.5-.4 3.2.4 4.2 2.4" />
  </PersonalIcon>,
  <PersonalIcon key="goals">
    <circle cx="12" cy="12" r="8.2" />
    <circle cx="12" cy="12" r="4.4" />
    <circle cx="12" cy="12" r="1.4" />
  </PersonalIcon>,
  <PersonalIcon key="one-team">
    <path d="M4.6 10.2 12 4.8l7.4 5.4" />
    <path d="M6.4 9.6V19h11.2V9.6" />
    <path d="M10.2 19v-5.2h3.6V19" />
  </PersonalIcon>,
];

function PersonalBrandingAgency() {
  const [formOpen, setFormOpen] = useState(false);
  const [outcomeSlide, setOutcomeSlide] = useState(0);
  const outcomeTouchX = useRef(null);
  const homeData = useSsrPageData("/", getHomeData);
  const story = homeData?.our_story;
  const openForm = () => setFormOpen(true);
  const showOutcome = (next) => {
    const total = outcomes.length;
    setOutcomeSlide((next + total) % total);
  };

  return (
    <>
      <ServicePageContent page="personalBranding" />

      <main className="personalPage">
        <section className="container personalHero">
          <div className="personalHeroCopy">
            <h1>{heroTitle}</h1>
            <p className="personalLead">{heroLead}</p>
            <div className="personalActions">
              <button type="button" className="personalButton" onClick={openForm}>
                Book a call <span aria-hidden="true">↗</span>
              </button>
              <a className="personalTextLink" href="#growth-stories">
                Explore our work <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <figure className="personalHeroVisual">
            <img
              src={personalHero}
              alt="A professional woman in a grey blazer holding a laptop beside an office window"
              width="900"
              height="1200"
              decoding="async"
              fetchPriority="high"
            />
          </figure>
        </section>

        <section className="personalWhy">
          <div className="container">
            <div className="personalWhyHead">
              <h2>{reasonsTitle}</h2>
              <p>{reasonsLead}</p>
            </div>
            <div className="personalWhyGrid">
              {reasons.map((item, index) => (
                <article key={item.title}>
                  <div className="personalWhyTitle">
                    <span aria-hidden="true">{reasonIcons[index]}</span>
                    <h3>{item.title}</h3>
                  </div>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="personalServices">
          <div className="container">
            <div className="personalSectionHead personalServicesHead">
              <h2>{servicesTitle}</h2>
              <p>{servicesLead}</p>
            </div>
            <figure className="personalContentVisual">
              <img
                src={personalContent}
                alt="Hands using a phone and laptop while creating personal brand content"
                width="1280"
                height="860"
                loading="lazy"
                decoding="async"
              />
            </figure>
            <div className="personalServiceList">
              {services.map((item, index) => (
                <article key={item.title}>
                  <span aria-hidden="true">{serviceIcons[index]}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </article>
              ))}
            </div>
            <div className="personalServicesAction">
              <button type="button" className="personalButton" onClick={openForm}>
                Book a call <span aria-hidden="true">↗</span>
              </button>
            </div>
          </div>
        </section>

        <section className="personalAudience">
          <div className="container">
            <div className="personalSectionHead personalAudienceHead">
              <h2>{audiencesTitle}</h2>
              <p>{audiencesLead}</p>
            </div>
            <div className="personalAudienceList">
              {audiences.map((item, index) => (
                <article key={item.title}>
                  <span aria-hidden="true">{audienceIcons[index]}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="personalPlatforms">
          <div className="container">
            <div className="personalSectionHead">
              <h2>{platformsTitle}</h2>
              <p>{platformsLead}</p>
            </div>
            <div className="personalPlatformList">
              {platforms.map((item, index) => (
                <article key={item.title}>
                  <div className="personalPlatformName">
                    <span aria-hidden="true">{platformIcons[index]}</span>
                    <h3>{item.title}</h3>
                  </div>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="personalProcess">
          <div className="container">
            <div className="personalSectionHead personalProcessHead">
              <h2>{stepsTitle}</h2>
              <p>{stepsLead}</p>
            </div>
            <ol className="personalStepList">
              {steps.map((item, index) => (
                <li key={item.title}>
                  <span className="personalStepMarker" aria-hidden="true">
                    {index + 1}
                  </span>
                  <div className="personalStepCopy">
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <Divider
          bgColor="#FFD703"
          fillColor="#FFFFFF"
          boxStroke="#000000"
          gridStroke="#FFFFFF"
        />

        <section className="personalCta">
          <div className="container personalCtaInner">
            <div>
              <h2>{ctaTitle}</h2>
              <p>{ctaLead}</p>
              <p>{ctaSupport}</p>
            </div>
            <button type="button" className="personalButton" onClick={openForm}>
              Book your free consultation <span aria-hidden="true">↗</span>
            </button>
          </div>
        </section>

        <Divider
          bgColor="#FFF2EC"
          fillColor="#FFD703"
          boxStroke="#000000"
          gridStroke="#000000"
        />

        <section className="personalOutcomes">
          <div className="container">
            <div className="personalOutcomesHead">
              <h2>{outcomesTitle}</h2>
              <p>{outcomesLead}</p>
            </div>
            <div className="personalOutcomeStage">
              <figure className="personalLeadershipVisual">
                <img
                  src={personalLeadership}
                  alt="A speaker addressing a large audience from the stage"
                  width="1100"
                  height="740"
                  loading="lazy"
                  decoding="async"
                />
              </figure>
              <div
                className="personalOutcomeDeck"
                onPointerDown={(event) => {
                  outcomeTouchX.current = event.clientX;
                }}
                onPointerUp={(event) => {
                  if (outcomeTouchX.current == null) return;
                  const delta = event.clientX - outcomeTouchX.current;
                  outcomeTouchX.current = null;
                  if (delta > 40) showOutcome(outcomeSlide - 1);
                  if (delta < -40) showOutcome(outcomeSlide + 1);
                }}
              >
                <div
                  className="personalOutcomeTrack"
                  style={{ transform: `translateX(-${outcomeSlide * 100}%)` }}
                >
                  {outcomes.map((item, index) => (
                    <article
                      key={item.title}
                      className="personalOutcomeSlide"
                      aria-hidden={index !== outcomeSlide}
                    >
                      <span className="personalOutcomeIndex">
                        {String(index + 1).padStart(2, "0")}
                        <small>/ {String(outcomes.length).padStart(2, "0")}</small>
                      </span>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </article>
                  ))}
                </div>
                <div className="personalOutcomeControls">
                  <button
                    type="button"
                    className="personalOutcomeArrow"
                    aria-label="Previous outcome"
                    onClick={() => showOutcome(outcomeSlide - 1)}
                  >
                    ←
                  </button>
                  <div className="personalOutcomeDots">
                    {outcomes.map((item, index) => (
                      <button
                        key={item.title}
                        type="button"
                        className={index === outcomeSlide ? "isActive" : ""}
                        aria-label={item.title}
                        aria-current={index === outcomeSlide ? "true" : undefined}
                        onClick={() => showOutcome(index)}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    className="personalOutcomeArrow"
                    aria-label="Next outcome"
                    onClick={() => showOutcome(outcomeSlide + 1)}
                  >
                    →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="personalChoose">
          <div className="container">
            <div className="personalSectionHead personalChooseHead">
              <h2>{chooseTitle}</h2>
              <p>{chooseLead}</p>
            </div>
            <div className="personalChooseList">
              {choosePoints.map((item, index) => (
                <article key={item.title}>
                  <span className="personalChooseIcon" aria-hidden="true">
                    {chooseIcons[index]}
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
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

export default PersonalBrandingAgency;
